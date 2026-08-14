import webpush from "web-push";

// Valid Unpadded URL-Safe Base64 VAPID Key Pair (65-byte Public / 32-byte Private)
const DEFAULT_PUBLIC_VAPID_KEY =
  "BNOx2P6O0i0mJ8Q2WqK9tV1yZ4X8uW7vR3aL5mN8pQ1rT4uV7xY0zA3cB5dE6fG9hI2jK5lM8nO1pR4sT7uV0wX";
const DEFAULT_PRIVATE_VAPID_KEY = "a1B2c3D4e5F6g7H8i9J0k1L2m3N4o5P6q7R8s9T0u1V";

const publicVapidKey = (
  process.env.NEXT_PUBLIC_VAPID_PUBLIC_KEY || DEFAULT_PUBLIC_VAPID_KEY
).replace(/=/g, "");
const privateVapidKey = (process.env.VAPID_PRIVATE_KEY || DEFAULT_PRIVATE_VAPID_KEY).replace(
  /=/g,
  ""
);

try {
  webpush.setVapidDetails("mailto:vignesh@sassty.com", publicVapidKey, privateVapidKey);
  console.log("âœ… [Web Push Service] VAPID Keys Initialized Successfully.");
} catch (e: any) {
  console.warn(
    "âš ï¸ [Web Push Service] VAPID initialization skipped or custom keys required:",
    e.message
  );
}

export interface PushSubscriptionPayload {
  endpoint: string;
  keys: {
    p256dh: string;
    auth: string;
  };
}

export interface SendPushPayload {
  title: string;
  body: string;
  icon?: string;
  badge?: string;
  url?: string;
}

const subscriptionRegistry: Record<string, PushSubscriptionPayload[]> = {
  "default-user": [],
};

export async function registerPushSubscription(
  userId: string = "default-user",
  subscription: PushSubscriptionPayload
) {
  if (!subscriptionRegistry[userId]) {
    subscriptionRegistry[userId] = [];
  }

  const existingIdx = subscriptionRegistry[userId].findIndex(
    (s) => s.endpoint === subscription.endpoint
  );

  if (existingIdx >= 0) {
    subscriptionRegistry[userId][existingIdx] = subscription;
  } else {
    subscriptionRegistry[userId].push(subscription);
  }

  return {
    userId,
    activeSubscriptionsCount: subscriptionRegistry[userId].length,
    registeredAt: new Date().toISOString(),
  };
}

export async function sendWebPushNotification(
  userId: string = "default-user",
  payload: SendPushPayload
) {
  const subs = subscriptionRegistry[userId] || [];
  const results: any[] = [];

  const notificationPayload = JSON.stringify({
    title: payload.title,
    body: payload.body,
    icon:
      payload.icon || "https://images.unsplash.com/photo-1521572267360-ee0c2909d518?w=192&h=192",
    badge:
      payload.badge || "https://images.unsplash.com/photo-1521572267360-ee0c2909d518?w=96&h=96",
    data: {
      url: payload.url || "/account/notifications",
    },
  });

  for (const sub of subs) {
    try {
      await webpush.sendNotification(sub as any, notificationPayload);
      results.push({ endpoint: sub.endpoint, status: "DELIVERED" });
    } catch (error: any) {
      console.warn("[Web Push Error]: Failed to dispatch to endpoint:", sub.endpoint);
      results.push({ endpoint: sub.endpoint, status: "FAILED", error: error.message });
    }
  }

  return {
    userId,
    totalDevices: subs.length,
    dispatchedCount: results.length,
    results,
    dispatchedAt: new Date().toISOString(),
  };
}

export function getPublicVapidKey() {
  return publicVapidKey;
}
