import { Router, Request, Response } from "express";
import {
  getCollections,
  createCollectionRecord,
  deleteCollectionRecord,
} from "../services/catalog/collectionsService";

const router = Router();

// GET all collections
router.get("/", (req: Request, res: Response) => {
  try {
    const collections = getCollections();
    res.setHeader("Content-Type", "application/json");
    res.status(200).json({ success: true, count: collections.length, data: collections });
  } catch (err: any) {
    res.status(500).json({ success: false, error: err.message || "Failed to load collections" });
  }
});

// GET single collection by slug or ID
router.get("/:slug", (req: Request, res: Response) => {
  try {
    const { slug } = req.params;
    const collections = getCollections();
    const match = collections.find((c) => c.slug === slug || c.id === slug);
    if (!match) {
      res.status(404).json({ success: false, error: "Collection capsule not found." });
      return;
    }
    res.setHeader("Content-Type", "application/json");
    res.status(200).json({ success: true, data: match });
  } catch (err: any) {
    res.status(500).json({ success: false, error: err.message });
  }
});

// POST create new collection
router.post("/", (req: Request, res: Response) => {
  try {
    const { title, slug, description, heroBanner, rules, isFeatured } = req.body || {};
    if (!title || typeof title !== "string" || !title.trim()) {
      res.status(400).json({ success: false, error: "Collection title is required." });
      return;
    }
    const newCollection = createCollectionRecord({
      title,
      slug,
      description,
      heroBanner,
      rules,
      isFeatured,
    });
    res.setHeader("Content-Type", "application/json");
    res
      .status(201)
      .json({ success: true, message: "Collection published successfully", data: newCollection });
  } catch (err: any) {
    res.status(500).json({ success: false, error: err.message || "Failed to create collection" });
  }
});

// DELETE collection
router.delete("/:id", (req: Request, res: Response) => {
  try {
    const { id } = req.params;
    const updated = deleteCollectionRecord(id);
    res.setHeader("Content-Type", "application/json");
    res
      .status(200)
      .json({ success: true, message: "Collection deleted successfully", data: updated });
  } catch (err: any) {
    res.status(500).json({ success: false, error: err.message || "Failed to delete collection" });
  }
});

export default router;
