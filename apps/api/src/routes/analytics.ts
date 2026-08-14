import { Router, Request, Response } from "express";
import {
  computeDailyAnalyticsAggregate,
  getDailyAnalyticsHistory,
} from "../services/analyticsAggregationService";
import { getExecutiveDashboardData } from "../services/executiveDashboardService";
import {
  getRevenueVelocityAnalytics,
  TimeframeGranularity,
} from "../services/revenueVelocityService";
import { getProductProfitabilityMatrix } from "../services/profitabilityMatrixService";
import { getCohortLtvAnalytics } from "../services/cohortLtvService";
import { getConversionFunnelAnalytics } from "../services/conversionFunnelService";
import { getGeospatialHeatmapData } from "../services/geospatialService";
import { getInventoryHealthAnalytics } from "../services/inventoryHealthService";
import { getMarketingAttributionAnalytics } from "../services/marketingAttributionService";
import { getWorkforcePerformanceAnalytics } from "../services/workforcePerformanceService";
import { getCogsProfitAnalytics } from "../services/cogsProfitEngineService";
import { getDemandForecastingAnalytics } from "../services/demandForecastingService";
import {
  generateExecutiveReport,
  dispatchExecutiveReportEmail,
} from "../services/executiveReportingService";
import { runBIAuditCheck } from "../services/biAuditService";

const router = Router();

// Run Business Intelligence Suite Reconciliation Audit
router.post("/bi-audit/run", async (req: Request, res: Response): Promise<void> => {
  try {
    const tenantId = req.body.tenantId || "11111111-1111-1111-1111-111111111111";
    const report = await runBIAuditCheck(tenantId);
    res.status(200).json({ success: true, data: report });
  } catch (error: any) {
    res.status(500).json({ success: false, error: error.message });
  }
});

// Generate Executive Report Brief & CSV
router.get("/reports/generate", async (req: Request, res: Response): Promise<void> => {
  try {
    const tenantId = (req.query.tenantId as string) || "11111111-1111-1111-1111-111111111111";
    const report = await generateExecutiveReport(tenantId);
    res.status(200).json({ success: true, data: report });
  } catch (error: any) {
    res.status(500).json({ success: false, error: error.message });
  }
});

// Dispatch Report via Email
router.post("/reports/dispatch", async (req: Request, res: Response): Promise<void> => {
  try {
    const tenantId = req.body.tenantId || "11111111-1111-1111-1111-111111111111";
    const recipients = req.body.recipients || ["vignesh@sassty.com"];

    const result = await dispatchExecutiveReportEmail(tenantId, recipients);
    res.status(200).json({ success: true, data: result });
  } catch (error: any) {
    res.status(500).json({ success: false, error: error.message });
  }
});

// Predictive Demand Forecasting
router.get("/demand-forecast", async (req: Request, res: Response): Promise<void> => {
  try {
    const tenantId = (req.query.tenantId as string) || "11111111-1111-1111-1111-111111111111";
    const report = await getDemandForecastingAnalytics(tenantId);
    res.status(200).json({ success: true, data: report });
  } catch (error: any) {
    res.status(500).json({ success: false, error: error.message });
  }
});

// COGS & Real-Time Net Operating Profit Engine
router.get("/cogs-profit", async (req: Request, res: Response): Promise<void> => {
  try {
    const tenantId = (req.query.tenantId as string) || "11111111-1111-1111-1111-111111111111";
    const report = await getCogsProfitAnalytics(tenantId);
    res.status(200).json({ success: true, data: report });
  } catch (error: any) {
    res.status(500).json({ success: false, error: error.message });
  }
});

// Staff & Warehouse Performance Metrics
router.get("/workforce-performance", async (req: Request, res: Response): Promise<void> => {
  try {
    const tenantId = (req.query.tenantId as string) || "11111111-1111-1111-1111-111111111111";
    const report = await getWorkforcePerformanceAnalytics(tenantId);
    res.status(200).json({ success: true, data: report });
  } catch (error: any) {
    res.status(500).json({ success: false, error: error.message });
  }
});

// Multi-Touch Marketing Attribution Analytics
router.get("/attribution", async (req: Request, res: Response): Promise<void> => {
  try {
    const tenantId = (req.query.tenantId as string) || "11111111-1111-1111-1111-111111111111";
    const report = await getMarketingAttributionAnalytics(tenantId);
    res.status(200).json({ success: true, data: report });
  } catch (error: any) {
    res.status(500).json({ success: false, error: error.message });
  }
});

// Inventory Health Analytics
router.get("/inventory-health", async (req: Request, res: Response): Promise<void> => {
  try {
    const tenantId = (req.query.tenantId as string) || "11111111-1111-1111-1111-111111111111";
    const report = await getInventoryHealthAnalytics(tenantId);
    res.status(200).json({ success: true, data: report });
  } catch (error: any) {
    res.status(500).json({ success: false, error: error.message });
  }
});

// Geospatial Sales Heatmap
router.get("/heatmap", async (req: Request, res: Response): Promise<void> => {
  try {
    const tenantId = (req.query.tenantId as string) || "11111111-1111-1111-1111-111111111111";
    const report = await getGeospatialHeatmapData(tenantId);
    res.status(200).json({ success: true, data: report });
  } catch (error: any) {
    res.status(500).json({ success: false, error: error.message });
  }
});

// Conversion Funnel Analytics
router.get("/conversion-funnel", async (req: Request, res: Response): Promise<void> => {
  try {
    const tenantId = (req.query.tenantId as string) || "11111111-1111-1111-1111-111111111111";
    const report = await getConversionFunnelAnalytics(tenantId);
    res.status(200).json({ success: true, data: report });
  } catch (error: any) {
    res.status(500).json({ success: false, error: error.message });
  }
});

// Customer LTV & Cohort Retention Analytics
router.get("/cohort-ltv", async (req: Request, res: Response): Promise<void> => {
  try {
    const tenantId = (req.query.tenantId as string) || "11111111-1111-1111-1111-111111111111";
    const report = await getCohortLtvAnalytics(tenantId);
    res.status(200).json({ success: true, data: report });
  } catch (error: any) {
    res.status(500).json({ success: false, error: error.message });
  }
});

// Product & Category Profitability Matrix
router.get("/profitability-matrix", async (req: Request, res: Response): Promise<void> => {
  try {
    const tenantId = (req.query.tenantId as string) || "11111111-1111-1111-1111-111111111111";
    const report = await getProductProfitabilityMatrix(tenantId);
    res.status(200).json({ success: true, data: report });
  } catch (error: any) {
    res.status(500).json({ success: false, error: error.message });
  }
});

// Revenue Velocity & Baseline Comparison
router.get("/velocity", async (req: Request, res: Response): Promise<void> => {
  try {
    const tenantId = (req.query.tenantId as string) || "11111111-1111-1111-1111-111111111111";
    const timeframe = (req.query.timeframe as TimeframeGranularity) || "monthly";

    const report = await getRevenueVelocityAnalytics(tenantId, timeframe);
    res.status(200).json({ success: true, data: report });
  } catch (error: any) {
    res.status(500).json({ success: false, error: error.message });
  }
});

// Executive Command Center Dashboard KPIs
router.get("/command-center", async (req: Request, res: Response): Promise<void> => {
  try {
    const tenantId = (req.query.tenantId as string) || "11111111-1111-1111-1111-111111111111";
    const overview = await getExecutiveDashboardData(tenantId);
    res.status(200).json({ success: true, data: overview });
  } catch (error: any) {
    res.status(500).json({ success: false, error: error.message });
  }
});

// Trigger Real-time Analytics Materialization
router.post("/aggregate/compute", async (req: Request, res: Response): Promise<void> => {
  try {
    const tenantId = req.body.tenantId || "11111111-1111-1111-1111-111111111111";
    const targetDate = req.body.targetDate ? new Date(req.body.targetDate) : undefined;

    const aggregate = await computeDailyAnalyticsAggregate({ tenantId, targetDate });
    res.status(200).json({ success: true, data: aggregate });
  } catch (error: any) {
    res.status(500).json({ success: false, error: error.message });
  }
});

// Fetch Time-Series Daily History
router.get("/daily-history", async (req: Request, res: Response): Promise<void> => {
  try {
    const tenantId = (req.query.tenantId as string) || "11111111-1111-1111-1111-111111111111";
    const days = parseInt(req.query.days as string) || 30;

    const history = await getDailyAnalyticsHistory(tenantId, days);
    res.status(200).json({ success: true, data: history });
  } catch (error: any) {
    res.status(500).json({ success: false, error: error.message });
  }
});

export default router;
