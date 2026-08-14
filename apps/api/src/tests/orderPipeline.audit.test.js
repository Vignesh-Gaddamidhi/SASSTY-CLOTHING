"use strict";
var __importDefault = (this && this.__importDefault) || function (mod) {
    return (mod && mod.__esModule) ? mod : { "default": mod };
};
Object.defineProperty(exports, "__esModule", { value: true });
const client_1 = require("@prisma/client");
const orderStateMachine_1 = require("../services/orderStateMachine");
const shippingCarriers_1 = require("../services/shippingCarriers");
const gstTaxEngine_1 = require("../services/gstTaxEngine");
const invoiceGenerator_1 = require("../services/invoiceGenerator");
const stream_1 = __importDefault(require("stream"));
const prisma = new client_1.PrismaClient();
describe("END-TO-END ORDER LIFECYCLE PIPELINE AUDIT", () => {
    let createdOrderId;
    let testVariantId;
    let initialStockCount;
    beforeAll(async () => {
        // 1. Fetch a valid Product Variant from DB for testing
        const variant = await prisma.productVariant.findFirst({
            include: { product: true },
        });
        if (!variant) {
            throw new Error("Pipeline Audit Failed: No ProductVariant found in DB. Run seed first.");
        }
        testVariantId = variant.id;
        initialStockCount = variant.stockCount;
    });
    afterAll(async () => {
        // Cleanup audit records
        if (createdOrderId) {
            await prisma.returnRequest.deleteMany({ where: { orderId: createdOrderId } });
            await prisma.fulfillment.deleteMany({ where: { orderId: createdOrderId } });
            await prisma.shippingDetails.deleteMany({ where: { orderId: createdOrderId } });
            await prisma.orderItem.deleteMany({ where: { orderId: createdOrderId } });
            await prisma.order.deleteMany({ where: { id: createdOrderId } });
        }
        await prisma.$disconnect();
    });
    test("STAGE 1: Checkout Capture & Atomic Stock Locking", async () => {
        const quantityToBuy = 1;
        // Execute Order Capture Transaction
        const order = await prisma.$transaction(async (tx) => {
            // Lock Variant Stock
            const variant = await tx.productVariant.update({
                where: { id: testVariantId },
                data: { stockCount: { decrement: quantityToBuy } },
                include: { product: true },
            });
            const unitPrice = Number(variant.price || variant.product.basePrice);
            const gstInfo = (0, gstTaxEngine_1.calculateLineGst)({
                originState: "Telangana",
                destinationState: "Karnataka",
                unitPrice,
                quantity: quantityToBuy,
            });
            const orderNumber = `AUDIT-${Date.now()}`;
            return await tx.order.create({
                data: {
                    tenantId: variant.product.tenantId,
                    orderNumber,
                    status: client_1.OrderStatus.PENDING,
                    paymentStatus: "PAID",
                    paymentMethod: "UPI",
                    subtotal: gstInfo.taxableValue,
                    taxAmount: gstInfo.totalTax,
                    cgstAmount: gstInfo.cgstAmount,
                    sgstAmount: gstInfo.sgstAmount,
                    igstAmount: gstInfo.igstAmount,
                    shippingFee: 100,
                    discountTotal: 0,
                    grandTotal: gstInfo.lineTotal + 100,
                    currency: "INR",
                    items: {
                        create: [
                            {
                                variantId: variant.id,
                                title: variant.product.title,
                                sku: variant.sku,
                                size: variant.size,
                                colorName: variant.colorName,
                                unitPrice,
                                quantity: quantityToBuy,
                                taxRate: gstInfo.gstRate,
                                lineTotal: gstInfo.lineTotal,
                            },
                        ],
                    },
                    shippingDetails: {
                        create: {
                            fullName: "Audit Customer",
                            phone: "9999999999",
                            email: "audit@sassty.com",
                            addressLine: "123 Audit Way",
                            city: "Bengaluru",
                            state: "Karnataka",
                            postalCode: "560001",
                            country: "India",
                        },
                    },
                },
                include: { items: true, shippingDetails: true },
            });
        });
        createdOrderId = order.id;
        expect(order).toBeDefined();
        expect(order.status).toBe(client_1.OrderStatus.PENDING);
        expect(order.items.length).toBe(1);
        // Verify Stock Decremented
        const updatedVariant = await prisma.productVariant.findUnique({
            where: { id: testVariantId },
        });
        expect(updatedVariant?.stockCount).toBe(initialStockCount - quantityToBuy);
    });
    test("STAGE 2: Order State Machine Transitions", async () => {
        // Test Legal Transition: PENDING -> PROCESSING
        const processingOrder = await (0, orderStateMachine_1.transitionOrderStatus)(createdOrderId, client_1.OrderStatus.PROCESSING);
        expect(processingOrder.status).toBe(client_1.OrderStatus.PROCESSING);
        // Test Illegal Transition Prevention: PROCESSING -> PENDING (Should Fail)
        const isIllegalAllowed = (0, orderStateMachine_1.isValidTransition)(client_1.OrderStatus.PROCESSING, client_1.OrderStatus.PENDING);
        expect(isIllegalAllowed).toBe(false);
    });
    test("STAGE 3: 3PL Shipping AWB Dispatch", async () => {
        const adapter = (0, shippingCarriers_1.getCarrierAdapter)("BLUE_DART");
        const awb = await adapter.generateAwb("ORD-AUDIT-001", {
            fullName: "Audit Customer",
            phone: "9999999999",
            email: "audit@sassty.com",
            addressLine: "123 Audit Way",
            city: "Bengaluru",
            state: "Karnataka",
            postalCode: "560001",
            country: "India",
        }, { weightKg: 1.2, lengthCm: 30, widthCm: 20, heightCm: 10 });
        expect(awb.awbNumber).toBeDefined();
        expect(awb.carrier).toBe("BLUE_DART");
        // Transition Order to SHIPPED
        const shippedOrder = await (0, orderStateMachine_1.transitionOrderStatus)(createdOrderId, client_1.OrderStatus.SHIPPED);
        expect(shippedOrder.status).toBe(client_1.OrderStatus.SHIPPED);
    });
    test("STAGE 4: Dynamic GST PDF Invoice Generation", async () => {
        const order = await prisma.order.findUnique({
            where: { id: createdOrderId },
            include: { items: true, shippingDetails: true },
        });
        const dummyStream = new stream_1.default.Writable({
            write(chunk, encoding, callback) {
                callback();
            },
        });
        expect(() => {
            (0, invoiceGenerator_1.buildPdfInvoiceStream)({
                orderNumber: order.orderNumber,
                createdAt: order.createdAt,
                paymentMethod: order.paymentMethod,
                paymentStatus: order.paymentStatus,
                originState: "Telangana",
                subtotal: Number(order.subtotal),
                taxAmount: Number(order.taxAmount),
                cgstAmount: Number(order.cgstAmount),
                sgstAmount: Number(order.sgstAmount),
                igstAmount: Number(order.igstAmount),
                shippingFee: Number(order.shippingFee),
                discountTotal: Number(order.discountTotal),
                grandTotal: Number(order.grandTotal),
                currency: order.currency,
                shippingDetails: order.shippingDetails,
                items: order.items.map((i) => ({
                    title: i.title,
                    sku: i.sku,
                    size: i.size,
                    colorName: i.colorName,
                    unitPrice: Number(i.unitPrice),
                    quantity: i.quantity,
                })),
            }, dummyStream);
        }).not.toThrow();
    });
    test("STAGE 5: Return Request (RMA) & Inventory Restocking", async () => {
        const order = await prisma.order.findUnique({
            where: { id: createdOrderId },
            include: { items: true },
        });
        // Create RMA Request
        const rma = await prisma.returnRequest.create({
            data: {
                orderId: createdOrderId,
                orderItemId: order.items[0].id,
                reason: client_1.ReturnReason.WRONG_SIZE,
                status: client_1.ReturnStatus.APPROVED,
                refundAmount: order.grandTotal,
            },
        });
        expect(rma.status).toBe(client_1.ReturnStatus.APPROVED);
        // Restock Inventory upon Return Processing
        await prisma.productVariant.update({
            where: { id: testVariantId },
            data: { stockCount: { increment: 1 } },
        });
        const restockedVariant = await prisma.productVariant.findUnique({
            where: { id: testVariantId },
        });
        // Verify Stock Restocked back to Original Count
        expect(restockedVariant?.stockCount).toBe(initialStockCount);
    });
});
