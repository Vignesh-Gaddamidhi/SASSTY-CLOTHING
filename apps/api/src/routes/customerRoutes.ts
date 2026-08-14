import { Router, Request, Response } from "express";
import {
  loadCustomerProfiles,
  createOrUpdateCustomerProfile,
} from "../services/crm/customerCrmService";
import { queryCustomerDirectory } from "../services/crm/customerDirectoryService";

const router = Router();

// GET customer directory with rich filters (spend, order count, account age, sorting)
router.get("/directory", (req: Request, res: Response) => {
  try {
    const { search, minSpend, maxSpend, minOrders, maxOrders, accountAgeDays, sortBy, sortOrder } =
      req.query;

    const result = queryCustomerDirectory({
      search: search ? String(search) : undefined,
      minSpend: minSpend ? Number(minSpend) : undefined,
      maxSpend: maxSpend ? Number(maxSpend) : undefined,
      minOrders: minOrders ? Number(minOrders) : undefined,
      maxOrders: maxOrders ? Number(maxOrders) : undefined,
      accountAgeDays: accountAgeDays ? Number(accountAgeDays) : undefined,
      sortBy: sortBy as any,
      sortOrder: sortOrder as any,
    });

    res.setHeader("Content-Type", "application/json");
    res.status(200).json({ success: true, count: result.totalCount, data: result.profiles });
  } catch (err: any) {
    res.status(500).json({ success: false, error: err.message });
  }
});

// GET all customer profiles
router.get("/all", (req: Request, res: Response) => {
  try {
    const profiles = loadCustomerProfiles();
    res.setHeader("Content-Type", "application/json");
    res.status(200).json({ success: true, count: profiles.length, data: profiles });
  } catch (err: any) {
    res.status(500).json({ success: false, error: err.message });
  }
});

// GET single customer profile by email or ID
router.get("/profile/:query", (req: Request, res: Response) => {
  try {
    const { query } = req.params;
    const profiles = loadCustomerProfiles();
    const clean = query.toLowerCase().trim();
    const match = profiles.find(
      (p) => p.id.toLowerCase() === clean || p.email.toLowerCase() === clean
    );

    if (!match) {
      res.status(404).json({ success: false, error: "Customer profile not found." });
      return;
    }

    res.setHeader("Content-Type", "application/json");
    res.status(200).json({ success: true, data: match });
  } catch (err: any) {
    res.status(500).json({ success: false, error: err.message });
  }
});

// POST create or update customer profile
router.post("/profile", (req: Request, res: Response) => {
  try {
    const profile = createOrUpdateCustomerProfile(req.body);
    res.setHeader("Content-Type", "application/json");
    res.status(200).json({
      success: true,
      message: `Profile updated for ${profile.fullName} (${profile.tier})`,
      data: profile,
    });
  } catch (err: any) {
    res.status(400).json({ success: false, error: err.message });
  }
});

export default router;
