import { Router, Request, Response } from "express";

const router = Router();

// SBI Bank Wire / UPI Direct Payment Endpoint
router.post("/manual-bank/submit", async (req: Request, res: Response) => {
  try {
    const { orderId, amount, bankRefNumber, customerEmail, customerPhone } = req.body;

    const sbiAccountDetails = {
      bankName: "State Bank of India (SBI)",
      accountName: "SASSTY CLOTHING PRIVATE LIMITED",
      accountNumber: "40982311452",
      ifscCode: "SBIN0001234",
      branch: "Jubilee Hills, Hyderabad",
      upiId: "sasstyclothing@sbi",
    };

    const transactionRef = `SBI-TXN-${Date.now()}-${Math.floor(1000 + Math.random() * 9000)}`;

    // Simulated Order Notification Trigger to Store Owner & Customer
    console.log(
      `[ORDER NOTIFICATION SENT]: Order ${orderId} placed via SBI Bank Transfer. Ref: ${bankRefNumber}`
    );

    return res.status(200).json({
      success: true,
      message: "SBI Payment wire details submitted. Order placed successfully!",
      data: {
        transactionRef,
        bankRefNumber,
        amount,
        status: "PENDING_VERIFICATION",
        sbiDetails: sbiAccountDetails,
        notificationsTriggered: {
          storeOwner: "owner@sassty.com",
          customerPhone: customerPhone || "Verified",
        },
      },
    });
  } catch (error: any) {
    return res.status(500).json({ success: false, error: error.message });
  }
});

export default router;
