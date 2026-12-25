import { Router } from "express";

import {
  adjustInventoryController,
} from "../controllers/inventory.controller.js";

import asyncHandler from "../middleware/asyncHandler.js";
import { requireAdmin } from "../middleware/requireAdmin.js";

const router = Router();

router.patch(
  "/:variantId",
  requireAdmin,
  asyncHandler(adjustInventoryController)
);

export default router;