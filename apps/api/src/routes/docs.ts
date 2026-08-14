import { Router, Request, Response } from "express";
import { getUserManualsReport } from "../services/docs/userManualService";

const router = Router();

// Fetch Employee User Manuals & Operational Guides
router.get("/user-manuals", async (req: Request, res: Response): Promise<void> => {
  try {
    const report = await getUserManualsReport();
    res.status(200).json({ success: true, data: report });
  } catch (error: any) {
    res.status(500).json({ success: false, error: error.message });
  }
});

export default router;
