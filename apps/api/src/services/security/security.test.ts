import { describe, it, expect } from "vitest";
import { encryptFieldValue, decryptFieldValue } from "./fieldEncryptionService";
import { sanitizeXssValue } from "../../middleware/securitySanitizer";

describe("Security & Field Encryption Suite (Day 183)", () => {
  it("should encrypt and decrypt plaintext using AES-256-GCM correctly", () => {
    const rawPii = "4111111111114242";
    const envelope = encryptFieldValue(rawPii);

    expect(envelope.envelopeString).toContain("enc:v1:");
    expect(envelope.iv).toBeDefined();
    expect(envelope.authTag).toBeDefined();

    const decrypted = decryptFieldValue(envelope.envelopeString);
    expect(decrypted).toBe(rawPii);
  });

  it("should strip malicious script tags and event handlers via DOMPurify", () => {
    const maliciousInput =
      "<script>alert('xss')</script><img src=x onerror=alert('hack')>Clean Text";
    const sanitized = sanitizeXssValue(maliciousInput);

    expect(sanitized).not.toContain("<script>");
    expect(sanitized).not.toContain("onerror=");
    expect(sanitized).toContain("Clean Text");
  });
});
