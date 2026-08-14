import { Router, Request, Response } from "express";
import {
  convertAndFormatPrice,
  getForexEngineStatus,
  CurrencyCode,
} from "../services/currency/forexService";

const router = Router();

// Fetch Live Forex Engine Status & Exchange Rates
router.get("/status", async (req: Request, res: Response): Promise<void> => {
  try {
    const report = await getForexEngineStatus();
    res.status(200).json({ success: true, data: report });
  } catch (error: any) {
    res.status(500).json({ success: false, error: error.message });
  }
});

// Convert Price Endpoint
router.post("/convert", async (req: Request, res: Response): Promise<void> => {
  try {
    const { amountInr, targetCurrency, autoDetectGeo } = req.body;
    if (typeof amountInr !== "number" || amountInr < 0) {
      res
        .status(400)
        .json({ success: false, error: "Valid 'amountInr' numeric parameter required." });
      return;
    }

    // Geo-detection simulation if header is present or requested
    let currencyToUse: CurrencyCode = (targetCurrency as CurrencyCode) || "INR";
    let geoDetected = false;

    if (autoDetectGeo) {
      const geoCountry = req.headers["x-user-country"] as string;
      if (geoCountry === "US") {
        currencyToUse = "USD";
        geoDetected = true;
      } else if (geoCountry === "GB") {
        currencyToUse = "GBP";
        geoDetected = true;
      } else if (geoCountry === "AE") {
        currencyToUse = "AED";
        geoDetected = true;
      } else if (["DE", "FR", "IT", "ES"].includes(geoCountry)) {
        currencyToUse = "EUR";
        geoDetected = true;
      }
    }

    const result = await convertAndFormatPrice(amountInr, currencyToUse, geoDetected);
    res.status(200).json({ success: true, data: result });
  } catch (error: any) {
    res.status(500).json({ success: false, error: error.message });
  }
});

export default router;
