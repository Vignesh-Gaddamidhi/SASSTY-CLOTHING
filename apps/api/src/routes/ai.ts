import { Router, Request, Response } from "express";
import { executeAIPrompt, getAITokenCostLedger } from "../services/aiProviderService";
import {
  generateProductCopyAndSeo,
  applyCopyAndSeoToProduct,
} from "../services/aiCopyGeneratorService";
import {
  extractVisionTagsFromProduct,
  saveExtractedTagsToProduct,
} from "../services/aiVisionTaggingService";
import { getAIStylingRecommendation } from "../services/aiStylistService";
import { resolveCustomerSupportQuery } from "../services/aiCustomerSupportService";
import {
  processReviewSentimentAnalysis,
  getTenantReviewSentimentAggregates,
} from "../services/aiReviewSentimentService";
import { getAIPromptConfig, saveAIPromptConfig } from "../services/aiPromptConfigService";
import {
  executeSemanticVectorSearch,
  generateCatalogVectorEmbeddings,
} from "../services/aiVectorSearchService";
import { getCompleteTheLookBundle } from "../services/aiCompleteTheLookService";
import { predictSmartGarmentSize } from "../services/aiSizeRecommendationService";
import { getPersonalizedRecommendationFeed } from "../services/aiPersonalizedFeedService";
import { calculateCatalogDemandForecasts } from "../services/aiDemandForecastService";
import { optimizeFlashSaleDiscount } from "../services/aiDynamicPricingService";
import {
  generateCacheKey,
  getCachedAIResponse,
  setCachedAIResponse,
  logAIPerformanceBenchmark,
  getAIPerformanceAuditReport,
} from "../services/aiPerformanceService";

const router = Router();

// AI Performance & Latency Audit Dashboard API
router.get("/performance-audit", async (req: Request, res: Response): Promise<void> => {
  try {
    const report = getAIPerformanceAuditReport();
    res.status(200).json({ success: true, data: report });
  } catch (error: any) {
    res.status(500).json({ success: false, error: error.message });
  }
});

// AI Dynamic Pricing & Discount Optimizer
router.post("/dynamic-pricing", async (req: Request, res: Response): Promise<void> => {
  try {
    const tenantId = req.body.tenantId || "11111111-1111-1111-1111-111111111111";
    const { basePrice, cogsCost, inventoryQty, targetClearanceDays, priceElasticity, productId } =
      req.body;

    if (!basePrice || !cogsCost) {
      res.status(400).json({ success: false, error: "basePrice and cogsCost are required." });
      return;
    }

    const cacheKey = generateCacheKey(
      tenantId,
      "DYNAMIC_PRICING",
      `${basePrice}:${cogsCost}:${inventoryQty}`
    );
    const cached = getCachedAIResponse(cacheKey);

    if (cached) {
      logAIPerformanceBenchmark({
        feature: "DYNAMIC_PRICING",
        cacheHit: true,
        providerLatencyMs: 0,
        totalResponseMs: 2,
        usedFallback: false,
      });
      res.status(200).json({ success: true, data: cached, fromCache: true });
      return;
    }

    const advice = await optimizeFlashSaleDiscount({
      tenantId,
      productId,
      basePrice: Number(basePrice),
      cogsCost: Number(cogsCost),
      inventoryQty: Number(inventoryQty || 100),
      targetClearanceDays: Number(targetClearanceDays || 14),
      priceElasticity: priceElasticity ? Number(priceElasticity) : undefined,
    });

    setCachedAIResponse(cacheKey, advice, 600);

    logAIPerformanceBenchmark({
      feature: "DYNAMIC_PRICING",
      cacheHit: false,
      providerLatencyMs: advice.latencyMs,
      totalResponseMs: advice.latencyMs + 5,
      usedFallback: false,
    });

    res.status(200).json({ success: true, data: advice, fromCache: false });
  } catch (error: any) {
    res.status(500).json({ success: false, error: error.message });
  }
});

// AI Predictive Demand & Stockout Forecasting Engine
router.get("/demand-forecast", async (req: Request, res: Response): Promise<void> => {
  try {
    const tenantId = (req.query.tenantId as string) || "11111111-1111-1111-1111-111111111111";
    const report = await calculateCatalogDemandForecasts(tenantId);
    res.status(200).json({ success: true, data: report });
  } catch (error: any) {
    res.status(500).json({ success: false, error: error.message });
  }
});

// AI Personalized "Recommended For You" Feed
router.get("/recommended-feed", async (req: Request, res: Response): Promise<void> => {
  try {
    const tenantId = (req.query.tenantId as string) || "11111111-1111-1111-1111-111111111111";
    const userId = req.query.userId as string;
    const limit = req.query.limit ? Number(req.query.limit) : 4;

    const feed = await getPersonalizedRecommendationFeed(tenantId, userId, limit);
    res.status(200).json({ success: true, data: feed });
  } catch (error: any) {
    res.status(500).json({ success: false, error: error.message });
  }
});

// AI Smart Size Recommendation Engine
router.post("/size-recommendation", async (req: Request, res: Response): Promise<void> => {
  try {
    const tenantId = req.body.tenantId || "11111111-1111-1111-1111-111111111111";
    const { heightCm, weightKg, fitPreference, bodyType, productId } = req.body;

    if (!heightCm || !weightKg) {
      res.status(400).json({ success: false, error: "heightCm and weightKg are required." });
      return;
    }

    const recommendation = await predictSmartGarmentSize({
      tenantId,
      productId,
      heightCm: Number(heightCm),
      weightKg: Number(weightKg),
      fitPreference: fitPreference || "REGULAR_FIT",
      bodyType,
    });

    res.status(200).json({ success: true, data: recommendation });
  } catch (error: any) {
    res.status(500).json({ success: false, error: error.message });
  }
});

// "Complete the Look" Complementary Outfit Recommendation Engine
router.post("/complete-the-look", async (req: Request, res: Response): Promise<void> => {
  try {
    const tenantId = req.body.tenantId || "11111111-1111-1111-1111-111111111111";
    const { productId } = req.body;

    if (!productId) {
      res.status(400).json({ success: false, error: "productId is required." });
      return;
    }

    const bundle = await getCompleteTheLookBundle(tenantId, productId);
    res.status(200).json({ success: true, data: bundle });
  } catch (error: any) {
    res.status(500).json({ success: false, error: error.message });
  }
});

// Execute Semantic AI Vector Search
router.post("/vector-search", async (req: Request, res: Response): Promise<void> => {
  try {
    const tenantId = req.body.tenantId || "11111111-1111-1111-1111-111111111111";
    const { query } = req.body;

    if (!query) {
      res.status(400).json({ success: false, error: "query search term is required." });
      return;
    }

    const report = await executeSemanticVectorSearch(tenantId, query);
    res.status(200).json({ success: true, data: report });
  } catch (error: any) {
    res.status(500).json({ success: false, error: error.message });
  }
});

// Build / Re-index Catalog Vector Embeddings
router.post("/vector-index/build", async (req: Request, res: Response): Promise<void> => {
  try {
    const tenantId = req.body.tenantId || "11111111-1111-1111-1111-111111111111";
    const result = await generateCatalogVectorEmbeddings(tenantId);
    res.status(200).json({ success: true, data: result });
  } catch (error: any) {
    res.status(500).json({ success: false, error: error.message });
  }
});

// Fetch AI Prompt & Guardrails Config for a Feature
router.get("/prompt-config", async (req: Request, res: Response): Promise<void> => {
  try {
    const tenantId = (req.query.tenantId as string) || "11111111-1111-1111-1111-111111111111";
    const feature = (req.query.feature as string) || "CUSTOMER_SUPPORT_BOT";

    const config = await getAIPromptConfig(tenantId, feature);
    res.status(200).json({ success: true, data: config });
  } catch (error: any) {
    res.status(500).json({ success: false, error: error.message });
  }
});

// Save AI Prompt & Guardrails Config
router.post("/prompt-config/save", async (req: Request, res: Response): Promise<void> => {
  try {
    const tenantId = req.body.tenantId || "11111111-1111-1111-1111-111111111111";
    const {
      feature,
      systemPrompt,
      brandVoiceRules,
      prohibitedKeywords,
      enablePiiRedaction,
      temperature,
      maxTokens,
    } = req.body;

    if (!feature || !systemPrompt) {
      res.status(400).json({ success: false, error: "feature and systemPrompt are required." });
      return;
    }

    const updated = await saveAIPromptConfig({
      tenantId,
      feature,
      systemPrompt,
      brandVoiceRules: brandVoiceRules || [],
      prohibitedKeywords: prohibitedKeywords || [],
      enablePiiRedaction: enablePiiRedaction !== undefined ? enablePiiRedaction : true,
      temperature,
      maxTokens,
    });

    res.status(200).json({ success: true, data: updated });
  } catch (error: any) {
    res.status(500).json({ success: false, error: error.message });
  }
});

// Process & Submit Customer Product Review for Sentiment Analysis
router.post("/reviews/analyze", async (req: Request, res: Response): Promise<void> => {
  try {
    const tenantId = req.body.tenantId || "11111111-1111-1111-1111-111111111111";
    const { productId, rating, reviewText, userId } = req.body;

    if (!productId || !rating || !reviewText) {
      res
        .status(400)
        .json({ success: false, error: "productId, rating, and reviewText are required." });
      return;
    }

    const analysis = await processReviewSentimentAnalysis({
      tenantId,
      productId,
      userId,
      rating: Number(rating),
      reviewText,
    });

    res.status(200).json({ success: true, data: analysis });
  } catch (error: any) {
    res.status(500).json({ success: false, error: error.message });
  }
});

// Fetch Sentiment Analytics Aggregates
router.get("/reviews/sentiment-summary", async (req: Request, res: Response): Promise<void> => {
  try {
    const tenantId = (req.query.tenantId as string) || "11111111-1111-1111-1111-111111111111";
    const aggregates = await getTenantReviewSentimentAggregates(tenantId);
    res.status(200).json({ success: true, data: aggregates });
  } catch (error: any) {
    res.status(500).json({ success: false, error: error.message });
  }
});

// AI Customer Support Care Representative
router.post("/customer-support", async (req: Request, res: Response): Promise<void> => {
  try {
    const tenantId = req.body.tenantId || "11111111-1111-1111-1111-111111111111";
    const { userQuery, orderNumber, userId } = req.body;

    if (!userQuery) {
      res.status(400).json({ success: false, error: "userQuery is required." });
      return;
    }

    const result = await resolveCustomerSupportQuery({
      tenantId,
      userId,
      orderNumber,
      userQuery,
    });

    res.status(200).json({ success: true, data: result });
  } catch (error: any) {
    res.status(500).json({ success: false, error: error.message });
  }
});

// Storefront AI Conversational Stylist Assistant
router.post("/stylist", async (req: Request, res: Response): Promise<void> => {
  try {
    const tenantId = req.body.tenantId || "11111111-1111-1111-1111-111111111111";
    const { userPrompt } = req.body;

    if (!userPrompt) {
      res.status(400).json({ success: false, error: "userPrompt is required." });
      return;
    }

    const recommendation = await getAIStylingRecommendation(tenantId, userPrompt);
    res.status(200).json({ success: true, data: recommendation });
  } catch (error: any) {
    res.status(500).json({ success: false, error: error.message });
  }
});

// Vision AI Auto-Tagging Extraction
router.post("/vision-tagger", async (req: Request, res: Response): Promise<void> => {
  try {
    const tenantId = req.body.tenantId || "11111111-1111-1111-1111-111111111111";
    const { productId } = req.body;

    if (!productId) {
      res.status(400).json({ success: false, error: "productId is required." });
      return;
    }

    const tags = await extractVisionTagsFromProduct(tenantId, productId);
    res.status(200).json({ success: true, data: tags });
  } catch (error: any) {
    res.status(500).json({ success: false, error: error.message });
  }
});

// Save Extracted AI Tags to Database Product
router.post("/save-tags", async (req: Request, res: Response): Promise<void> => {
  try {
    const tenantId = req.body.tenantId || "11111111-1111-1111-1111-111111111111";
    const { productId, tags } = req.body;

    if (!productId || !tags) {
      res.status(400).json({ success: false, error: "productId and tags payload required." });
      return;
    }

    const updated = await saveExtractedTagsToProduct(tenantId, productId, tags);
    res.status(200).json({ success: true, data: updated });
  } catch (error: any) {
    res.status(500).json({ success: false, error: error.message });
  }
});

// AI Product Copy & SEO Generator
router.post("/copy-generator", async (req: Request, res: Response): Promise<void> => {
  try {
    const tenantId = req.body.tenantId || "11111111-1111-1111-1111-111111111111";
    const { title, category, fabricDetails, fitType, gsmWeight, toneOfVoice, productId } = req.body;

    if (!title) {
      res.status(400).json({ success: false, error: "Title is required for copy generation." });
      return;
    }

    const generatedCopy = await generateProductCopyAndSeo({
      tenantId,
      productId,
      title,
      category,
      fabricDetails,
      fitType,
      gsmWeight,
      toneOfVoice,
    });

    res.status(200).json({ success: true, data: generatedCopy });
  } catch (error: any) {
    res.status(500).json({ success: false, error: error.message });
  }
});

// Apply Copy to Product Database Record
router.post("/apply-copy", async (req: Request, res: Response): Promise<void> => {
  try {
    const tenantId = req.body.tenantId || "11111111-1111-1111-1111-111111111111";
    const { productId, copy } = req.body;

    if (!productId || !copy) {
      res.status(400).json({ success: false, error: "productId and copy object are required." });
      return;
    }

    const updatedProduct = await applyCopyAndSeoToProduct(tenantId, productId, copy);
    res.status(200).json({ success: true, data: updatedProduct });
  } catch (error: any) {
    res.status(500).json({ success: false, error: error.message });
  }
});

// Execute AI Prompt with Multi-Provider Fallback
router.post("/execute", async (req: Request, res: Response): Promise<void> => {
  try {
    const tenantId = req.body.tenantId || "11111111-1111-1111-1111-111111111111";
    const { userPrompt, systemPrompt, feature, preferredProvider } = req.body;

    if (!userPrompt) {
      res.status(400).json({ success: false, error: "userPrompt is required." });
      return;
    }

    const result = await executeAIPrompt({
      tenantId,
      feature: feature || "GENERAL_PROMPT",
      systemPrompt,
      userPrompt,
      preferredProvider,
    });

    res.status(200).json({ success: true, data: result });
  } catch (error: any) {
    res.status(500).json({ success: false, error: error.message });
  }
});

// Fetch AI Token Cost Ledger & Provider Usage
router.get("/cost-ledger", async (req: Request, res: Response): Promise<void> => {
  try {
    const tenantId = (req.query.tenantId as string) || "11111111-1111-1111-1111-111111111111";
    const ledger = await getAITokenCostLedger(tenantId);
    res.status(200).json({ success: true, data: ledger });
  } catch (error: any) {
    res.status(500).json({ success: false, error: error.message });
  }
});

export default router;
