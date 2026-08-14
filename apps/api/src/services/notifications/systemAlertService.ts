import {
  PrismaClient,
  AlertSeverity,
  NotificationChannel,
  NotificationType,
} from "@sassty/database";
import { enqueueNotificationJob } from "./notificationQueue";

const prisma = new PrismaClient() as any;

export type InternalAlertCategory =
  "LOW_STOCK_WARNING" | "NEW_RMA_REQUEST" | "HIGH_RISK_SECURITY" | "LARGE_ORDER_ANOMALY";

export interface TriggerSystemAlertInput {
  tenantId: string;
  category: InternalAlertCategory;
  severity: AlertSeverity;
  targetDepartment: string; // e.g. "WAREHOUSE", "INVENTORY", "SECURITY", "CUSTOMER_CARE"
  entityId?: string;
  title: string;
  message: string;
  metadata?: any;
}

/**
 * Routes internal operational alerts to employee department representatives.
 */
export async function triggerSystemAlert(input: TriggerSystemAlertInput) {
  // 1. Resolve employee recipients for the targeted department
  let employeeRecipients: { email: string; phone?: string; name: string }[] = [
    {
      email: "vignesh@sassty.com",
      phone: "+919876543210",
      name: "Vignesh Gaddamidhi (Super Admin)",
    },
  ];

  try {
    if (prisma.employeeProfile) {
      const employees = await prisma.employeeProfile.findMany({
        where: {
          tenantId: input.tenantId,
          status: "ACTIVE",
          department: { name: { contains: input.targetDepartment, mode: "insensitive" } },
        },
        include: { user: true },
      });

      if (employees.length > 0) {
        employeeRecipients = employees.map((e: any) => ({
          email: e.user.email,
          phone: e.phone || "+919876543210",
          name: e.user.fullName,
        }));
      }
    }
  } catch (err) {
    console.warn("[System Alert Service]: Employee query fallback engaged.");
  }

  const enqueuedJobs: string[] = [];

  // 2. Dispatch alerts to each department employee
  for (const emp of employeeRecipients) {
    const alertSubject = `[ALERT - ${input.severity}] ${input.title}`;
    const alertBody = `🚨 SASSTY INTERNAL OPERATIONAL ALERT 🚨\n\nCategory: ${input.category}\nSeverity: ${input.severity}\nDepartment: ${input.targetDepartment}\n\nDetails: ${input.message}\n\nEntity Ref: ${input.entityId || "N/A"}\nTime: ${new Date().toLocaleString("en-IN")}`;

    // Dispatch Email Notification
    if (emp.email) {
      const emailJob = await enqueueNotificationJob({
        tenantId: input.tenantId,
        recipient: emp.email,
        channel: NotificationChannel.EMAIL,
        type: NotificationType.SYSTEM_ALERT,
        templateCode: `ALERT_${input.category}`,
        subject: alertSubject,
        bodyText: alertBody,
        metadata: { category: input.category, severity: input.severity, ...input.metadata },
      });
      enqueuedJobs.push(emailJob.jobId);
    }

    // For HIGH and CRITICAL severity alerts, also dispatch WhatsApp
    if (
      (input.severity === AlertSeverity.HIGH || input.severity === AlertSeverity.CRITICAL) &&
      emp.phone
    ) {
      const whatsappJob = await enqueueNotificationJob({
        tenantId: input.tenantId,
        recipient: emp.phone,
        channel: NotificationChannel.WHATSAPP,
        type: NotificationType.SYSTEM_ALERT,
        templateCode: `ALERT_${input.category}`,
        bodyText: alertBody,
        metadata: { category: input.category, severity: input.severity, ...input.metadata },
      });
      enqueuedJobs.push(whatsappJob.jobId);
    }
  }

  return {
    category: input.category,
    severity: input.severity,
    targetDepartment: input.targetDepartment,
    recipientsNotifiedCount: employeeRecipients.length,
    enqueuedJobsCount: enqueuedJobs.length,
    jobIds: enqueuedJobs,
    alertTimestamp: new Date().toISOString(),
  };
}
