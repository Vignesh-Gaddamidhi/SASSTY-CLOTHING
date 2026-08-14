import { NotificationChannel, NotificationType } from "@sassty/database";
import { enqueueNotificationJob } from "./notificationQueue";
import { compileNotificationTemplate } from "../notificationTemplateService";

export type OrderMilestoneEvent =
  "ORDER_PLACED" | "PAYMENT_CONFIRMED" | "OUT_FOR_DELIVERY" | "DELIVERED" | "REFUND_PROCESSED";

export interface OrderMilestonePayload {
  tenantId: string;
  orderId: string;
  orderNumber: string;
  customerName: string;
  customerEmail: string;
  customerPhone?: string;
  telegramChatId?: string;
  grandTotal: number | string;
  courierName?: string;
  trackingNumber?: string;
  refundAmount?: number | string;
  transactionRef?: string;
}

/**
 * Triggers multi-channel transactional notifications when an order passes a key milestone.
 */
export async function triggerOrderMilestoneNotification(
  event: OrderMilestoneEvent,
  payload: OrderMilestonePayload
) {
  const variables = {
    customerName: payload.customerName || "Valued Customer",
    orderNumber: payload.orderNumber,
    grandTotal: Number(payload.grandTotal).toLocaleString("en-IN"),
    trackingNumber: payload.trackingNumber || "AWB-PENDING",
    trackingUrl: `https://sassty.com/account/orders/${payload.orderNumber}`,
    courierName: payload.courierName || "BlueDart Express",
    refundAmount: payload.refundAmount ? Number(payload.refundAmount).toLocaleString("en-IN") : "0",
    transactionRef: payload.transactionRef || `TXN_${Date.now()}`,
    orderStatusUrl: `https://sassty.com/account/orders/${payload.orderNumber}`,
  };

  const dispatchResults: any[] = [];

  // 1. Dispatch Email Notification
  if (payload.customerEmail) {
    const compiledEmail = compileNotificationTemplate({
      templateCode: event,
      channel: NotificationChannel.EMAIL,
      variables,
    });

    const emailJob = await enqueueNotificationJob({
      tenantId: payload.tenantId,
      recipient: payload.customerEmail,
      channel: NotificationChannel.EMAIL,
      type: NotificationType.TRANSACTIONAL,
      templateCode: event,
      subject: compiledEmail.renderedSubject || `Update regarding Order #${payload.orderNumber}`,
      bodyText: compiledEmail.renderedBody,
      metadata: { orderId: payload.orderId, milestone: event },
    });

    dispatchResults.push({ channel: NotificationChannel.EMAIL, jobId: emailJob.jobId });
  }

  // 2. Dispatch WhatsApp / SMS Notification if Phone number present
  if (payload.customerPhone) {
    const compiledWhatsApp = compileNotificationTemplate({
      templateCode: event,
      channel: NotificationChannel.WHATSAPP,
      variables,
    });

    const whatsappJob = await enqueueNotificationJob({
      tenantId: payload.tenantId,
      recipient: payload.customerPhone,
      channel: NotificationChannel.WHATSAPP,
      type: NotificationType.TRANSACTIONAL,
      templateCode: event,
      bodyText: compiledWhatsApp.renderedBody,
      metadata: { orderId: payload.orderId, milestone: event },
    });

    dispatchResults.push({ channel: NotificationChannel.WHATSAPP, jobId: whatsappJob.jobId });
  }

  // 3. Dispatch Telegram Notification if Chat ID present
  if (payload.telegramChatId) {
    const compiledTelegram = compileNotificationTemplate({
      templateCode: event,
      channel: NotificationChannel.TELEGRAM,
      variables,
    });

    const telegramJob = await enqueueNotificationJob({
      tenantId: payload.tenantId,
      recipient: payload.telegramChatId,
      channel: NotificationChannel.TELEGRAM,
      type: NotificationType.TRANSACTIONAL,
      templateCode: event,
      bodyText: compiledTelegram.renderedBody,
      metadata: { orderId: payload.orderId, milestone: event },
    });

    dispatchResults.push({ channel: NotificationChannel.TELEGRAM, jobId: telegramJob.jobId });
  }

  return {
    event,
    orderNumber: payload.orderNumber,
    enqueuedDispatchesCount: dispatchResults.length,
    dispatches: dispatchResults,
    triggeredAt: new Date().toISOString(),
  };
}
