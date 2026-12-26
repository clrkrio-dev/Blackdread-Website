import { Router } from "express";

import {
  getCustomersController,
  getOrdersController,
  getPaymentsController,
  getAnalyticsController,
} from "../controllers/admin.controller.js";

import asyncHandler from "../middleware/asyncHandler.js";
import { requireAdmin } from "../middleware/requireAdmin.js";

const router = Router();

// All admin data endpoints are ADMIN-only (see requireAdmin).
router.use(requireAdmin);

router.get("/customers", asyncHandler(getCustomersController));
router.get("/orders", asyncHandler(getOrdersController));
router.get("/payments", asyncHandler(getPaymentsController));
router.get("/analytics", asyncHandler(getAnalyticsController));

export default router;
