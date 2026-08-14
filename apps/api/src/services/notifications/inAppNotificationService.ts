import { PrismaClient, NotificationChannel } from "@sassty/database";

const prisma = new PrismaClient() as any;

export interface InAppNotificationItem {
  id: string;
  title: string;
  bodyText: string;
  type: "TRANSACTIONAL" | "PROMOTIONAL" | "SYSTEM";
  isRead: boolean;
  actionUrl?: string;
  createdAt: string;
}

// Memory-backed store for high-performance storefront drawer rendering
const localInAppStore: Record<string, InAppNotificationItem[]> = {
  "default-user": [
    {
      id: "notif-101",
      title: "🔥 Order #ORD-9281 Confirmed!",
      bodyText:
        "Your order for Heavyweight 320 GSM Drop-Shoulder Tee has been confirmed and is being prepared in our atelier.",
      type: "TRANSACTIONAL",
      isRead: false,
      actionUrl: "/account",
      createdAt: new Date().toISOString(),
    },
    {
      id: "notif-102",
      title: "✨ VIP Drops: Autumn Monochromatic Collection",
      bodyText:
        "Exclusive early access unlocked for Gold Tier members! Explore 12 new French Linen silhouettes.",
      type: "PROMOTIONAL",
      isRead: false,
      actionUrl: "/collections/couture",
      createdAt: new Date(Date.now() - 3600000).toISOString(),
    },
    {
      id: "notif-103",
      title: "🚚 Shipment Dispatched via BlueDart",
      bodyText: "Tracking AWB-8972103 assigned. Estimated delivery in 2 business days.",
      type: "TRANSACTIONAL",
      isRead: true,
      actionUrl: "/account",
      createdAt: new Date(Date.now() - 86400000).toISOString(),
    },
  ],
};

/**
 * Fetches in-app notifications and unread badge count for a customer.
 */
export async function getCustomerInAppNotifications(userId: string = "default-user") {
  const items = localInAppStore[userId] || localInAppStore["default-user"];
  const unreadCount = items.filter((n) => !n.isRead).length;

  return {
    userId,
    unreadCount,
    totalCount: items.length,
    notifications: items,
  };
}

/**
 * Marks in-app notifications as read.
 */
export async function markNotificationsAsRead(
  userId: string = "default-user",
  notificationIds?: string[]
) {
  const items = localInAppStore[userId] || localInAppStore["default-user"];

  if (notificationIds && notificationIds.length > 0) {
    items.forEach((item) => {
      if (notificationIds.includes(item.id)) {
        item.isRead = true;
      }
    });
  } else {
    items.forEach((item) => {
      item.isRead = true;
    });
  }

  return getCustomerInAppNotifications(userId);
}
