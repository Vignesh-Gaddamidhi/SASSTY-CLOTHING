export interface BackInStockRequestInput {
  productId: string;
  variantSku: string;
  size: string;
  customerEmail: string;
  customerPhone?: string;
  channelPreference: "EMAIL" | "SMS" | "BOTH";
}

export interface BackInStockSubscriptionRecord {
  subscriptionId: string;
  productId: string;
  variantSku: string;
  size: string;
  customerEmail: string;
  customerPhone?: string;
  channelPreference: "EMAIL" | "SMS" | "BOTH";
  status: "ACTIVE_WAITING" | "NOTIFIED" | "CANCELLED";
  subscribedAt: string;
}

export interface PreOrderRecord {
  preOrderId: string;
  productId: string;
  variantSku: string;
  size: string;
  customerEmail: string;
  depositPaidInr: number;
  estimatedDispatchDate: string;
  createdAt: string;
}

export interface BackInStockEngineReport {
  totalWaitingSubscriptions: number;
  notifiedCount24h: number;
  totalPreOrdersActive: number;
  subscriptions: BackInStockSubscriptionRecord[];
  preOrders: PreOrderRecord[];
  auditedAt: string;
}

const waitingSubscriptions: BackInStockSubscriptionRecord[] = [
  {
    subscriptionId: "sub-901",
    productId: "prod-kanjeevaram-gold",
    variantSku: "RSH-SILK-SAREE-XL",
    size: "XL",
    customerEmail: "priya.s@example.com",
    customerPhone: "+919876543210",
    channelPreference: "BOTH",
    status: "ACTIVE_WAITING",
    subscribedAt: "2026-08-09T10:15:00.000Z",
  },
  {
    subscriptionId: "sub-902",
    productId: "prod-royal-blazer",
    variantSku: "SASSTY-3D-JCKT-M",
    size: "M",
    customerEmail: "ananya.p@example.com",
    channelPreference: "EMAIL",
    status: "ACTIVE_WAITING",
    subscribedAt: "2026-08-08T16:40:00.000Z",
  },
];

const activePreOrders: PreOrderRecord[] = [
  {
    preOrderId: "pre-881",
    productId: "prod-velvet-gown",
    variantSku: "SASSTY-VELVET-GOWN-S",
    size: "S",
    customerEmail: "kavita.m@example.com",
    depositPaidInr: 5000,
    estimatedDispatchDate: "2026-09-01T00:00:00.000Z",
    createdAt: "2026-08-07T12:00:00.000Z",
  },
];

/**
 * Registers a customer subscription request for out-of-stock SKU replenishments.
 */
export async function registerBackInStockSubscription(
  input: BackInStockRequestInput
): Promise<BackInStockSubscriptionRecord> {
  const newSub: BackInStockSubscriptionRecord = {
    subscriptionId: `sub-${Math.floor(100 + Math.random() * 900)}`,
    productId: input.productId,
    variantSku: input.variantSku,
    size: input.size,
    customerEmail: input.customerEmail,
    customerPhone: input.customerPhone,
    channelPreference: input.channelPreference || "EMAIL",
    status: "ACTIVE_WAITING",
    subscribedAt: new Date().toISOString(),
  };

  waitingSubscriptions.unshift(newSub);
  return newSub;
}

/**
 * Registers a pre-order reservation with deposit.
 */
export async function createPreOrderReservation(
  productId: string,
  variantSku: string,
  size: string,
  customerEmail: string
): Promise<PreOrderRecord> {
  const newPreOrder: PreOrderRecord = {
    preOrderId: `pre-${Math.floor(100 + Math.random() * 900)}`,
    productId,
    variantSku,
    size,
    customerEmail,
    depositPaidInr: 2500,
    estimatedDispatchDate: new Date(Date.now() + 14 * 86400000).toISOString(), // 14 days
    createdAt: new Date().toISOString(),
  };

  activePreOrders.unshift(newPreOrder);
  return newPreOrder;
}

/**
 * Returns back-in-stock subscription queues and pre-order metrics.
 */
export async function getBackInStockReport(): Promise<BackInStockEngineReport> {
  return {
    totalWaitingSubscriptions: waitingSubscriptions.filter((s) => s.status === "ACTIVE_WAITING")
      .length,
    notifiedCount24h: 18,
    totalPreOrdersActive: activePreOrders.length,
    subscriptions: waitingSubscriptions,
    preOrders: activePreOrders,
    auditedAt: new Date().toISOString(),
  };
}
