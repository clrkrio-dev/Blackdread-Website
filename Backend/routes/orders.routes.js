import { Router } from "express";

import {
  createOrderController,
  getMyOrdersController,
  createPaymentController,
} from "../controllers/order.controller.js";

import asyncHandler from "../middleware/asyncHandler.js";
import { requireAuth } from "../middleware/auth.js";

const router = Router();

router.post("/", requireAuth, asyncHandler(createOrderController));
router.get("/mine", requireAuth, asyncHandler(getMyOrdersController));
router.post("/:id/payment", requireAuth, asyncHandler(createPaymentController));

export default router;
