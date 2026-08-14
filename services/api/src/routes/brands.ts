import { Router, Request, Response } from "express";
import { prisma } from "@sassty/database";

export const brandRouter = Router();

// GET /api/brands - Fetch all brands
brandRouter.get("/", async (req: Request, res: Response) => {
  try {
    const brands = await prisma.brand.findMany({
      include: {
        _count: { select: { products: true } },
      },
      orderBy: { name: "asc" },
    });
    res.json({ success: true, data: brands });
  } catch (error) {
    res.status(500).json({ success: false, error: "Failed to fetch brands" });
  }
});

// POST /api/brands - Create a brand
brandRouter.post("/", async (req: Request, res: Response) => {
  try {
    const {
      name,
      slug,
      logoUrl,
      description,
      isFeatured = false,
      tenantId = "default-tenant",
    } = req.body;
    const brand = await prisma.brand.create({
      data: {
        name,
        slug,
        logoUrl,
        description,
        isFeatured,
        tenantId,
      },
    });
    res.status(201).json({ success: true, data: brand });
  } catch (error: any) {
    res.status(400).json({ success: false, error: error.message || "Failed to create brand" });
  }
});

// DELETE /api/brands/:id - Delete a brand
brandRouter.delete("/:id", async (req: Request, res: Response) => {
  try {
    const { id } = req.params;
    await prisma.brand.delete({ where: { id } });
    res.json({ success: true, message: "Brand deleted successfully" });
  } catch (error) {
    res.status(400).json({ success: false, error: "Failed to delete brand" });
  }
});
