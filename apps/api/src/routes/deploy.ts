import { Router, Request, Response } from "express";
import { executePlatformCutoverAndLaunch } from "../services/deploy/platformLaunchService";

const router = Router();

// Get Platform Launch Status
router.get("/launch-status", async (req: Request, res: Response): Promise<void> => {
  try {
    const report = await executePlatformCutoverAndLaunch();
    res.status(200).json({ success: true, data: report });
  } catch (error: any) {
    res.status(500).json({ success: false, error: error.message });
  }
});

// Trigger Official Launch Cutover
router.post("/trigger-launch", async (req: Request, res: Response): Promise<void> => {
  try {
    const report = await executePlatformCutoverAndLaunch();
    res.status(200).json({
      success: true,
      message: "🚀 CONGRATULATIONS! SASSTY CLOTHING IS OFFICIALLY LIVE IN PRODUCTION!",
      data: report,
    });
  } catch (error: any) {
    res.status(500).json({ success: false, error: error.message });
  }
});

export default router;
