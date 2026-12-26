import { Router } from "express";

import {
  getCustomersController,
  getOrdersController,
  getPaymentsController,
  getAnalyticsController,
  getSettingsController,
  updateSettingController,
} from "../controllers/admin.controller.js";

import asyncHandler from "../middleware/asyncHandler.js";
import { requireRole } from "../middleware/requireRole.js";

const router = Router();

// Owner data endpoints are OWNER-only and mirror the admin data shapes
// (same controllers/services) under the owner base.
router.use(requireRole("OWNER"));

router.get("/analytics", asyncHandler(getAnalyticsController));
router.get("/orders", asyncHandler(getOrdersController));
router.get("/payments", asyncHandler(getPaymentsController));
router.get("/customers", asyncHandler(getCustomersController));
router.get("/settings", asyncHandler(getSettingsController));
router.put("/settings/:key", asyncHandler(updateSettingController));

export default router;
