import { Router, Request, Response } from "express";
import {
  dispatchMultiChannelNotification,
  getTenantNotificationLogs,
} from "../services/notificationService";
import {
  enqueueNotificationJob,
  getNotificationQueueMetrics,
} from "../services/notifications/notificationQueue";
import {
  getAllNotificationTemplates,
  compileNotificationTemplate,
  saveNotificationTemplate,
} from "../services/notificationTemplateService";
import { triggerOrderMilestoneNotification } from "../services/notifications/transactionalEventTriggers";
import { triggerSystemAlert } from "../services/notifications/systemAlertService";
import {
  getCustomerInAppNotifications,
  markNotificationsAsRead,
} from "../services/notifications/inAppNotificationService";
import {
  getCustomerNotificationPreferences,
  saveCustomerNotificationPreferences,
  getNotificationDeliveryAuditReport,
} from "../services/notifications/notificationAuditService";
import {
  registerPushSubscription,
  sendWebPushNotification,
  getPublicVapidKey,
} from "../services/notifications/webPushService";

const router = Router();

// Get Public VAPID Key
router.get("/push/vapid-key", async (req: Request, res: Response): Promise<void> => {
  try {
    const key = getPublicVapidKey();
    res.status(200).json({ success: true, vapidKey: key });
  } catch (error: any) {
    res.status(500).json({ success: false, error: error.message });
  }
});

// Register Web Push Subscription
router.post("/push/subscribe", async (req: Request, res: Response): Promise<void> => {
  try {
    const { userId, subscription } = req.body;
    if (!subscription || !subscription.endpoint) {
      res.status(400).json({ success: false, error: "Subscription endpoint is required." });
      return;
    }

    const registered = await registerPushSubscription(userId || "default-user", subscription);
    res.status(200).json({ success: true, data: registered });
  } catch (error: any) {
    res.status(500).json({ success: false, error: error.message });
  }
});

// Test Web Push Message Dispatch
router.post("/push/send", async (req: Request, res: Response): Promise<void> => {
  try {
    const { userId, title, body, url } = req.body;
    if (!title || !body) {
      res.status(400).json({ success: false, error: "title and body are required." });
      return;
    }

    const result = await sendWebPushNotification(userId || "default-user", {
      title,
      body,
      url,
    });

    res.status(200).json({ success: true, data: result });
  } catch (error: any) {
    res.status(500).json({ success: false, error: error.message });
  }
});

// Storefront Customer Notification Preferences (Get)
router.get("/preferences", async (req: Request, res: Response): Promise<void> => {
  try {
    const userId = (req.query.userId as string) || "default-user";
    const prefs = await getCustomerNotificationPreferences(userId);
    res.status(200).json({ success: true, data: prefs });
  } catch (error: any) {
    res.status(500).json({ success: false, error: error.message });
  }
});

// Storefront Customer Notification Preferences (Save)
router.post("/preferences/save", async (req: Request, res: Response): Promise<void> => {
  try {
    const { userId, preferences } = req.body;
    const updated = await saveCustomerNotificationPreferences(
      userId || "default-user",
      preferences || {}
    );
    res.status(200).json({ success: true, data: updated });
  } catch (error: any) {
    res.status(500).json({ success: false, error: error.message });
  }
});

// Admin Multi-Channel Delivery Audit Report
router.get("/audit", async (req: Request, res: Response): Promise<void> => {
  try {
    const tenantId = (req.query.tenantId as string) || "11111111-1111-1111-1111-111111111111";
    const report = await getNotificationDeliveryAuditReport(tenantId);
    res.status(200).json({ success: true, data: report });
  } catch (error: any) {
    res.status(500).json({ success: false, error: error.message });
  }
});

// Storefront Customer In-App Notification Feed
router.get("/in-app/feed", async (req: Request, res: Response): Promise<void> => {
  try {
    const userId = (req.query.userId as string) || "default-user";
    const feed = await getCustomerInAppNotifications(userId);
    res.status(200).json({ success: true, data: feed });
  } catch (error: any) {
    res.status(500).json({ success: false, error: error.message });
  }
});

// Mark Customer In-App Notifications as Read
router.post("/in-app/mark-read", async (req: Request, res: Response): Promise<void> => {
  try {
    const { userId, notificationIds } = req.body;
    const updated = await markNotificationsAsRead(userId || "default-user", notificationIds);
    res.status(200).json({ success: true, data: updated });
  } catch (error: any) {
    res.status(500).json({ success: false, error: error.message });
  }
});

// Internal System & Employee Alert Trigger Endpoint
router.post("/alerts/trigger", async (req: Request, res: Response): Promise<void> => {
  try {
    const tenantId = req.body.tenantId || "11111111-1111-1111-1111-111111111111";
    const { category, severity, targetDepartment, entityId, title, message } = req.body;

    if (!category || !title || !message) {
      res.status(400).json({ success: false, error: "category, title, and message are required." });
      return;
    }

    const alertResult = await triggerSystemAlert({
      tenantId,
      category,
      severity: severity || "MEDIUM",
      targetDepartment: targetDepartment || "OPERATIONS",
      entityId,
      title,
      message,
    });

    res.status(200).json({ success: true, data: alertResult });
  } catch (error: any) {
    res.status(500).json({ success: false, error: error.message });
  }
});

// Order Milestone Event Trigger Endpoint
router.post("/triggers/order-milestone", async (req: Request, res: Response): Promise<void> => {
  try {
    const tenantId = req.body.tenantId || "11111111-1111-1111-1111-111111111111";
    const {
      event,
      orderId,
      orderNumber,
      customerName,
      customerEmail,
      customerPhone,
      grandTotal,
      courierName,
      trackingNumber,
      refundAmount,
      transactionRef,
    } = req.body;

    if (!event || !orderNumber || !customerEmail) {
      res
        .status(400)
        .json({ success: false, error: "event, orderNumber, and customerEmail are required." });
      return;
    }

    const result = await triggerOrderMilestoneNotification(event, {
      tenantId,
      orderId: orderId || `ord-${Date.now()}`,
      orderNumber,
      customerName: customerName || "Vignesh Gaddamidhi",
      customerEmail,
      customerPhone: customerPhone || "+919876543210",
      grandTotal: grandTotal || 2499,
      courierName,
      trackingNumber,
      refundAmount,
      transactionRef,
    });

    res.status(200).json({ success: true, data: result });
  } catch (error: any) {
    res.status(500).json({ success: false, error: error.message });
  }
});

// Fetch All Templates
router.get("/templates", async (req: Request, res: Response): Promise<void> => {
  try {
    const templates = getAllNotificationTemplates();
    res.status(200).json({ success: true, data: templates });
  } catch (error: any) {
    res.status(500).json({ success: false, error: error.message });
  }
});

// Real-Time Handlebars Template Compile & Preview
router.post("/templates/compile", async (req: Request, res: Response): Promise<void> => {
  try {
    const { templateCode, channel, variables } = req.body;
    if (!templateCode || !channel) {
      res.status(400).json({ success: false, error: "templateCode and channel are required." });
      return;
    }

    const defaultVariables = {
      customerName: "Vignesh Gaddamidhi",
      orderNumber: "ORD-9281",
      grandTotal: "2,499",
      trackingNumber: "AWB9876543210",
      trackingUrl: "https://sassty.com/track/ORD-9281",
      courierName: "BlueDart Express",
      refundAmount: "2,499",
      transactionRef: "TXN_782910384",
      orderStatusUrl: "https://sassty.com/account/orders/ORD-9281",
    };

    const compiled = compileNotificationTemplate({
      templateCode,
      channel,
      variables: variables || defaultVariables,
    });

    res.status(200).json({ success: true, data: compiled });
  } catch (error: any) {
    res.status(500).json({ success: false, error: error.message });
  }
});

// Asynchronous Queue Enqueue Endpoint
router.post("/queue/enqueue", async (req: Request, res: Response): Promise<void> => {
  try {
    const tenantId = req.body.tenantId || "11111111-1111-1111-1111-111111111111";
    const { recipient, channel, type, templateCode, subject, bodyText, userId } = req.body;

    if (!recipient || !channel || !bodyText) {
      res
        .status(400)
        .json({ success: false, error: "recipient, channel, and bodyText are required." });
      return;
    }

    const enqueued = await enqueueNotificationJob({
      tenantId,
      userId,
      recipient,
      channel,
      type,
      templateCode: templateCode || "ORDER_CONFIRMED",
      subject,
      bodyText,
    });

    res.status(202).json({
      success: true,
      message: "Notification payload enqueued for background worker processing.",
      data: enqueued,
    });
  } catch (error: any) {
    res.status(500).json({ success: false, error: error.message });
  }
});

// Fetch Queue Metrics & Worker Logs
router.get("/queue/metrics", async (req: Request, res: Response): Promise<void> => {
  try {
    const metrics = getNotificationQueueMetrics();
    res.status(200).json({ success: true, data: metrics });
  } catch (error: any) {
    res.status(500).json({ success: false, error: error.message });
  }
});

// Test Multi-Channel Message Dispatch
router.post("/dispatch", async (req: Request, res: Response): Promise<void> => {
  try {
    const tenantId = req.body.tenantId || "11111111-1111-1111-1111-111111111111";
    const { recipient, channel, type, templateCode, subject, bodyText, userId } = req.body;

    if (!recipient || !channel || !bodyText) {
      res
        .status(400)
        .json({ success: false, error: "recipient, channel, and bodyText are required." });
      return;
    }

    const result = await dispatchMultiChannelNotification({
      tenantId,
      userId,
      recipient,
      channel,
      type,
      templateCode: templateCode || "GENERAL_NOTIFICATION",
      subject,
      bodyText,
    });

    res.status(200).json({ success: true, data: result });
  } catch (error: any) {
    res.status(500).json({ success: false, error: error.message });
  }
});

// Fetch Notification Logs Audit
router.get("/logs", async (req: Request, res: Response): Promise<void> => {
  try {
    const tenantId = (req.query.tenantId as string) || "11111111-1111-1111-1111-111111111111";
    const logs = await getTenantNotificationLogs(tenantId);
    res.status(200).json({ success: true, data: logs });
  } catch (error: any) {
    res.status(500).json({ success: false, error: error.message });
  }
});

export default router;
