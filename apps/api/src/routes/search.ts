import { Router, Request, Response } from "express";
import { executeSearchIndexQuery } from "../services/search/searchIndexService";
import { computeFacetedFilterAggregations } from "../services/search/facetedFilterService";
import { getInstantSearchAutocomplete } from "../services/search/autocompleteService";
import { executeVisualSearchQuery } from "../services/search/visualSearchService";
import { runSearchDiscoveryAudit } from "../services/search/searchAuditService";

const router = Router();

// Full Search & Discovery Performance Audit
router.get("/audit", async (req: Request, res: Response): Promise<void> => {
  try {
    const tenantId = (req.query.tenantId as string) || "11111111-1111-1111-1111-111111111111";
    const report = await runSearchDiscoveryAudit(tenantId);
    res.status(200).json({ success: true, data: report });
  } catch (error: any) {
    res.status(500).json({ success: false, error: error.message });
  }
});

// Visual Search Image Query Endpoint
router.post("/visual-query", async (req: Request, res: Response): Promise<void> => {
  try {
    const tenantId = req.body.tenantId || "11111111-1111-1111-1111-111111111111";
    const { imageDataUri, imageUrl, limit } = req.body;

    const report = await executeVisualSearchQuery({
      tenantId,
      imageDataUri,
      imageUrl,
      limit: limit ? Number(limit) : 4,
    });

    res.status(200).json({ success: true, data: report });
  } catch (error: any) {
    res.status(500).json({ success: false, error: error.message });
  }
});

// Instant Autocomplete & Trending Suggestions Endpoint
router.get("/autocomplete", async (req: Request, res: Response): Promise<void> => {
  try {
    const tenantId = (req.query.tenantId as string) || "11111111-1111-1111-1111-111111111111";
    const q = (req.query.q as string) || "";

    const report = await getInstantSearchAutocomplete(tenantId, q);
    res.status(200).json({ success: true, data: report });
  } catch (error: any) {
    res.status(500).json({ success: false, error: error.message });
  }
});

// Dynamic Faceted Aggregation Pipeline Endpoint
router.post("/facets", async (req: Request, res: Response): Promise<void> => {
  try {
    const tenantId = req.body.tenantId || "11111111-1111-1111-1111-111111111111";
    const {
      categorySlug,
      minPrice,
      maxPrice,
      colors,
      sizes,
      fabrics,
      fitTypes,
      inStockOnly,
      minGsm,
      maxGsm,
    } = req.body;

    const report = await computeFacetedFilterAggregations({
      tenantId,
      categorySlug,
      minPrice: minPrice ? Number(minPrice) : undefined,
      maxPrice: maxPrice ? Number(maxPrice) : undefined,
      colors,
      sizes,
      fabrics,
      fitTypes,
      inStockOnly: Boolean(inStockOnly),
      minGsm: minGsm ? Number(minGsm) : undefined,
      maxGsm: maxGsm ? Number(maxGsm) : undefined,
    });

    res.status(200).json({ success: true, data: report });
  } catch (error: any) {
    res.status(500).json({ success: false, error: error.message });
  }
});

// Search Query Endpoint with Facets & Fuzzy Matching
router.post("/query", async (req: Request, res: Response): Promise<void> => {
  try {
    const tenantId = req.body.tenantId || "11111111-1111-1111-1111-111111111111";
    const {
      query,
      category,
      minPrice,
      maxPrice,
      sizes,
      colors,
      minGsm,
      maxGsm,
      sortBy,
      page,
      limit,
    } = req.body;

    const report = await executeSearchIndexQuery({
      tenantId,
      query: query || "",
      category,
      minPrice: minPrice ? Number(minPrice) : undefined,
      maxPrice: maxPrice ? Number(maxPrice) : undefined,
      sizes,
      colors,
      minGsm: minGsm ? Number(minGsm) : undefined,
      maxGsm: maxGsm ? Number(maxGsm) : undefined,
      sortBy,
      page: page ? Number(page) : 1,
      limit: limit ? Number(limit) : 10,
    });

    res.status(200).json({ success: true, data: report });
  } catch (error: any) {
    res.status(500).json({ success: false, error: error.message });
  }
});

export default router;
