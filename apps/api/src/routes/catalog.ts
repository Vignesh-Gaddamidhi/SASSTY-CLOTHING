import { Router, Request, Response } from "express";
import {
  loadProducts,
  createSingleProduct,
  bulkImportProducts,
  deleteAllProducts,
  deleteProductsByIds,
} from "../services/catalog/bulkCatalogService";

const router = Router();

// GET all products
router.get("/all", (req: Request, res: Response) => {
  try {
    const products = loadProducts();
    res.setHeader("Content-Type", "application/json");
    res.status(200).json({ success: true, count: products.length, data: products });
  } catch (err: any) {
    res.status(500).json({ success: false, error: err.message });
  }
});

// GET single product by ID
router.get("/:id", (req: Request, res: Response) => {
  try {
    const { id } = req.params;
    const products = loadProducts();
    const match = products.find((p) => p.id === id || p.sku === id || p.slug === id);
    if (!match) {
      res.status(404).json({ success: false, error: "Product not found" });
      return;
    }
    res.setHeader("Content-Type", "application/json");
    res.status(200).json({ success: true, data: match });
  } catch (err: any) {
    res.status(500).json({ success: false, error: err.message });
  }
});

// POST create single product
router.post("/create", (req: Request, res: Response) => {
  try {
    const product = createSingleProduct(req.body);
    res.setHeader("Content-Type", "application/json");
    res
      .status(201)
      .json({ success: true, message: "Product master created successfully", data: product });
  } catch (err: any) {
    res.status(500).json({ success: false, error: err.message });
  }
});

// POST bulk import products
router.post("/import", (req: Request, res: Response) => {
  try {
    const productsArray = Array.isArray(req.body) ? req.body : [req.body];
    const imported = bulkImportProducts(productsArray);
    res.setHeader("Content-Type", "application/json");
    res.status(200).json({ success: true, message: "Bulk import completed", data: imported });
  } catch (err: any) {
    res.status(500).json({ success: false, error: err.message });
  }
});

// DELETE all products
router.delete("/all", (req: Request, res: Response) => {
  try {
    deleteAllProducts();
    res.setHeader("Content-Type", "application/json");
    res.status(200).json({ success: true, message: "Catalog wiped successfully" });
  } catch (err: any) {
    res.status(500).json({ success: false, error: err.message });
  }
});

export default router;
