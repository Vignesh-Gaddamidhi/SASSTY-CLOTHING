import express, { Request, Response } from "express";
import cors from "cors";
import pinoHttp from "pino-http";
import swaggerUi from "swagger-ui-express";
import { swaggerSpec } from "./config/swagger";
import { logger } from "./config/logger";
import { v1Router } from "./routes/v1";
import { categoryRouter } from "./routes/categories";
import { brandRouter } from "./routes/brands";
import { collectionRouter } from "./routes/collections";
import { crossSellRouter } from "./routes/cross-sell";
import { warehouseStockRouter } from "./routes/warehouse-stock";
import { bulkImportRouter } from "./routes/bulk-import";
import { bulkExportRouter } from "./routes/bulk-export";
import { warehouseRouter } from "./routes/warehouses";
import { supplierRouter } from "./routes/suppliers";
import { grnRouter } from "./routes/grn";
import { stockTransferRouter } from "./routes/stock-transfers";
import { stockAlertRouter } from "./routes/stock-alerts";
import { batchManagementRouter } from "./routes/batch-management";

const app = express();
const PORT = process.env.PORT || 4000;

app.use(cors());
app.use(express.json({ limit: "50mb" }));
app.use(pinoHttp({ logger }));

// API Documentation
app.use("/docs", swaggerUi.serve, swaggerUi.setup(swaggerSpec));

// API Routes
app.use("/api/v1", v1Router);
app.use("/api/categories", categoryRouter);
app.use("/api/brands", brandRouter);
app.use("/api/collections", collectionRouter);
app.use("/api/cross-sell", crossSellRouter);
app.use("/api/warehouse-stock", warehouseStockRouter);
app.use("/api/bulk-import", bulkImportRouter);
app.use("/api/bulk-export", bulkExportRouter);
app.use("/api/warehouses", warehouseRouter);
app.use("/api/suppliers", supplierRouter);
app.use("/api/grn", grnRouter);
app.use("/api/stock-transfers", stockTransferRouter);
app.use("/api/stock-alerts", stockAlertRouter);
app.use("/api/batch-management", batchManagementRouter);

app.get("/health", (req: Request, res: Response) => {
  res.json({ status: "healthy", timestamp: new Date().toISOString() });
});

app.listen(PORT, () => {
  logger.info(`🚀 SASSTY Catalog API Server running on http://localhost:${PORT}`);
});
