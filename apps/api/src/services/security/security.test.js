"use strict";
Object.defineProperty(exports, "__esModule", { value: true });
const vitest_1 = require("vitest");
const fieldEncryptionService_1 = require("./fieldEncryptionService");
const securitySanitizer_1 = require("../../middleware/securitySanitizer");
(0, vitest_1.describe)("Security & Field Encryption Suite (Day 183)", () => {
    (0, vitest_1.it)("should encrypt and decrypt plaintext using AES-256-GCM correctly", () => {
        const rawPii = "4111111111114242";
        const envelope = (0, fieldEncryptionService_1.encryptFieldValue)(rawPii);
        (0, vitest_1.expect)(envelope.envelopeString).toContain("enc:v1:");
        (0, vitest_1.expect)(envelope.iv).toBeDefined();
        (0, vitest_1.expect)(envelope.authTag).toBeDefined();
        const decrypted = (0, fieldEncryptionService_1.decryptFieldValue)(envelope.envelopeString);
        (0, vitest_1.expect)(decrypted).toBe(rawPii);
    });
    (0, vitest_1.it)("should strip malicious script tags and event handlers via DOMPurify", () => {
        const maliciousInput = "<script>alert('xss')</script><img src=x onerror=alert('hack')>Clean Text";
        const sanitized = (0, securitySanitizer_1.sanitizeXssValue)(maliciousInput);
        (0, vitest_1.expect)(sanitized).not.toContain("<script>");
        (0, vitest_1.expect)(sanitized).not.toContain("onerror=");
        (0, vitest_1.expect)(sanitized).toContain("Clean Text");
    });
});
