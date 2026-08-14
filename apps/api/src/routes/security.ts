import { Router, Request, Response } from "express";
import { queryAuditTrail } from "../services/security/auditLogService";
import {
  encryptFieldValue,
  decryptFieldValue,
  maskPiiFieldValue,
} from "../services/security/fieldEncryptionService";
import { sanitizeXssValue } from "../middleware/securitySanitizer";
import { generateCsrfToken } from "../middleware/csrfProtection";
import { getRateLimitMetrics } from "../middleware/rateLimiter";
import { runTenantIsolationVerification } from "../services/security/tenantIsolationService";
import {
  triggerDatabaseBackup,
  executeDatabaseRestore,
  getDisasterRecoveryMetrics,
} from "../services/security/disasterRecoveryService";
import { runMonorepoSecurityScan } from "../services/security/vulnerabilityScanService";

const router = Router();

// Run Full SAST & Monorepo Vulnerability Assessment Scan
router.get("/vulnerability-scan", async (req: Request, res: Response): Promise<void> => {
  try {
    const tenantId = (req.query.tenantId as string) || "11111111-1111-1111-1111-111111111111";
    const report = await runMonorepoSecurityScan(tenantId);
    res.status(200).json({ success: true, data: report });
  } catch (error: any) {
    res.status(500).json({ success: false, error: error.message });
  }
});

// Fetch Disaster Recovery Metrics & Backup Registry
router.get("/disaster-recovery/metrics", (req: Request, res: Response) => {
  const metrics = getDisasterRecoveryMetrics();
  res.status(200).json({ success: true, data: metrics });
});

// Trigger Instant PostgreSQL Database Snapshot
router.post("/disaster-recovery/backup", async (req: Request, res: Response): Promise<void> => {
  try {
    const tenantId = req.body.tenantId || "11111111-1111-1111-1111-111111111111";
    const backup = await triggerDatabaseBackup(tenantId);
    res.status(201).json({
      success: true,
      message: "AES-256 Encrypted database snapshot created and off-site cloud synced.",
      data: backup,
    });
  } catch (error: any) {
    res.status(500).json({ success: false, error: error.message });
  }
});

// One-Click Database Restore
router.post("/disaster-recovery/restore", async (req: Request, res: Response): Promise<void> => {
  try {
    const { backupId } = req.body;
    if (!backupId) {
      res.status(400).json({ success: false, error: "backupId is required for restoration." });
      return;
    }

    const result = await executeDatabaseRestore(backupId);
    res.status(200).json({ success: true, data: result });
  } catch (error: any) {
    res.status(400).json({ success: false, error: error.message });
  }
});

// Run Tenant Data Isolation Verification Test Suite
router.get("/tenant-isolation-audit", async (req: Request, res: Response): Promise<void> => {
  try {
    const tenantA = (req.query.tenantA as string) || "11111111-1111-1111-1111-111111111111";
    const tenantB = (req.query.tenantB as string) || "99999999-9999-9999-9999-999999999999";

    const report = await runTenantIsolationVerification(tenantA, tenantB);
    res.status(200).json({
      success: true,
      data: report,
    });
  } catch (error: any) {
    res.status(500).json({ success: false, error: error.message });
  }
});

// Generate Signed CSRF Token
router.get("/csrf-token", (req: Request, res: Response) => {
  const { token, cookieValue } = generateCsrfToken();

  res.cookie("sassty_csrf_token", cookieValue, {
    httpOnly: true,
    secure: process.env.NODE_ENV === "production",
    sameSite: "strict",
    path: "/",
  });

  res.status(200).json({
    success: true,
    csrfToken: token,
  });
});

// Fetch Rate Limiting Metrics & Monitored Buckets
router.get("/rate-limit-metrics", (req: Request, res: Response) => {
  const metrics = getRateLimitMetrics();
  res.status(200).json({
    success: true,
    data: metrics,
  });
});

// XSS & Injection Payload Test Endpoint
router.post("/xss-sanitize", async (req: Request, res: Response): Promise<void> => {
  try {
    const { rawInput } = req.body;
    if (!rawInput) {
      res.status(400).json({ success: false, error: "rawInput field is required." });
      return;
    }

    const sanitizedOutput = sanitizeXssValue(rawInput);
    const hasXssThreat = rawInput !== sanitizedOutput;

    res.status(200).json({
      success: true,
      data: {
        rawInput,
        sanitizedOutput,
        hasXssThreat,
        sanitizedAt: new Date().toISOString(),
      },
    });
  } catch (error: any) {
    res.status(500).json({ success: false, error: error.message });
  }
});

// Field-Level AES-256-GCM Encryption Endpoint
router.post("/encrypt-field", async (req: Request, res: Response): Promise<void> => {
  try {
    const { plaintext, fieldType } = req.body;
    if (!plaintext) {
      res.status(400).json({ success: false, error: "plaintext field is required." });
      return;
    }

    const envelope = encryptFieldValue(plaintext);
    const maskedPreview = fieldType
      ? maskPiiFieldValue(plaintext, fieldType)
      : maskPiiFieldValue(plaintext, "CARD");

    res.status(200).json({
      success: true,
      data: {
        envelope,
        maskedPreview,
        encryptedAt: new Date().toISOString(),
      },
    });
  } catch (error: any) {
    res.status(500).json({ success: false, error: error.message });
  }
});

// Field-Level AES-256-GCM Decryption Endpoint
router.post("/decrypt-field", async (req: Request, res: Response): Promise<void> => {
  try {
    const { envelopeString } = req.body;
    if (!envelopeString) {
      res.status(400).json({ success: false, error: "envelopeString field is required." });
      return;
    }

    const decrypted = decryptFieldValue(envelopeString);
    res.status(200).json({
      success: true,
      data: {
        plaintext: decrypted,
        decryptedAt: new Date().toISOString(),
      },
    });
  } catch (error: any) {
    res.status(400).json({ success: false, error: "Decryption failed or invalid auth tag/key." });
  }
});

// Query Immutable Audit Log Trail
router.get("/audit-trail", async (req: Request, res: Response): Promise<void> => {
  try {
    const tenantId = (req.query.tenantId as string) || "11111111-1111-1111-1111-111111111111";
    const severity = req.query.severity as string;
    const actor = req.query.actor as string;
    const limit = req.query.limit ? Number(req.query.limit) : 50;

    const report = await queryAuditTrail(tenantId, { severity, actor, limit });
    res.status(200).json({ success: true, data: report });
  } catch (error: any) {
    res.status(500).json({ success: false, error: error.message });
  }
});

export default router;
