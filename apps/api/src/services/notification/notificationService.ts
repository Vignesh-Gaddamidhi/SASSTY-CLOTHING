import nodemailer from "nodemailer";

interface OrderNotificationPayload {
  orderId: string;
  customerName: string;
  customerEmail: string;
  customerPhone: string;
  totalAmount: number;
  paymentMethod: string;
  gatewayTxId: string;
  items: Array<{ title: string; price: number; quantity: number }>;
}

// 1. EMAIL TRANSPORTER (SMTP Configuration)
const transporter = nodemailer.createTransport({
  host: process.env.SMTP_HOST || "smtp.gmail.com",
  port: Number(process.env.SMTP_PORT) || 587,
  secure: false,
  auth: {
    user: process.env.SMTP_USER || "your-email@gmail.com",
    pass: process.env.SMTP_PASS || "your-app-password",
  },
});

// Send Order Email Confirmation
export async function sendEmailNotification(payload: OrderNotificationPayload) {
  try {
    const itemsListHtml = payload.items
      .map(
        (i) =>
          `<li style="padding: 6px 0; border-bottom: 1px solid #eee;">
            <strong>${i.title}</strong> × ${i.quantity} — <span style="color: #059669;">₹${(i.price * i.quantity).toLocaleString("en-IN")}</span>
          </li>`
      )
      .join("");

    const mailOptions = {
      from: `"SASSTY MENSWEAR" <${process.env.SMTP_USER || "orders@sassty.com"}>`,
      to: payload.customerEmail,
      subject: `Order Confirmation #${payload.orderId} — SASSTY MENSWEAR`,
      html: `
        <div style="font-family: Arial, sans-serif; max-width: 600px; margin: 0 auto; background: #ffffff; padding: 24px; border: 1px solid #e2e8f0; border-radius: 16px;">
          <div style="text-align: center; border-bottom: 2px solid #D4AF37; padding-bottom: 16px;">
            <h1 style="color: #0f172a; margin: 0; font-size: 24px; font-family: Georgia, serif;">SASSTY MENSWEAR</h1>
            <p style="color: #D4AF37; font-size: 11px; letter-spacing: 2px; text-transform: uppercase; margin-top: 4px;">Order Confirmation</p>
          </div>
          
          <div style="padding: 20px 0;">
            <p style="font-size: 14px; color: #334155;">Dear <strong>${payload.customerName}</strong>,</p>
            <p style="font-size: 14px; color: #334155; leading-height: 1.6;">
              Thank you for your order! Your purchase has been confirmed and is currently being prepared for dispatch.
            </p>

            <div style="background: #f8fafc; border-radius: 12px; padding: 16px; margin: 20px 0;">
              <p style="margin: 0 0 8px 0; font-size: 12px; color: #64748b;">ORDER REF: <strong style="color: #0f172a;">${payload.orderId}</strong></p>
              <p style="margin: 0 0 8px 0; font-size: 12px; color: #64748b;">PAYMENT MODE: <strong style="color: #0f172a;">${payload.paymentMethod}</strong></p>
              <p style="margin: 0; font-size: 12px; color: #64748b;">UTR REF: <strong style="color: #0f172a;">${payload.gatewayTxId}</strong></p>
            </div>

            <h3 style="font-size: 14px; text-transform: uppercase; color: #0f172a; border-bottom: 1px solid #cbd5e1; padding-bottom: 8px;">Order Summary</h3>
            <ul style="list-style: none; padding: 0; font-size: 13px; color: #334155;">
              ${itemsListHtml}
            </ul>

            <div style="text-align: right; padding-top: 12px;">
              <p style="font-size: 16px; color: #0f172a;">Total Payable: <strong style="color: #059669;">₹${payload.totalAmount.toLocaleString("en-IN")}</strong></p>
            </div>
          </div>

          <div style="text-align: center; border-top: 1px solid #e2e8f0; padding-top: 16px; font-size: 11px; color: #94a3b8;">
            <p>© 2026 SASSTY MENSWEAR • High-Fashion Apparel & Luxury Atelier</p>
          </div>
        </div>
      `,
    };

    if (process.env.SMTP_USER && process.env.SMTP_USER !== "your-email@gmail.com") {
      await transporter.sendMail(mailOptions);
      console.log(`[NOTIFICATION] Email sent to ${payload.customerEmail}`);
    } else {
      console.log(
        `[NOTIFICATION MOCK] Email ready for ${payload.customerEmail} (Configure SMTP in .env)`
      );
    }
  } catch (err) {
    console.error("[NOTIFICATION ERROR] Email failed:", err);
  }
}

// 2. TELEGRAM BOT NOTIFICATION
export async function sendTelegramNotification(payload: OrderNotificationPayload) {
  try {
    const botToken = process.env.TELEGRAM_BOT_TOKEN;
    const chatId = process.env.TELEGRAM_CHAT_ID;

    const message = `
🛍️ *NEW ORDER CONFIRMED — SASSTY MENSWEAR*

*Order ID:* \`${payload.orderId}\`
*Customer:* ${payload.customerName}
*Email:* ${payload.customerEmail}
*Phone:* \`${payload.customerPhone}\`
*Total Amount:* ₹${payload.totalAmount.toLocaleString("en-IN")}
*Payment Mode:* ${payload.paymentMethod}
*UTR / Gateway Tx:* \`${payload.gatewayTxId}\`

📦 *Ordered Items:*
${payload.items.map((i) => `• ${i.title} (x${i.quantity})`).join("\n")}
    `;

    if (botToken && chatId) {
      await fetch(`https://api.telegram.org/bot${botToken}/sendMessage`, {
        method: "POST",
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify({
          chat_id: chatId,
          text: message,
          parse_mode: "Markdown",
        }),
      });
      console.log(`[NOTIFICATION] Telegram alert sent for Order #${payload.orderId}`);
    } else {
      console.log(
        `[NOTIFICATION MOCK] Telegram message ready for #${payload.orderId} (Configure TELEGRAM_BOT_TOKEN & TELEGRAM_CHAT_ID in .env)`
      );
    }
  } catch (err) {
    console.error("[NOTIFICATION ERROR] Telegram failed:", err);
  }
}

// 3. SMS NOTIFICATION (Fast2SMS / Twilio Integration)
export async function sendSmsNotification(payload: OrderNotificationPayload) {
  try {
    const apiKey = process.env.FAST2SMS_API_KEY;
    const cleanPhone = payload.customerPhone.replace(/[^0-9]/g, "").slice(-10);

    const smsMessage = `Thank you ${payload.customerName}! Your SASSTY MENSWEAR Order #${payload.orderId} for Rs.${payload.totalAmount.toLocaleString("en-IN")} is confirmed. UTR: ${payload.gatewayTxId}`;

    if (apiKey && cleanPhone.length === 10) {
      await fetch("https://www.fast2sms.com/dev/bulkV2", {
        method: "POST",
        headers: {
          authorization: apiKey,
          "Content-Type": "application/json",
        },
        body: JSON.stringify({
          route: "q",
          message: smsMessage,
          language: "english",
          numbers: cleanPhone,
        }),
      });
      console.log(`[NOTIFICATION] SMS sent to +91 ${cleanPhone}`);
    } else {
      console.log(`[NOTIFICATION MOCK] SMS ready for +91 ${cleanPhone}: "${smsMessage}"`);
    }
  } catch (err) {
    console.error("[NOTIFICATION ERROR] SMS failed:", err);
  }
}

// Unified Trigger: Dispatches Email, Telegram, and SMS in Parallel
export async function dispatchAllOrderNotifications(payload: OrderNotificationPayload) {
  await Promise.allSettled([
    sendEmailNotification(payload),
    sendTelegramNotification(payload),
    sendSmsNotification(payload),
  ]);
}
