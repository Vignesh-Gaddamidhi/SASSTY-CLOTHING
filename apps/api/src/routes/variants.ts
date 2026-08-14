import { Router, Request, Response } from "express";
import {
  loadVariants,
  generateVariantMatrix,
  bulkUpdateVariants,
} from "../services/catalog/variantMatrixService";

const router = Router();

// GET all variants
router.get("/all", (req: Request, res: Response) => {
  try {
    const variants = loadVariants();
    res.setHeader("Content-Type", "application/json");
    res.status(200).json({ success: true, count: variants.length, data: variants });
  } catch (err: any) {
    res.status(500).json({ success: false, error: err.message });
  }
});

// GET variants for specific master SKU
router.get("/master/:sku", (req: Request, res: Response) => {
  try {
    const { sku } = req.params;
    const variants = loadVariants();
    const matches = variants.filter((v) => v.masterSku === sku);
    res.setHeader("Content-Type", "application/json");
    res.status(200).json({ success: true, count: matches.length, data: matches });
  } catch (err: any) {
    res.status(500).json({ success: false, error: err.message });
  }
});

// POST generate variant matrix
router.post("/generate", (req: Request, res: Response) => {
  try {
    const result = generateVariantMatrix(req.body);
    res.setHeader("Content-Type", "application/json");
    res
      .status(201)
      .json({ success: true, message: "Variant matrix generated successfully", data: result });
  } catch (err: any) {
    res.status(500).json({ success: false, error: err.message });
  }
});

// PUT bulk update variant overrides
router.put("/bulk-update", (req: Request, res: Response) => {
  try {
    const updated = bulkUpdateVariants(req.body.variants || req.body);
    res.setHeader("Content-Type", "application/json");
    res
      .status(200)
      .json({ success: true, message: "Variant matrix overrides saved", data: updated });
  } catch (err: any) {
    res.status(500).json({ success: false, error: err.message });
  }
});

export default router;
