import { Router, Request, Response } from "express";
import { z } from "zod";
import { PrismaClient, CustomerTier } from "@sassty/database";
import { evaluateAndUpgradeCustomerTier, TIER_BENEFITS_MAP } from "../services/vipTierEngine";

const router = Router();
const prisma = new PrismaClient() as any;

const ManualTierOverrideSchema = z.object({
  customerProfileId: z.string().uuid(),
  tier: z.nativeEnum(CustomerTier),
  reason: z.string().min(3),
});

router.get("/config", (req: Request, res: Response) => {
  res.status(200).json({
    success: true,
    tiers: TIER_BENEFITS_MAP,
  });
});

router.post("/evaluate/:customerProfileId", async (req: Request, res: Response): Promise<void> => {
  try {
    const { customerProfileId } = req.params;
    const result = await evaluateAndUpgradeCustomerTier(customerProfileId);

    res.status(200).json({
      success: true,
      message: result.isUpgraded
        ? `Customer profile upgraded from ${result.previousTier} to ${result.currentTier}!`
        : `Customer profile tier evaluated. Status remains ${result.currentTier}.`,
      data: result,
    });
  } catch (error: any) {
    res.status(400).json({ success: false, error: error.message });
  }
});

router.post("/override", async (req: Request, res: Response): Promise<void> => {
  try {
    const parseResult = ManualTierOverrideSchema.safeParse(req.body);

    if (!parseResult.success) {
      res
        .status(400)
        .json({ success: false, error: "Invalid payload", details: parseResult.error.format() });
      return;
    }

    const { customerProfileId, tier, reason } = parseResult.data;

    const updatedProfile = await prisma.customerProfile.update({
      where: { id: customerProfileId },
      data: { tier },
    });

    res.status(200).json({
      success: true,
      message: `Manually updated customer tier to ${tier}. Reason: ${reason}`,
      profile: updatedProfile,
    });
  } catch (error: any) {
    res.status(400).json({ success: false, error: error.message });
  }
});

export default router;
