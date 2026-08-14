"use strict";
var __importDefault = (this && this.__importDefault) || function (mod) {
    return (mod && mod.__esModule) ? mod : { "default": mod };
};
Object.defineProperty(exports, "__esModule", { value: true });
exports.encryptFieldValue = encryptFieldValue;
exports.decryptFieldValue = decryptFieldValue;
exports.maskPiiFieldValue = maskPiiFieldValue;
const crypto_1 = __importDefault(require("crypto"));
// AES-256-GCM Key Configuration (32 bytes)
const ALGORITHM = "aes-256-gcm";
const IV_LENGTH = 12; // 96-bit recommended IV length for GCM
const AUTH_TAG_LENGTH = 16; // 128-bit authentication tag
// Default 256-bit Master Key for local development & fallback
const MASTER_KEY_HEX = process.env.FIELD_ENCRYPTION_KEY ||
    "6f7361737374795f7365637572655f6d61737465725f6b65795f3235365f62697473"; // 64 hex characters = 32 bytes
function getMasterKeyBuffer() {
    return Buffer.from(MASTER_KEY_HEX.slice(0, 64), "hex");
}
/**
 * Encrypts a plaintext string using AES-256-GCM field-level encryption.
 */
function encryptFieldValue(plaintext) {
    if (!plaintext) {
        throw new Error("Cannot encrypt null or empty string.");
    }
    const key = getMasterKeyBuffer();
    const iv = crypto_1.default.randomBytes(IV_LENGTH);
    const cipher = crypto_1.default.createCipheriv(ALGORITHM, key, iv, {
        authTagLength: AUTH_TAG_LENGTH,
    });
    let encrypted = cipher.update(plaintext, "utf8", "base64");
    encrypted += cipher.final("base64");
    const authTag = cipher.getAuthTag().toString("base64");
    const ivBase64 = iv.toString("base64");
    const envelopeString = `enc:v1:${ivBase64}:${authTag}:${encrypted}`;
    return {
        version: "v1",
        iv: ivBase64,
        authTag,
        ciphertext: encrypted,
        envelopeString,
    };
}
/**
 * Decrypts a field-level AES-256-GCM envelope string ("enc:v1:<iv>:<authTag>:<ciphertext>").
 */
function decryptFieldValue(envelopeString) {
    if (!envelopeString || !envelopeString.startsWith("enc:v1:")) {
        // If field is unencrypted legacy plaintext, return as-is
        return envelopeString;
    }
    const parts = envelopeString.split(":");
    if (parts.length !== 5) {
        throw new Error("Invalid encrypted envelope format.");
    }
    const [_, version, ivBase64, authTagBase64, ciphertextBase64] = parts;
    const key = getMasterKeyBuffer();
    const iv = Buffer.from(ivBase64, "base64");
    const authTag = Buffer.from(authTagBase64, "base64");
    const decipher = crypto_1.default.createDecipheriv(ALGORITHM, key, iv, {
        authTagLength: AUTH_TAG_LENGTH,
    });
    decipher.setAuthTag(authTag);
    let decrypted = decipher.update(ciphertextBase64, "base64", "utf8");
    decrypted += decipher.final("utf8");
    return decrypted;
}
/**
 * Masks sensitive PII data fields for UI presentation and log safety.
 */
function maskPiiFieldValue(value, type) {
    if (!value)
        return "";
    switch (type) {
        case "CARD": {
            const clean = value.replace(/\D/g, "");
            const last4 = clean.slice(-4) || "0000";
            return `•••• •••• •••• ${last4}`;
        }
        case "PHONE": {
            if (value.length < 6)
                return "••••••";
            return value.slice(0, 3) + "•••••" + value.slice(-2);
        }
        case "EMAIL": {
            const [local, domain] = value.split("@");
            if (!domain)
                return "••••@••••.com";
            const maskedLocal = local.length > 2 ? `${local[0]}•••${local[local.length - 1]}` : "••";
            return `${maskedLocal}@${domain}`;
        }
        case "TAX": {
            if (value.length < 5)
                return "••••••••";
            return value.slice(0, 2) + "••••••••" + value.slice(-2);
        }
        default:
            return "••••••••";
    }
}
