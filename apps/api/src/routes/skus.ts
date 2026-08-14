import { Router, Request, Response } from "express";
import {
  loadSkus,
  generateStructuredSku,
  generateEan13Barcode,
  validateEan13Barcode,
} from "../services/catalog/skuBarcodeService";

const router = Router();

// GET all registered SKUs & Barcodes
router.get("/", (req: Request, res: Response) => {
  try {
    const skus = loadSkus();
    res.setHeader("Content-Type", "application/json");
    res.status(200).json({ success: true, count: skus.length, data: skus });
  } catch (err: any) {
    res.status(500).json({ success: false, error: err.message });
  }
});

// POST generate new SKU & EAN-13 Barcode
router.post("/generate", (req: Request, res: Response) => {
  try {
    const { brandCode, categoryCode, colorCode, sizeCode, title } = req.body || {};
    if (!brandCode || !categoryCode || !colorCode || !sizeCode || !title) {
      res.status(400).json({
        success: false,
        error: "Required fields: brandCode, categoryCode, colorCode, sizeCode, title.",
      });
      return;
    }
    const newRecord = generateStructuredSku(req.body);
    res.setHeader("Content-Type", "application/json");
    res
      .status(201)
      .json({ success: true, message: "SKU and EAN-13 Barcode generated", data: newRecord });
  } catch (err: any) {
    res.status(500).json({ success: false, error: err.message });
  }
});

// GET generate single standalone EAN-13 Barcode number
router.get("/barcode/generate-ean13", (req: Request, res: Response) => {
  try {
    const barcode = generateEan13Barcode("890");
    res.setHeader("Content-Type", "application/json");
    res.status(200).json({ success: true, barcodeType: "EAN-13", barcodeNumber: barcode });
  } catch (err: any) {
    res.status(500).json({ success: false, error: err.message });
  }
});

// POST validate EAN-13 Barcode check digit
router.post("/barcode/validate", (req: Request, res: Response) => {
  try {
    const { barcode } = req.body || {};
    const isValid = validateEan13Barcode(String(barcode));
    res.setHeader("Content-Type", "application/json");
    res.status(200).json({ success: true, barcode, valid: isValid });
  } catch (err: any) {
    res.status(500).json({ success: false, error: err.message });
  }
});

export default router;
