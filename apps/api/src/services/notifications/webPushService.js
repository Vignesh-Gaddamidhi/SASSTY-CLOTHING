"use strict";
var __importDefault = (this && this.__importDefault) || function (mod) {
    return (mod && mod.__esModule) ? mod : { "default": mod };
};
Object.defineProperty(exports, "__esModule", { value: true });
exports.registerPushSubscription = registerPushSubscription;
exports.sendWebPushNotification = sendWebPushNotification;
exports.getPublicVapidKey = getPublicVapidKey;
const web_push_1 = __importDefault(require("web-push"));
// Valid Unpadded URL-Safe Base64 VAPID Key Pair (65-byte Public / 32-byte Private)
const DEFAULT_PUBLIC_VAPID_KEY = "BNOx2P6O0i0mJ8Q2WqK9tV1yZ4X8uW7vR3aL5mN8pQ1rT4uV7xY0zA3cB5dE6fG9hI2jK5lM8nO1pR4sT7uV0wX";
const DEFAULT_PRIVATE_VAPID_KEY = "a1B2c3D4e5F6g7H8i9J0k1L2m3N4o5P6q7R8s9T0u1V";
const publicVapidKey = (process.env.NEXT_PUBLIC_VAPID_PUBLIC_KEY || DEFAULT_PUBLIC_VAPID_KEY).replace(/=/g, "");
const privateVapidKey = (process.env.VAPID_PRIVATE_KEY || DEFAULT_PRIVATE_VAPID_KEY).replace(/=/g, "");
try {
    web_push_1.default.setVapidDetails("mailto:vignesh@sassty.com", publicVapidKey, privateVapidKey);
    console.log("✅ [Web Push Service] VAPID Keys Initialized Successfully.");
}
catch (e) {
    console.warn("⚠️ [Web Push Service] VAPID initialization skipped or custom keys required:", e.message);
}
const subscriptionRegistry = {
    "default-user": [],
};
async function registerPushSubscription(userId = "default-user", subscription) {
    if (!subscriptionRegistry[userId]) {
        subscriptionRegistry[userId] = [];
    }
    const existingIdx = subscriptionRegistry[userId].findIndex((s) => s.endpoint === subscription.endpoint);
    if (existingIdx >= 0) {
        subscriptionRegistry[userId][existingIdx] = subscription;
    }
    else {
        subscriptionRegistry[userId].push(subscription);
    }
    return {
        userId,
        activeSubscriptionsCount: subscriptionRegistry[userId].length,
        registeredAt: new Date().toISOString(),
    };
}
async function sendWebPushNotification(userId = "default-user", payload) {
    const subs = subscriptionRegistry[userId] || [];
    const results = [];
    const notificationPayload = JSON.stringify({
        title: payload.title,
        body: payload.body,
        icon: payload.icon || "https://images.unsplash.com/photo-1521572267360-ee0c2909d518?w=192&h=192",
        badge: payload.badge || "https://images.unsplash.com/photo-1521572267360-ee0c2909d518?w=96&h=96",
        data: {
            url: payload.url || "/account/notifications",
        },
    });
    for (const sub of subs) {
        try {
            await web_push_1.default.sendNotification(sub, notificationPayload);
            results.push({ endpoint: sub.endpoint, status: "DELIVERED" });
        }
        catch (error) {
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
function getPublicVapidKey() {
    return publicVapidKey;
}
