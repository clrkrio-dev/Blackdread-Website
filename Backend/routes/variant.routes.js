import { Router } from "express";

import {
  createVariantController,
  updateVariantController,
} from "../controllers/variant.controller.js";

import asyncHandler from "../middleware/asyncHandler.js";
import { requireAdmin } from "../middleware/requireAdmin.js";

const router = Router();

router.post(
  "/products/:productId/variants",
  requireAdmin,
  asyncHandler(createVariantController)
);

router.patch(
  "/variants/:id",
  requireAdmin,
  asyncHandler(updateVariantController)
);

export default router;