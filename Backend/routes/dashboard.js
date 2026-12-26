import { Router } from "express";
import { requireAuth } from "../middleware/auth.js";
import { requireRole } from "../middleware/requireRole.js";

const router = Router();

function dashboardPayload(role) {
  const common = { success: true, role };
  if (role === "OWNER") {
    return {
      ...common,
      dashboard: "owner",
      title: "Owner Dashboard",
      capabilities: ["Manage business overview", "View analytics and revenue", "Review all orders and payments", "Oversee customers and settings"],
    };
  }
  if (role === "ADMIN") {
    return {
      ...common,
      dashboard: "admin",
      title: "Admin Dashboard",
      capabilities: ["Manage products and inventory", "Review orders", "Support customers"],
    };
  }
  return {
    ...common,
    dashboard: "customer",
    title: "Customer Dashboard",
    capabilities: ["Browse and shop the drop", "Manage your account", "Track your orders"],
  };
}

// Returns the dashboard payload for the signed-in user's role.
router.get("/", requireAuth, (req, res) => {
  res.json(dashboardPayload(req.user.role));
});

router.get("/customer", requireRole("CUSTOMER"), (req, res) => {
  res.json(dashboardPayload("CUSTOMER"));
});

router.get("/admin", requireRole("ADMIN"), (req, res) => {
  res.json(dashboardPayload("ADMIN"));
});

router.get("/owner", requireRole("OWNER"), (req, res) => {
  res.json(dashboardPayload("OWNER"));
});

export default router;
