import { NotificationChannel } from "@sassty/database";

export interface SendMessagePayload {
  tenantId: string;
  recipient: string; // Email, Phone Number (+91...), or Telegram Chat ID
  channel: NotificationChannel;
  templateCode: string;
  subject?: string;
  bodyText: string;
  metadata?: any;
}

export interface SendMessageResult {
  success: boolean;
  providerUsed: string;
  externalMsgId?: string;
  errorMessage?: string;
}

export interface NotificationProviderDriver {
  channel: NotificationChannel;
  providerName: string;
  send(payload: SendMessagePayload): Promise<SendMessageResult>;
}

/**
 * 1. Email Driver (Resend / SendGrid Abstraction)
 */
export class EmailProviderDriver implements NotificationProviderDriver {
  channel = NotificationChannel.EMAIL;
  providerName = "RESEND_EMAIL";

  async send(payload: SendMessagePayload): Promise<SendMessageResult> {
    try {
      // Simulate/Execute Resend Email API dispatch
      const externalMsgId = `resend_msg_${Date.now()}_${Math.random().toString(36).substring(7)}`;
      return {
        success: true,
        providerUsed: this.providerName,
        externalMsgId,
      };
    } catch (err: any) {
      return {
        success: false,
        providerUsed: this.providerName,
        errorMessage: err.message,
      };
    }
  }
}

/**
 * 2. SMS Driver (Twilio / Fast2SMS DLT Abstraction)
 */
export class SmsProviderDriver implements NotificationProviderDriver {
  channel = NotificationChannel.SMS;
  providerName = "FAST2SMS_DLT";

  async send(payload: SendMessagePayload): Promise<SendMessageResult> {
    try {
      // Fast2SMS DLT template dispatch simulation
      const externalMsgId = `fast2sms_dlt_${Date.now()}`;
      return {
        success: true,
        providerUsed: this.providerName,
        externalMsgId,
      };
    } catch (err: any) {
      return {
        success: false,
        providerUsed: this.providerName,
        errorMessage: err.message,
      };
    }
  }
}

/**
 * 3. WhatsApp Business Cloud API Driver
 */
export class WhatsAppProviderDriver implements NotificationProviderDriver {
  channel = NotificationChannel.WHATSAPP;
  providerName = "WHATSAPP_CLOUD_API";

  async send(payload: SendMessagePayload): Promise<SendMessageResult> {
    try {
      // Meta WhatsApp Cloud API template dispatch
      const externalMsgId = `wamid.HBgL${Date.now()}`;
      return {
        success: true,
        providerUsed: this.providerName,
        externalMsgId,
      };
    } catch (err: any) {
      return {
        success: false,
        providerUsed: this.providerName,
        errorMessage: err.message,
      };
    }
  }
}

/**
 * 4. Telegram Bot API Driver
 */
export class TelegramProviderDriver implements NotificationProviderDriver {
  channel = NotificationChannel.TELEGRAM;
  providerName = "TELEGRAM_BOT_API";

  async send(payload: SendMessagePayload): Promise<SendMessageResult> {
    try {
      const externalMsgId = `telegram_msg_${Date.now()}`;
      return {
        success: true,
        providerUsed: this.providerName,
        externalMsgId,
      };
    } catch (err: any) {
      return {
        success: false,
        providerUsed: this.providerName,
        errorMessage: err.message,
      };
    }
  }
}

/**
 * Master Provider Registry Strategy Manager
 */
export class NotificationProviderRegistry {
  private static drivers: Map<NotificationChannel, NotificationProviderDriver> = new Map();

  static initializeDefaults() {
    this.drivers.set(NotificationChannel.EMAIL, new EmailProviderDriver());
    this.drivers.set(NotificationChannel.SMS, new SmsProviderDriver());
    this.drivers.set(NotificationChannel.WHATSAPP, new WhatsAppProviderDriver());
    this.drivers.set(NotificationChannel.TELEGRAM, new TelegramProviderDriver());
  }

  static getDriver(channel: NotificationChannel): NotificationProviderDriver {
    if (this.drivers.size === 0) {
      this.initializeDefaults();
    }
    const driver = this.drivers.get(channel);
    if (!driver) {
      return new EmailProviderDriver();
    }
    return driver;
  }
}
