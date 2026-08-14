import { Router, Request, Response } from "express";
import {
  getCategories,
  createCategoryRecord,
  deleteCategoryRecord,
} from "../services/catalog/categoryBrandService";

const router = Router();

// GET all categories
router.get("/", (req: Request, res: Response) => {
  try {
    const categories = getCategories();
    res.setHeader("Content-Type", "application/json");
    res.status(200).json({ success: true, count: categories.length, data: categories });
  } catch (err: any) {
    res.status(500).json({ success: false, error: err.message || "Failed to load categories" });
  }
});

// POST create category
router.post("/", (req: Request, res: Response) => {
  try {
    const { name, parentId, description } = req.body || {};
    if (!name || typeof name !== "string" || !name.trim()) {
      res.status(400).json({ success: false, error: "Category name is required." });
      return;
    }
    const newCat = createCategoryRecord({
      name: name.trim(),
      parentId: parentId || null,
      description,
    });
    res.setHeader("Content-Type", "application/json");
    res.status(201).json({ success: true, message: "Category created successfully", data: newCat });
  } catch (err: any) {
    res.status(500).json({ success: false, error: err.message || "Failed to create category" });
  }
});

// DELETE category
router.delete("/:id", (req: Request, res: Response) => {
  try {
    const { id } = req.params;
    const updated = deleteCategoryRecord(id);
    res.setHeader("Content-Type", "application/json");
    res
      .status(200)
      .json({ success: true, message: "Category deleted successfully", data: updated });
  } catch (err: any) {
    res.status(500).json({ success: false, error: err.message || "Failed to delete category" });
  }
});

export default router;
