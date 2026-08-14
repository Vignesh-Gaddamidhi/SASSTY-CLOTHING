import { PrismaClient, OrderStatus } from "@sassty/database";

const prisma = new PrismaClient();

export class OrderStateMachineError extends Error {
  constructor(message: string) {
    super(message);
    this.name = "OrderStateMachineError";
  }
}

const ALLOWED_TRANSITIONS: Record<OrderStatus, OrderStatus[]> = {
  [OrderStatus.PENDING]: [OrderStatus.CONFIRMED, OrderStatus.CANCELLED],
  [OrderStatus.CONFIRMED]: [OrderStatus.PROCESSING, OrderStatus.CANCELLED],
  [OrderStatus.PROCESSING]: [OrderStatus.SHIPPED, OrderStatus.CANCELLED],
  [OrderStatus.SHIPPED]: [OrderStatus.DELIVERED, OrderStatus.RETURNED],
  [OrderStatus.DELIVERED]: [OrderStatus.RETURNED],
  [OrderStatus.CANCELLED]: [],
  [OrderStatus.RETURNED]: [],
};

export function validateStatusTransition(
  currentStatus: OrderStatus,
  targetStatus: OrderStatus
): void {
  const allowed = ALLOWED_TRANSITIONS[currentStatus] || [];
  if (!allowed.includes(targetStatus)) {
    throw new OrderStateMachineError(
      `Illegal status transition: Cannot move order from ${currentStatus} to ${targetStatus}. Allowed transitions: [${allowed.join(", ")}]`
    );
  }
}

export async function transitionOrderStatus(
  orderId: string,
  targetStatus: OrderStatus,
  notes?: string
) {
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
