import {
  getCustomers,
  getOrders,
  getPayments,
  getAnalytics,
} from "../services/admin.service.js";
import { getSystemStatus, updateSetting } from "../services/settings.service.js";
import { settingUpdateSchema } from "../validation/writeSchemas.js";

function paging(req) {
  return {
    page: Math.max(1, parseInt(req.query.page, 10) || 1),
    limit: Math.min(100, Math.max(1, parseInt(req.query.limit, 10) || 100)),
  };
}

export async function getCustomersController(req, res) {
  const result = await getCustomers({
    ...paging(req),
    search: req.query.search || undefined,
    role: req.query.role || "CUSTOMER",
  });
  res.json({ success: true, ...result });
}

export async function getOrdersController(req, res) {
  const result = await getOrders({ ...paging(req), status: req.query.status || undefined });
  res.json({ success: true, ...result });
}

export async function getPaymentsController(req, res) {
  const result = await getPayments({ ...paging(req), status: req.query.status || undefined });
  res.json({ success: true, ...result });
}

export async function getAnalyticsController(req, res) {
  const data = await getAnalytics();
  res.json({ success: true, data });
}

export async function getSettingsController(req, res) {
  const data = await getSystemStatus();
  res.json({ success: true, data });
}

export async function updateSettingController(req, res) {
  const { value } = settingUpdateSchema.parse(req.body ?? {});
  const setting = await updateSetting(req.params.key, value);
  res.json({ success: true, data: setting });
}
