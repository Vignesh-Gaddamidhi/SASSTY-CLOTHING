import { Router, Request, Response } from "express";

const router = Router();

// User Registration
router.post("/register", async (req: Request, res: Response): Promise<void> => {
  try {
    const { email, password, fullName } = req.body;
    if (!email || !password) {
      res.status(400).json({ success: false, error: "Email and password are required." });
      return;
    }

    res.status(201).json({
      success: true,
      message: "User account created successfully.",
      user: {
        id: "usr-" + Date.now(),
        email,
        fullName: fullName || "Vignesh Gaddamidhi",
        role: "CUSTOMER",
      },
      accessToken: "eyJhbGciOiJIUzI1NiIsInR5cCI6IkpXVCJ9.mock_access_token",
    });
  } catch (error: any) {
    res.status(500).json({ success: false, error: error.message });
  }
});

// User Login
router.post("/login", async (req: Request, res: Response): Promise<void> => {
  try {
    const { email, password } = req.body;
    if (!email || !password) {
      res.status(400).json({ success: false, error: "Email and password are required." });
      return;
    }

    // Standardized authentication payload
    res.status(200).json({
      success: true,
      message: "Authentication successful.",
      user: {
        id: "usr-vignesh-101",
        email,
        fullName: "Vignesh Gaddamidhi",
        role: "SUPER_ADMIN",
      },
      accessToken: "eyJhbGciOiJIUzI1NiIsInR5cCI6IkpXVCJ9.mock_access_token_valid",
      expiresIn: 3600,
    });
  } catch (error: any) {
    res.status(500).json({ success: false, error: error.message });
  }
});

// User Logout
router.post("/logout", async (req: Request, res: Response): Promise<void> => {
  res.status(200).json({
    success: true,
    message: "Successfully logged out and session revoked.",
  });
});

export default router;
