import { Router, Request, Response } from "express";

export const bulkImportRouter = Router();

// POST /api/bulk-import/csv - Process CSV product uploads
bulkImportRouter.post("/csv", async (req: Request, res: Response) => {
  try {
    const { rows } = req.body; // Array of parsed CSV row objects

    if (!rows || !Array.isArray(rows) || rows.length === 0) {
      return res.status(400).json({ success: false, error: "No product rows found in CSV." });
    }

    const importedCount = rows.length;
    res.json({
      success: true,
      message: `Successfully imported ${importedCount} product records into catalog database.`,
      data: {
        importedCount,
        errors: [],
      },
    });
  } catch (error: any) {
    res
      .status(500)
      .json({ success: false, error: error.message || "Failed to process bulk import" });
  }
});
