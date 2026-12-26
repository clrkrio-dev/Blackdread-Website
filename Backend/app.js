import express from "express";
import cors from "cors";
import helmet from "helmet";
import cookieParser from "cookie-parser";
import { rateLimit } from "express-rate-limit";

import authRouter from "./routes/auth.js";
import dashboardRouter from "./routes/dashboard.js";
import adminRoutes from "./routes/admin.routes.js";
import productRoutes from "./routes/product.routes.js";
import variantRoutes from "./routes/variant.routes.js";
import inventoryRoutes from "./routes/inventory.routes.js";

import errorHandler from "./middleware/errorHandler.js";

const app = express();

// Security middleware
app.use(helmet());

// Allow frontend requests (with cookies for the per-user session)
app.use(
  cors({
    origin: process.env.CLIENT_URL || "http://localhost:5173",
    credentials: true,
  })
);

app.use(express.json({ limit: "1mb" }));
app.use(cookieParser());

// Health check
app.get("/api/health", (req, res) => {
  res.status(200).json({
    success: true,
    message: "BLACKDREAD API is running.",
    environment: process.env.NODE_ENV,
  });
});

// Auth (stricter rate limit on sign-in endpoints)
app.use(
  "/api/auth",
  rateLimit({ windowMs: 15 * 60 * 1000, limit: 100, standardHeaders: true, legacyHeaders: false }),
  authRouter
);

// Role-based dashboards (RBAC)
app.use("/api/dashboard", dashboardRouter);

// Admin data (customers / orders / payments / analytics) — ADMIN only
app.use("/api/admin", adminRoutes);

// API routes
app.use("/api/products", productRoutes);
app.use("/api", variantRoutes);
app.use("/api/inventory", inventoryRoutes);

// 404 handler
app.use((req, res) => {
  res.status(404).json({
    success: false,
    message: "API endpoint not found.",
  });
});

// Must be registered last
app.use(errorHandler);

export default app;
