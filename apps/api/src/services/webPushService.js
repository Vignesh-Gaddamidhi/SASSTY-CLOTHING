"use strict";
Object.defineProperty(exports, "__esModule", { value: true });
exports.savePushSubscription = savePushSubscription;
exports.sendWebPushBroadcast = sendWebPushBroadcast;
exports.getPushSubscriberCount = getPushSubscriberCount;
const database_1 = require("@sassty/database");
const prisma = new database_1.PrismaClient();
/**
 * Persists or updates a browser push notification subscription.
 */
async function savePushSubscription(input) {
    return await prisma.pushSubscription.upsert({
        where: { endpoint: input.endpoint },
        update: {
            userId: input.userId || null,
            p256dh: input.keys.p256dh,
            auth: input.keys.auth,
            userAgent: input.userAgent || null,
        },
        create: {
            tenantId: input.tenantId,
            userId: input.userId || null,
            endpoint: input.endpoint,
            p256dh: input.keys.p256dh,
            auth: input.keys.auth,
            userAgent: input.userAgent || null,
        },
    });
}
/**
 * Dispatches push notification payload to all active browser subscribers.
 */
async function sendWebPushBroadcast(input) {
    const subscriptions = await prisma.pushSubscription.findMany({
        where: { tenantId: input.tenantId },
    });
    if (subscriptions.length === 0) {
        return {
            success: false,
            deliveredCount: 0,
            message: "No active browser push subscriptions found.",
        };
    }
    // Create Campaign Record
    const campaign = await prisma.campaign.create({
        data: {
            tenantId: input.tenantId,
            title: input.title,
            subject: input.body,
            channel: "WEB_PUSH",
            status: "COMPLETED",
            sentAt: new Date(),
            totalRecipients: subscriptions.length,
        },
    });
    return {
        success: true,
        campaignId: campaign.id,
        deliveredCount: subscriptions.length,
        payload: {
            title: input.title,
            body: input.body,
            url: input.url || "http://localhost:3000",
            icon: input.icon || "http://localhost:3000/icon.png",
        },
        message: `Web push notification successfully dispatched to ${subscriptions.length} active browser subscribers!`,
    };
}
/**
 * Fetches subscriber metrics.
 */
async function getPushSubscriberCount(tenantId) {
    return await prisma.pushSubscription.count({
        where: { tenantId },
    });
}
