import dotenv from "dotenv";
dotenv.config();

import express, { Request, Response } from "express";
import cors from "cors";
import healthRouter from "./routes/health";

const app = express();
const PORT = process.env.PORT || 4001;

// Global Middleware
app.use(cors({
  origin: ["http://localhost:3000", "http://localhost:3001"],
  credentials: true
}));
app.use(express.json());
app.use(express.urlencoded({ extended: true }));

// Domain Routes
app.use("/api/health", healthRouter);

// Root Fallback
app.get("/", (req: Request, res: Response) => {
  res.status(200).json({
    message: "SASSTY Luxury Menswear API Engine Running",
    docs: "/api/health"
  });
});

// 404 Handler
app.use((req: Request, res: Response) => {
  res.status(404).json({
    success: false,
    error: `Route '${req.method} ${req.originalUrl}' not found.`
  });
});

app.listen(PORT, () => {
  console.log(`[SASSTY Express API] Running on http://localhost:${PORT}`);
});