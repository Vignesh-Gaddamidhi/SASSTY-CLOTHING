"use strict";
Object.defineProperty(exports, "__esModule", { value: true });
exports.renderTemplateText = renderTemplateText;
exports.compileNotificationTemplate = compileNotificationTemplate;
exports.getAllNotificationTemplates = getAllNotificationTemplates;
exports.saveNotificationTemplate = saveNotificationTemplate;
const database_1 = require("@sassty/database");
// In-Memory Notification Template Registry
const localTemplateRegistry = [
    {
        id: "tmpl-1",
        tenantId: "11111111-1111-1111-1111-111111111111",
        templateCode: "ORDER_CONFIRMED",
        channel: database_1.NotificationChannel.EMAIL,
        type: database_1.NotificationType.TRANSACTIONAL,
        title: "Order Confirmation Email",
        subjectTemplate: "Order {{orderNumber}} Confirmed - SASSTY CLOTHING",
        bodyTemplate: "Dear {{customerName}},\n\nThank you for your order {{orderNumber}} totaling ₹{{grandTotal}}. Your 320 GSM heavyweight apparel items are being prepared at our atelier.\n\nTrack your order status anytime at {{orderStatusUrl}}.\n\nBest regards,\nSASSTY Atelier",
        isActive: true,
        updatedAt: new Date().toISOString(),
    },
    {
        id: "tmpl-2",
        tenantId: "11111111-1111-1111-1111-111111111111",
        templateCode: "ORDER_CONFIRMED",
        channel: database_1.NotificationChannel.WHATSAPP,
        type: database_1.NotificationType.TRANSACTIONAL,
        title: "Order Confirmation WhatsApp Message",
        bodyTemplate: "🔥 *SASSTY CLOTHING Order Confirmation*\n\nHi {{customerName}}, your order *{{orderNumber}}* (₹{{grandTotal}}) is confirmed!\n\n🚚 Live Tracking: {{trackingUrl}}\n\nThank you for choosing SASSTY Atelier.",
        isActive: true,
        updatedAt: new Date().toISOString(),
    },
    {
        id: "tmpl-3",
        tenantId: "11111111-1111-1111-1111-111111111111",
        templateCode: "SHIPMENT_DISPATCHED",
        channel: database_1.NotificationChannel.SMS,
        type: database_1.NotificationType.TRANSACTIONAL,
        title: "Shipment Dispatch SMS DLT Template",
        bodyTemplate: "SASSTY: Hi {{customerName}}, order {{orderNumber}} has been dispatched via {{courierName}}. AWB: {{trackingNumber}}. Track: {{trackingUrl}}",
        isActive: true,
        updatedAt: new Date().toISOString(),
    },
    {
        id: "tmpl-4",
        tenantId: "11111111-1111-1111-1111-111111111111",
        templateCode: "REFUND_ISSUED",
        channel: database_1.NotificationChannel.TELEGRAM,
        type: database_1.NotificationType.TRANSACTIONAL,
        title: "Refund Processed Telegram Notification",
        bodyTemplate: "💳 *SASSTY Refund Notice*\n\nDear {{customerName}}, a refund of ₹{{refundAmount}} for order {{orderNumber}} has been credited to your payment account.\n\nRef: {{transactionRef}}",
        isActive: true,
        updatedAt: new Date().toISOString(),
    },
];
/**
 * Replaces Handlebar {{variableKey}} tags with actual runtime order values.
 */
function renderTemplateText(templateText, variables) {
    if (!templateText)
        return "";
    let rendered = templateText;
    Object.keys(variables).forEach((key) => {
        const regex = new RegExp(`{{\\s*${key}\\s*}}`, "g");
        rendered = rendered.replace(regex, String(variables[key]));
    });
    return rendered;
}
/**
 * Renders subject and body for a given template code, channel, and variables payload.
 */
function compileNotificationTemplate(input) {
    const tmpl = localTemplateRegistry.find((t) => t.templateCode === input.templateCode && t.channel === input.channel) || localTemplateRegistry[0];
    const renderedSubject = tmpl.subjectTemplate
        ? renderTemplateText(tmpl.subjectTemplate, input.variables)
        : undefined;
    const renderedBody = renderTemplateText(tmpl.bodyTemplate, input.variables);
    return {
        templateCode: tmpl.templateCode,
        channel: tmpl.channel,
        renderedSubject,
        renderedBody,
        appliedVariables: input.variables,
    };
}
function getAllNotificationTemplates() {
    return localTemplateRegistry;
}
function saveNotificationTemplate(tmplInput) {
    const existingIdx = localTemplateRegistry.findIndex((t) => t.templateCode === tmplInput.templateCode && t.channel === tmplInput.channel);
    if (existingIdx >= 0) {
        localTemplateRegistry[existingIdx] = {
            ...localTemplateRegistry[existingIdx],
            ...tmplInput,
            updatedAt: new Date().toISOString(),
        };
        return localTemplateRegistry[existingIdx];
    }
    else {
        const newTmpl = {
            id: `tmpl-${Date.now()}`,
            tenantId: tmplInput.tenantId || "11111111-1111-1111-1111-111111111111",
            templateCode: tmplInput.templateCode || "ORDER_CONFIRMED",
            channel: tmplInput.channel || database_1.NotificationChannel.EMAIL,
            type: tmplInput.type || database_1.NotificationType.TRANSACTIONAL,
            title: tmplInput.title || "Custom Order Template",
            subjectTemplate: tmplInput.subjectTemplate,
            bodyTemplate: tmplInput.bodyTemplate || "",
            isActive: true,
            updatedAt: new Date().toISOString(),
        };
        localTemplateRegistry.push(newTmpl);
        return newTmpl;
    }
}
