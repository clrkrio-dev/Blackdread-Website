import { Router } from "express";

import {
  createProductController,
  getProductsController,
  getProductByIdController,
  updateProductController,
  archiveProductController,
} from "../controllers/product.controller.js";

import asyncHandler from "../middleware/asyncHandler.js";
import { requireAdmin } from "../middleware/requireAdmin.js";

const router = Router();

// Public routes
router.get("/", asyncHandler(getProductsController));
router.get("/:id", asyncHandler(getProductByIdController));

// Administrator routes
router.post(
  "/",
  requireAdmin,
  asyncHandler(createProductController)
);

router.patch(
  "/:id",
  requireAdmin,
  asyncHandler(updateProductController)
);

router.delete(
  "/:id",
  requireAdmin,
  asyncHandler(archiveProductController)
);

export default router;