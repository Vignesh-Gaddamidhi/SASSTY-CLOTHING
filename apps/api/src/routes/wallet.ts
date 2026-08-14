import { Router, Request, Response } from "express";
import { z } from "zod";
import { WalletTransactionType } from "@sassty/database";
import {
  getStoreWalletBalance,
  creditStoreWallet,
  debitStoreWallet,
  getStoreWalletHistory,
} from "../services/walletEngine";

const router = Router();

const CreditSchema = z.object({
  customerProfileId: z.string().min(1),
  amount: z.number().positive(),
  type: z.nativeEnum(WalletTransactionType),
  description: z.string().optional(),
  referenceId: z.string().optional(),
});

const DebitSchema = z.object({
  customerProfileId: z.string().min(1),
  amount: z.number().positive(),
  description: z.string().optional(),
  referenceId: z.string().optional(),
});

// GET Wallet Balance
router.get("/balance/:customerProfileId", async (req: Request, res: Response): Promise<void> => {
  try {
    const { customerProfileId } = req.params;
    const balance = await getStoreWalletBalance(customerProfileId);
    res.status(200).json({ success: true, data: balance });
  } catch (error: any) {
    res.status(500).json({ success: false, error: error.message });
  }
});

// POST Credit Wallet
router.post("/credit", async (req: Request, res: Response): Promise<void> => {
  try {
    const parseResult = CreditSchema.safeParse(req.body);
    if (!parseResult.success) {
      res.status(400).json({ success: false, error: parseResult.error.format() });
      return;
    }

    const { customerProfileId, amount, type, description, referenceId } = parseResult.data;
    const result = await creditStoreWallet(
      customerProfileId,
      amount,
      type,
      description || "Wallet Credit",
      referenceId
    );

    res.status(200).json({ success: true, data: result });
  } catch (error: any) {
    res.status(500).json({ success: false, error: error.message });
  }
});

// POST Debit Wallet
router.post("/debit", async (req: Request, res: Response): Promise<void> => {
  try {
    const parseResult = DebitSchema.safeParse(req.body);
    if (!parseResult.success) {
      res.status(400).json({ success: false, error: parseResult.error.format() });
      return;
    }

    const { customerProfileId, amount, description, referenceId } = parseResult.data;
    const result = await debitStoreWallet(
      customerProfileId,
      amount,
      description || "Wallet Debit",
      referenceId
    );

    res.status(200).json({ success: true, data: result });
  } catch (error: any) {
    res.status(500).json({ success: false, error: error.message });
  }
});

// GET Wallet History
router.get("/history/:customerProfileId", async (req: Request, res: Response): Promise<void> => {
  try {
    const { customerProfileId } = req.params;
    const history = await getStoreWalletHistory(customerProfileId);
    res.status(200).json({ success: true, data: history });
  } catch (error: any) {
    res.status(500).json({ success: false, error: error.message });
  }
});

export default router;
