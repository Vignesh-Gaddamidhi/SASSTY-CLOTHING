"use strict";
Object.defineProperty(exports, "__esModule", { value: true });
exports.triggerOrderMilestoneNotification = triggerOrderMilestoneNotification;
const database_1 = require("@sassty/database");
const notificationQueue_1 = require("./notificationQueue");
const notificationTemplateService_1 = require("../notificationTemplateService");
/**
 * Triggers multi-channel transactional notifications when an order passes a key milestone.
 */
async function triggerOrderMilestoneNotification(event, payload) {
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
    const dispatchResults = [];
    // 1. Dispatch Email Notification
    if (payload.customerEmail) {
        const compiledEmail = (0, notificationTemplateService_1.compileNotificationTemplate)({
            templateCode: event,
            channel: database_1.NotificationChannel.EMAIL,
            variables,
        });
        const emailJob = await (0, notificationQueue_1.enqueueNotificationJob)({
            tenantId: payload.tenantId,
            recipient: payload.customerEmail,
            channel: database_1.NotificationChannel.EMAIL,
            type: database_1.NotificationType.TRANSACTIONAL,
            templateCode: event,
            subject: compiledEmail.renderedSubject || `Update regarding Order #${payload.orderNumber}`,
            bodyText: compiledEmail.renderedBody,
            metadata: { orderId: payload.orderId, milestone: event },
        });
        dispatchResults.push({ channel: database_1.NotificationChannel.EMAIL, jobId: emailJob.jobId });
    }
    // 2. Dispatch WhatsApp / SMS Notification if Phone number present
    if (payload.customerPhone) {
        const compiledWhatsApp = (0, notificationTemplateService_1.compileNotificationTemplate)({
            templateCode: event,
            channel: database_1.NotificationChannel.WHATSAPP,
            variables,
        });
        const whatsappJob = await (0, notificationQueue_1.enqueueNotificationJob)({
            tenantId: payload.tenantId,
            recipient: payload.customerPhone,
            channel: database_1.NotificationChannel.WHATSAPP,
            type: database_1.NotificationType.TRANSACTIONAL,
            templateCode: event,
            bodyText: compiledWhatsApp.renderedBody,
            metadata: { orderId: payload.orderId, milestone: event },
        });
        dispatchResults.push({ channel: database_1.NotificationChannel.WHATSAPP, jobId: whatsappJob.jobId });
    }
    // 3. Dispatch Telegram Notification if Chat ID present
    if (payload.telegramChatId) {
        const compiledTelegram = (0, notificationTemplateService_1.compileNotificationTemplate)({
            templateCode: event,
            channel: database_1.NotificationChannel.TELEGRAM,
            variables,
        });
        const telegramJob = await (0, notificationQueue_1.enqueueNotificationJob)({
            tenantId: payload.tenantId,
            recipient: payload.telegramChatId,
            channel: database_1.NotificationChannel.TELEGRAM,
            type: database_1.NotificationType.TRANSACTIONAL,
            templateCode: event,
            bodyText: compiledTelegram.renderedBody,
            metadata: { orderId: payload.orderId, milestone: event },
        });
        dispatchResults.push({ channel: database_1.NotificationChannel.TELEGRAM, jobId: telegramJob.jobId });
    }
    return {
        event,
        orderNumber: payload.orderNumber,
        enqueuedDispatchesCount: dispatchResults.length,
        dispatches: dispatchResults,
        triggeredAt: new Date().toISOString(),
    };
}
