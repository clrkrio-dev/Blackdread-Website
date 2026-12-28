import express from "express";
import cors from "cors";
import helmet from "helmet";
import cookieParser from "cookie-parser";
import { rateLimit } from "express-rate-limit";

import authRouter from "./routes/auth.js";
import dashboardRouter from "./routes/dashboard.js";
import adminRoutes from "./routes/admin.routes.js";
import ownerRoutes from "./routes/owner.routes.js";
import orderRoutes from "./routes/orders.routes.js";
import productRoutes from "./routes/product.routes.js";
import variantRoutes from "./routes/variant.routes.js";
import inventoryRoutes from "./routes/inventory.routes.js";

import errorHandler from "./middleware/errorHandler.js";
import { getSettings } from "./services/settings.service.js";

const app = express();

app.use(helmet());

app.use(
  cors({
    origin: process.env.CLIENT_URL || "http://localhost:5173",
    credentials: true,
  })
);

app.use(express.json({ limit: "1mb" }));
app.use(cookieParser());

app.get("/api/settings/store", async (req, res, next) => {
  try {
    const all = await getSettings();
    const byKey = Object.fromEntries(all.map((s) => [s.key, s.value]));
    res.json({
      success: true,
      data: {
        currency: byKey.currency || "PHP",
        free_shipping_threshold: Number(byKey.free_shipping_threshold || 3500),
        shipping_fee: Number(byKey.shipping_fee || 150),
      },
    });
  } catch (err) {
    next(err);
  }
});

app.get("/api/health", (req, res) => {
  res.status(200).json({
    success: true,
    message: "BLACKDREAD API is running.",
    environment: process.env.NODE_ENV,
  });
});

app.use(
  "/api/auth",
  rateLimit({ windowMs: 15 * 60 * 1000, limit: 100, standardHeaders: true, legacyHeaders: false }),
  authRouter
);

app.use("/api/dashboard", dashboardRouter);

app.use("/api/admin", adminRoutes);

app.use("/api/owner", ownerRoutes);

app.use("/api/orders", orderRoutes);

app.use("/api/products", productRoutes);
app.use("/api", variantRoutes);
app.use("/api/inventory", inventoryRoutes);

app.use((req, res) => {
  res.status(404).json({
    success: false,
    message: "API endpoint not found.",
  });
});

app.use(errorHandler);

export default app;
