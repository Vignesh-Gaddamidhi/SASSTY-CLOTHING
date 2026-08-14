import { Router, Request, Response } from "express";
import { getSuperAdminGlobalMetrics } from "../services/superadmin/tenantManagementService";
import {
  getTenantProvisioningReport,
  provisionNewTenantEnvironment,
} from "../services/superadmin/tenantProvisioningService";
import {
  getFeatureFlagsReport,
  updateFeatureFlagState,
} from "../services/superadmin/featureFlagService";
import { runSaaSPlatformAudit } from "../services/superadmin/saasAuditService";
import { runSecurityPenetrationAudit } from "../services/security/securityAuditService";

const router = Router();

// Run Penetration & Security Audit
router.get("/security-pen-audit", async (req: Request, res: Response): Promise<void> => {
  try {
    const report = await runSecurityPenetrationAudit();
    res.status(200).json({ success: true, data: report });
  } catch (error: any) {
    res.status(500).json({ success: false, error: error.message });
  }
});

// Run Full SaaS Platform Audit & Validation Passes
router.get("/audit", async (req: Request, res: Response): Promise<void> => {
  try {
    const report = await runSaaSPlatformAudit();
    res.status(200).json({ success: true, data: report });
  } catch (error: any) {
    res.status(500).json({ success: false, error: error.message });
  }
});

// Fetch Feature Flags Report
router.get("/feature-flags", async (req: Request, res: Response): Promise<void> => {
  try {
    const report = await getFeatureFlagsReport();
    res.status(200).json({ success: true, data: report });
  } catch (error: any) {
    res.status(500).json({ success: false, error: error.message });
  }
});

// Update Feature Flag Global/Tier Entitlements
router.patch("/feature-flags/update", async (req: Request, res: Response): Promise<void> => {
  try {
    const { flagKey, globalEnabled, tierEntitlements } = req.body;
    if (!flagKey) {
      res.status(400).json({ success: false, error: "Missing required 'flagKey' parameter." });
      return;
    }

    const updated = await updateFeatureFlagState(flagKey, {
      globalEnabled,
      tierEntitlements,
    });

    res.status(200).json({
      success: true,
      message: `Feature flag '${flagKey}' updated successfully.`,
      data: updated,
    });
  } catch (error: any) {
    res.status(500).json({ success: false, error: error.message });
  }
});

// Provision New Multi-Tenant Environment
router.post("/provision", async (req: Request, res: Response): Promise<void> => {
  try {
    const { tenantName, subdomain, customDomain, planTier, adminEmail } = req.body;
    if (!tenantName || !subdomain || !planTier || !adminEmail) {
      res.status(400).json({ success: false, error: "Missing required provisioning parameters." });
      return;
    }

    const tenant = await provisionNewTenantEnvironment({
      tenantName,
      subdomain,
      customDomain,
      planTier,
      adminEmail,
    });

    res.status(201).json({
      success: true,
      message: `Tenant environment '${tenantName}' successfully provisioned with DB schema '${tenant.databaseSchema}'.`,
      data: tenant,
    });
  } catch (error: any) {
    res.status(500).json({ success: false, error: error.message });
  }
});

// Fetch Tenant Provisioning & Subscription Report
router.get("/provisioning-report", async (req: Request, res: Response): Promise<void> => {
  try {
    const report = await getTenantProvisioningReport();
    res.status(200).json({ success: true, data: report });
  } catch (error: any) {
    res.status(500).json({ success: false, error: error.message });
  }
});

// Fetch Global Super Admin SaaS Platform Telemetry
router.get("/metrics", async (req: Request, res: Response): Promise<void> => {
  try {
    const report = await getSuperAdminGlobalMetrics();
    res.status(200).json({ success: true, data: report });
  } catch (error: any) {
    res.status(500).json({ success: false, error: error.message });
  }
});

export default router;
