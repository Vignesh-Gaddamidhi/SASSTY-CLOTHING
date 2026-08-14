import { Router, Request, Response } from "express";

export const bulkExportRouter = Router();

// GET /api/bulk-export/csv - Stream downloadable CSV catalog export
bulkExportRouter.get("/csv", async (req: Request, res: Response) => {
  try {
    const { status, brand, format = "csv" } = req.query;

    const mockCatalogData = [
      {
        id: "p1",
        title: "Double-Breasted Cashmere Overcoat",
        sku: "SST-DBCO-2026",
        brand: "ATELIER SASSTY",
        category: "Outerwear",
        basePrice: 28500,
        fabricDetails: "100% Cashmere Wool",
        status: "PUBLISHED",
      },
      {
        id: "p2",
        title: "Heavyweight 320 GSM Drop-Shoulder Tee",
        sku: "SST-TEE-320-2026",
        brand: "SASSTY STREET",
        category: "Tees",
        basePrice: 4200,
        fabricDetails: "100% Heavy Cotton",
        status: "PUBLISHED",
      },
      {
        id: "p3",
        title: "Structured Silk Tuxedo Blazer",
        sku: "SST-TUX-SILK-2026",
        brand: "SASSTY COUTURE",
        category: "Suits",
        basePrice: 22400,
        fabricDetails: "Mulberry Silk",
        status: "DRAFT",
      },
    ];

    // Filter by status if provided
    let filtered = mockCatalogData;
    if (status && status !== "ALL") {
      filtered = filtered.filter((p) => p.status === status);
    }

    // Convert JSON records to CSV string
    const headers = "id,title,sku,brand,category,basePrice,fabricDetails,status";
    const csvRows = filtered.map(
      (p) =>
        `"${p.id}","${p.title}","${p.sku}","${p.brand}","${p.category}",${p.basePrice},"${p.fabricDetails}","${p.status}"`
    );
    const csvContent = [headers, ...csvRows].join("\n");

    res.setHeader("Content-Type", "text/csv");
    res.setHeader(
      "Content-Disposition",
      `attachment; filename=sassty_catalog_export_${Date.now()}.csv`
    );
    return res.status(200).send(csvContent);
  } catch (error: any) {
    return res
      .status(500)
      .json({ success: false, error: error.message || "Failed to generate bulk export" });
  }
});
