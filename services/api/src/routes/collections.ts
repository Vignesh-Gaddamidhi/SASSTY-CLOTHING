import { Router, Request, Response } from "express";
import { prisma } from "@sassty/database";

export const collectionRouter = Router();

// GET /api/collections - Fetch all collections
collectionRouter.get("/", async (req: Request, res: Response) => {
  try {
    const collections = await prisma.collection.findMany({
      include: {
        products: {
          include: {
            product: true,
          },
        },
      },
      orderBy: { createdAt: "desc" },
    });
    res.json({ success: true, data: collections });
  } catch (error) {
    res.status(500).json({ success: false, error: "Failed to fetch collections" });
  }
});

// POST /api/collections - Create a collection
collectionRouter.post("/", async (req: Request, res: Response) => {
  try {
    const {
      name,
      slug,
      description,
      heroImage,
      isPublished = true,
      tenantId = "default-tenant",
    } = req.body;
    const collection = await prisma.collection.create({
      data: {
        name,
        slug,
        description,
        heroImage,
        isPublished,
        tenantId,
      },
    });
    res.status(201).json({ success: true, data: collection });
  } catch (error: any) {
    res.status(400).json({ success: false, error: error.message || "Failed to create collection" });
  }
});

// DELETE /api/collections/:id - Delete a collection
collectionRouter.delete("/:id", async (req: Request, res: Response) => {
  try {
    const { id } = req.params;
    await prisma.collection.delete({ where: { id } });
    res.json({ success: true, message: "Collection deleted successfully" });
  } catch (error) {
    res.status(400).json({ success: false, error: "Failed to delete collection" });
  }
});
