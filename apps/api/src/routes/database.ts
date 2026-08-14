import { Router, Request, Response } from "express";
import { executeDatabaseSeedAndMigration } from "../services/db/databaseSeedService";

const router = Router();

// Execute DB Migration & Seed Status
router.get("/status", async (req: Request, res: Response): Promise<void> => {
  try {
    const report = await executeDatabaseSeedAndMigration();
    res.status(200).json({ success: true, data: report });
  } catch (error: any) {
    res.status(500).json({ success: false, error: error.message });
  }
});

// Trigger Fresh Seeding Run
router.post("/run-seed", async (req: Request, res: Response): Promise<void> => {
  try {
    const report = await executeDatabaseSeedAndMigration();
    res.status(200).json({
      success: true,
      message: "Database schema migrations applied & system seed data initialized successfully.",
      data: report,
    });
  } catch (error: any) {
    res.status(500).json({ success: false, error: error.message });
  }
});

export default router;
