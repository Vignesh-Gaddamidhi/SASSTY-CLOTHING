import { Router, Request, Response } from "express";
import { z } from "zod";
import { PrismaClient, PointTransactionType } from "@sassty/database";

const router = Router();
const prisma = new PrismaClient();

const EarnPointsSchema = z.object({
  customerProfileId: z.string().uuid(),
  points: z.number().int().positive(),
  description: z.string().min(3),
});

/**
 * @openapi
 * /api/loyalty/earn:
 *   post:
 *     summary: Credit reward points to customer profile
 *     tags: [Loyalty Points Engine]
 *     responses:
 *       200:
 *         description: Points credited
 */
router.post("/earn", async (req: Request, res: Response): Promise<void> => {
  try {
    const parseResult = EarnPointsSchema.safeParse(req.body);

    if (!parseResult.success) {
      res
        .status(400)
        .json({ success: false, error: "Invalid payload", details: parseResult.error.format() });
      return;
    }

    const { customerProfileId, points, description } = parseResult.data;

    const result = await prisma.$transaction(async (tx) => {
      const reward = await tx.rewardPoints.upsert({
        where: { customerProfileId },
        update: {
          pointsBalance: { increment: points },
          lifetimeEarned: { increment: points },
        },
        create: {
          customerProfileId,
          pointsBalance: points,
          lifetimeEarned: points,
        },
      });

      const transaction = await tx.pointTransaction.create({
        data: {
          rewardPointsId: reward.id,
          points,
          type: PointTransactionType.EARNED_PURCHASE,
          description,
        },
      });

      return { reward, transaction };
    });

    res.status(200).json({
      success: true,
      message: `Credited ${points} loyalty points.`,
      data: result,
    });
  } catch (error: any) {
    res.status(400).json({ success: false, error: error.message });
  }
});

export default router;
