"use strict";
Object.defineProperty(exports, "__esModule", { value: true });
exports.triggerSystemAlert = triggerSystemAlert;
const database_1 = require("@sassty/database");
const notificationQueue_1 = require("./notificationQueue");
const prisma = new database_1.PrismaClient();
/**
 * Routes internal operational alerts to employee department representatives.
 */
async function triggerSystemAlert(input) {
    // 1. Resolve employee recipients for the targeted department
    let employeeRecipients = [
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
                employeeRecipients = employees.map((e) => ({
                    email: e.user.email,
                    phone: e.phone || "+919876543210",
                    name: e.user.fullName,
                }));
            }
        }
    }
    catch (err) {
        console.warn("[System Alert Service]: Employee query fallback engaged.");
    }
    const enqueuedJobs = [];
    // 2. Dispatch alerts to each department employee
    for (const emp of employeeRecipients) {
        const alertSubject = `[ALERT - ${input.severity}] ${input.title}`;
        const alertBody = `🚨 SASSTY INTERNAL OPERATIONAL ALERT 🚨\n\nCategory: ${input.category}\nSeverity: ${input.severity}\nDepartment: ${input.targetDepartment}\n\nDetails: ${input.message}\n\nEntity Ref: ${input.entityId || "N/A"}\nTime: ${new Date().toLocaleString("en-IN")}`;
        // Dispatch Email Notification
        if (emp.email) {
            const emailJob = await (0, notificationQueue_1.enqueueNotificationJob)({
                tenantId: input.tenantId,
                recipient: emp.email,
                channel: database_1.NotificationChannel.EMAIL,
                type: database_1.NotificationType.SYSTEM_ALERT,
                templateCode: `ALERT_${input.category}`,
                subject: alertSubject,
                bodyText: alertBody,
                metadata: { category: input.category, severity: input.severity, ...input.metadata },
            });
            enqueuedJobs.push(emailJob.jobId);
        }
        // For HIGH and CRITICAL severity alerts, also dispatch WhatsApp
        if ((input.severity === database_1.AlertSeverity.HIGH || input.severity === database_1.AlertSeverity.CRITICAL) &&
            emp.phone) {
            const whatsappJob = await (0, notificationQueue_1.enqueueNotificationJob)({
                tenantId: input.tenantId,
                recipient: emp.phone,
                channel: database_1.NotificationChannel.WHATSAPP,
                type: database_1.NotificationType.SYSTEM_ALERT,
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
