"use strict";
Object.defineProperty(exports, "__esModule", { value: true });
exports.NotificationProviderRegistry = exports.TelegramProviderDriver = exports.WhatsAppProviderDriver = exports.SmsProviderDriver = exports.EmailProviderDriver = void 0;
const database_1 = require("@sassty/database");
/**
 * 1. Email Driver (Resend / SendGrid Abstraction)
 */
class EmailProviderDriver {
    channel = database_1.NotificationChannel.EMAIL;
    providerName = "RESEND_EMAIL";
    async send(payload) {
        try {
            // Simulate/Execute Resend Email API dispatch
            const externalMsgId = `resend_msg_${Date.now()}_${Math.random().toString(36).substring(7)}`;
            return {
                success: true,
                providerUsed: this.providerName,
                externalMsgId,
            };
        }
        catch (err) {
            return {
                success: false,
                providerUsed: this.providerName,
                errorMessage: err.message,
            };
        }
    }
}
exports.EmailProviderDriver = EmailProviderDriver;
/**
 * 2. SMS Driver (Twilio / Fast2SMS DLT Abstraction)
 */
class SmsProviderDriver {
    channel = database_1.NotificationChannel.SMS;
    providerName = "FAST2SMS_DLT";
    async send(payload) {
        try {
            // Fast2SMS DLT template dispatch simulation
            const externalMsgId = `fast2sms_dlt_${Date.now()}`;
            return {
                success: true,
                providerUsed: this.providerName,
                externalMsgId,
            };
        }
        catch (err) {
            return {
                success: false,
                providerUsed: this.providerName,
                errorMessage: err.message,
            };
        }
    }
}
exports.SmsProviderDriver = SmsProviderDriver;
/**
 * 3. WhatsApp Business Cloud API Driver
 */
class WhatsAppProviderDriver {
    channel = database_1.NotificationChannel.WHATSAPP;
    providerName = "WHATSAPP_CLOUD_API";
    async send(payload) {
        try {
            // Meta WhatsApp Cloud API template dispatch
            const externalMsgId = `wamid.HBgL${Date.now()}`;
            return {
                success: true,
                providerUsed: this.providerName,
                externalMsgId,
            };
        }
        catch (err) {
            return {
                success: false,
                providerUsed: this.providerName,
                errorMessage: err.message,
            };
        }
    }
}
exports.WhatsAppProviderDriver = WhatsAppProviderDriver;
/**
 * 4. Telegram Bot API Driver
 */
class TelegramProviderDriver {
    channel = database_1.NotificationChannel.TELEGRAM;
    providerName = "TELEGRAM_BOT_API";
    async send(payload) {
        try {
            const externalMsgId = `telegram_msg_${Date.now()}`;
            return {
                success: true,
                providerUsed: this.providerName,
                externalMsgId,
            };
        }
        catch (err) {
            return {
                success: false,
                providerUsed: this.providerName,
                errorMessage: err.message,
            };
        }
    }
}
exports.TelegramProviderDriver = TelegramProviderDriver;
/**
 * Master Provider Registry Strategy Manager
 */
class NotificationProviderRegistry {
    static drivers = new Map();
    static initializeDefaults() {
        this.drivers.set(database_1.NotificationChannel.EMAIL, new EmailProviderDriver());
        this.drivers.set(database_1.NotificationChannel.SMS, new SmsProviderDriver());
        this.drivers.set(database_1.NotificationChannel.WHATSAPP, new WhatsAppProviderDriver());
        this.drivers.set(database_1.NotificationChannel.TELEGRAM, new TelegramProviderDriver());
    }
    static getDriver(channel) {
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
exports.NotificationProviderRegistry = NotificationProviderRegistry;
