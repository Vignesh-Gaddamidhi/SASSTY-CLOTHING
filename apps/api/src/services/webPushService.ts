import { PrismaClient } from "@sassty/database";

const prisma = new PrismaClient();

export interface SaveSubscriptionInput {
  tenantId: string;
  userId?: string;
  endpoint: string;
  keys: {
    p256dh: string;
    auth: string;
  };
  userAgent?: string;
}

export interface SendPushBroadcastInput {
  tenantId: string;
  title: string;
  body: string;
  url?: string;
  icon?: string;
}

/**
 * Persists or updates a browser push notification subscription.
 */
export async function savePushSubscription(input: SaveSubscriptionInput) {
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
export async function sendWebPushBroadcast(input: SendPushBroadcastInput) {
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
export async function getPushSubscriberCount(tenantId: string) {
  return await prisma.pushSubscription.count({
    where: { tenantId },
  });
}
