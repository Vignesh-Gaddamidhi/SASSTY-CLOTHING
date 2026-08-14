export interface VendorFulfillmentItem {
  sku: string;
  title: string;
  qty: number;
  unitPriceInr: number;
  assignedWarehouse: string;
}

export interface VendorOrderRecord {
  id: string;
  customerName: string;
  shippingAddress: string;
  items: VendorFulfillmentItem[];
  totalPayoutInr: number;
  fulfillmentStatus: "UNFULFILLED" | "PICKED" | "PACKED" | "SHIPPED";
  trackingNumber?: string;
  orderedAt: string;
}

export interface FulfillmentSummaryReport {
  vendorId: string;
  assignedWarehouse: string;
  totalPendingOrders: number;
  pickedCount: number;
  packedCount: number;
  shippedCount: number;
  orders: VendorOrderRecord[];
  auditedAt: string;
}

const vendorOrders: VendorOrderRecord[] = [
  {
    id: "ORD-V8821",
    customerName: "Priya Sharma",
    shippingAddress: "Plot 42, Jubilee Hills, Hyderabad, Telangana - 500033",
    items: [
      {
        sku: "RSH-SILK-SAREE-GOLD",
        title: "Kanjeevaram Gold Zari Silk Saree",
        qty: 1,
        unitPriceInr: 24999,
        assignedWarehouse: "Primary Silk Warehouse - Hub A",
      },
    ],
    totalPayoutInr: 22499,
    fulfillmentStatus: "UNFULFILLED",
    orderedAt: "2026-08-09T14:30:00.000Z",
  },
  {
    id: "ORD-V8822",
    customerName: "Ananya Patel",
    shippingAddress: "B-204, Vastrapur, Ahmedabad, Gujarat - 380015",
    items: [
      {
        sku: "RSH-DUPATTA-ROYAL",
        title: "Handwoven Banarasi Dupatta",
        qty: 2,
        unitPriceInr: 8499,
        assignedWarehouse: "Primary Silk Warehouse - Hub A",
      },
    ],
    totalPayoutInr: 15298,
    fulfillmentStatus: "PACKED",
    trackingNumber: "AWB-SASSTY-991823",
    orderedAt: "2026-08-08T11:15:00.000Z",
  },
  {
    id: "ORD-V8823",
    customerName: "Vikram Malhotra",
    shippingAddress: "71, Koramangala 4th Block, Bengaluru, Karnataka - 560034",
    items: [
      {
        sku: "RSH-SILK-SAREE-GOLD",
        title: "Kanjeevaram Gold Zari Silk Saree",
        qty: 1,
        unitPriceInr: 24999,
        assignedWarehouse: "Primary Silk Warehouse - Hub A",
      },
    ],
    totalPayoutInr: 22499,
    fulfillmentStatus: "SHIPPED",
    trackingNumber: "AWB-SASSTY-991890",
    orderedAt: "2026-08-07T09:20:00.000Z",
  },
];

/**
 * Updates the pick/pack/ship status of a vendor-assigned order item.
 */
export async function updateVendorFulfillmentStatus(
  orderId: string,
  status: "PICKED" | "PACKED" | "SHIPPED",
  trackingNumber?: string
): Promise<VendorOrderRecord> {
  const order = vendorOrders.find((o) => o.id === orderId);
  if (!order) throw new Error(`Vendor order '${orderId}' not found.`);

  order.fulfillmentStatus = status;
  if (trackingNumber) {
    order.trackingNumber = trackingNumber;
  } else if (status === "PACKED" && !order.trackingNumber) {
    order.trackingNumber = `AWB-SASSTY-${Math.floor(100000 + Math.random() * 900000)}`;
  }

  return order;
}

/**
 * Retrieves the vendor order fulfillment queue and metrics.
 */
export async function getVendorFulfillmentReport(): Promise<FulfillmentSummaryReport> {
  return {
    vendorId: "vendor-8821",
    assignedWarehouse: "Primary Silk Warehouse - Hub A",
    totalPendingOrders: vendorOrders.filter((o) => o.fulfillmentStatus !== "SHIPPED").length,
    pickedCount: vendorOrders.filter((o) => o.fulfillmentStatus === "PICKED").length,
    packedCount: vendorOrders.filter((o) => o.fulfillmentStatus === "PACKED").length,
    shippedCount: vendorOrders.filter((o) => o.fulfillmentStatus === "SHIPPED").length,
    orders: vendorOrders,
    auditedAt: new Date().toISOString(),
  };
}
