import { NotificationChannel, NotificationType } from "@sassty/database";

export interface NotificationTemplate {
  id: string;
  tenantId: string;
  templateCode: string; // e.g. "ORDER_CONFIRMED", "SHIPMENT_DISPATCHED", "REFUND_ISSUED"
  channel: NotificationChannel;
  type: NotificationType;
  title: string;
  subjectTemplate?: string; // For Email / Push
  bodyTemplate: string; // Handlebars variable template
  isActive: boolean;
  updatedAt: string;
}

export interface RenderTemplateInput {
  templateCode: string;
  channel: NotificationChannel;
  variables: Record<string, string | number>;
}

// In-Memory Notification Template Registry
const localTemplateRegistry: NotificationTemplate[] = [
  {
    id: "tmpl-1",
    tenantId: "11111111-1111-1111-1111-111111111111",
    templateCode: "ORDER_CONFIRMED",
    channel: NotificationChannel.EMAIL,
    type: NotificationType.TRANSACTIONAL,
    title: "Order Confirmation Email",
    subjectTemplate: "Order {{orderNumber}} Confirmed - SASSTY CLOTHING",
    bodyTemplate:
      "Dear {{customerName}},\n\nThank you for your order {{orderNumber}} totaling ₹{{grandTotal}}. Your 320 GSM heavyweight apparel items are being prepared at our atelier.\n\nTrack your order status anytime at {{orderStatusUrl}}.\n\nBest regards,\nSASSTY Atelier",
    isActive: true,
    updatedAt: new Date().toISOString(),
  },
  {
    id: "tmpl-2",
    tenantId: "11111111-1111-1111-1111-111111111111",
    templateCode: "ORDER_CONFIRMED",
    channel: NotificationChannel.WHATSAPP,
    type: NotificationType.TRANSACTIONAL,
    title: "Order Confirmation WhatsApp Message",
    bodyTemplate:
      "🔥 *SASSTY CLOTHING Order Confirmation*\n\nHi {{customerName}}, your order *{{orderNumber}}* (₹{{grandTotal}}) is confirmed!\n\n🚚 Live Tracking: {{trackingUrl}}\n\nThank you for choosing SASSTY Atelier.",
    isActive: true,
    updatedAt: new Date().toISOString(),
  },
  {
    id: "tmpl-3",
    tenantId: "11111111-1111-1111-1111-111111111111",
    templateCode: "SHIPMENT_DISPATCHED",
    channel: NotificationChannel.SMS,
    type: NotificationType.TRANSACTIONAL,
    title: "Shipment Dispatch SMS DLT Template",
    bodyTemplate:
      "SASSTY: Hi {{customerName}}, order {{orderNumber}} has been dispatched via {{courierName}}. AWB: {{trackingNumber}}. Track: {{trackingUrl}}",
    isActive: true,
    updatedAt: new Date().toISOString(),
  },
  {
    id: "tmpl-4",
    tenantId: "11111111-1111-1111-1111-111111111111",
    templateCode: "REFUND_ISSUED",
    channel: NotificationChannel.TELEGRAM,
    type: NotificationType.TRANSACTIONAL,
    title: "Refund Processed Telegram Notification",
    bodyTemplate:
      "💳 *SASSTY Refund Notice*\n\nDear {{customerName}}, a refund of ₹{{refundAmount}} for order {{orderNumber}} has been credited to your payment account.\n\nRef: {{transactionRef}}",
    isActive: true,
    updatedAt: new Date().toISOString(),
  },
];

/**
 * Replaces Handlebar {{variableKey}} tags with actual runtime order values.
 */
export function renderTemplateText(
  templateText: string,
  variables: Record<string, string | number>
): string {
  if (!templateText) return "";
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
export function compileNotificationTemplate(input: RenderTemplateInput) {
  const tmpl =
    localTemplateRegistry.find(
      (t) => t.templateCode === input.templateCode && t.channel === input.channel
    ) || localTemplateRegistry[0];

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

export function getAllNotificationTemplates() {
  return localTemplateRegistry;
}

export function saveNotificationTemplate(tmplInput: Partial<NotificationTemplate>) {
  const existingIdx = localTemplateRegistry.findIndex(
    (t) => t.templateCode === tmplInput.templateCode && t.channel === tmplInput.channel
  );

  if (existingIdx >= 0) {
    localTemplateRegistry[existingIdx] = {
      ...localTemplateRegistry[existingIdx],
      ...tmplInput,
      updatedAt: new Date().toISOString(),
    } as NotificationTemplate;
    return localTemplateRegistry[existingIdx];
  } else {
    const newTmpl: NotificationTemplate = {
      id: `tmpl-${Date.now()}`,
      tenantId: tmplInput.tenantId || "11111111-1111-1111-1111-111111111111",
      templateCode: tmplInput.templateCode || "ORDER_CONFIRMED",
      channel: tmplInput.channel || NotificationChannel.EMAIL,
      type: tmplInput.type || NotificationType.TRANSACTIONAL,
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
