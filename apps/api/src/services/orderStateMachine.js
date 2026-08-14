"use strict";
Object.defineProperty(exports, "__esModule", { value: true });
exports.OrderStateMachineError = void 0;
exports.validateStatusTransition = validateStatusTransition;
exports.transitionOrderStatus = transitionOrderStatus;
const database_1 = require("@sassty/database");
const prisma = new database_1.PrismaClient();
class OrderStateMachineError extends Error {
    constructor(message) {
        super(message);
        this.name = "OrderStateMachineError";
    }
}
exports.OrderStateMachineError = OrderStateMachineError;
const ALLOWED_TRANSITIONS = {
    [database_1.OrderStatus.PENDING]: [database_1.OrderStatus.CONFIRMED, database_1.OrderStatus.CANCELLED],
    [database_1.OrderStatus.CONFIRMED]: [database_1.OrderStatus.PROCESSING, database_1.OrderStatus.CANCELLED],
    [database_1.OrderStatus.PROCESSING]: [database_1.OrderStatus.SHIPPED, database_1.OrderStatus.CANCELLED],
    [database_1.OrderStatus.SHIPPED]: [database_1.OrderStatus.DELIVERED, database_1.OrderStatus.RETURNED],
    [database_1.OrderStatus.DELIVERED]: [database_1.OrderStatus.RETURNED],
    [database_1.OrderStatus.CANCELLED]: [],
    [database_1.OrderStatus.RETURNED]: [],
};
function validateStatusTransition(currentStatus, targetStatus) {
    const allowed = ALLOWED_TRANSITIONS[currentStatus] || [];
    if (!allowed.includes(targetStatus)) {
        throw new OrderStateMachineError(`Illegal status transition: Cannot move order from ${currentStatus} to ${targetStatus}. Allowed transitions: [${allowed.join(", ")}]`);
    }
}
async function transitionOrderStatus(orderId, targetStatus, notes) {
    const order = await prisma.order.findUnique({
        where: { id: orderId },
    });
    if (!order) {
        throw new OrderStateMachineError(`Order with ID '${orderId}' not found.`);
    }
    validateStatusTransition(order.status, targetStatus);
    const updatedOrder = await prisma.order.update({
        where: { id: orderId },
        data: {
            status: targetStatus,
            notes: notes ? `${order.notes || ""}\n[${new Date().toISOString()}] ${notes}` : order.notes,
        },
    });
    return updatedOrder;
}
