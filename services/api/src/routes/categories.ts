import { Router, Request, Response } from "express";
import { prisma } from "@sassty/database";

export const categoryRouter = Router();

// GET /api/categories - Fetch all categories
categoryRouter.get("/", async (req: Request, res: Response) => {
  try {
    const categories = await prisma.category.findMany({
      include: {
        children: true,
        _count: { select: { products: true } },
      },
      orderBy: { name: "asc" },
    });
    res.json({ success: true, data: categories });
  } catch (error) {
    res.status(500).json({ success: false, error: "Failed to fetch categories" });
  }
});

// POST /api/categories - Create a category
categoryRouter.post("/", async (req: Request, res: Response) => {
  try {
    const { name, slug, description, parentId, tenantId = "default-tenant" } = req.body;
    const category = await prisma.category.create({
      data: {
        name,
        slug,
        description,
        parentId: parentId || null,
        tenantId,
      },
    });
    res.status(201).json({ success: true, data: category });
  } catch (error: any) {
    res.status(400).json({ success: false, error: error.message || "Failed to create category" });
  }
});

// DELETE /api/categories/:id - Delete a category
categoryRouter.delete("/:id", async (req: Request, res: Response) => {
  try {
    const { id } = req.params;
    await prisma.category.delete({ where: { id } });
    res.json({ success: true, message: "Category deleted successfully" });
  } catch (error) {
    res.status(400).json({ success: false, error: "Failed to delete category" });
  }
});
