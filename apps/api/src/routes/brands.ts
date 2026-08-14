import { Router, Request, Response } from "express";
import {
  getBrands,
  createBrandRecord,
  deleteBrandRecord,
} from "../services/catalog/categoryBrandService";

const router = Router();

// GET all brands
router.get("/", (req: Request, res: Response) => {
  const brands = getBrands();
  res.status(200).json({ success: true, count: brands.length, data: brands });
});

// POST create brand
router.post("/", (req: Request, res: Response) => {
  const { name, logo, status } = req.body;
  if (!name) {
    res.status(400).json({ success: false, error: "Brand name is required." });
    return;
  }
  const newBrand = createBrandRecord({ name, logo, status });
  res
    .status(201)
    .json({ success: true, message: "Brand profile created successfully", data: newBrand });
});

// DELETE brand
router.delete("/:id", (req: Request, res: Response) => {
  const { id } = req.params;
  const updated = deleteBrandRecord(id);
  res.status(200).json({ success: true, message: "Brand deleted successfully", data: updated });
});

export default router;
