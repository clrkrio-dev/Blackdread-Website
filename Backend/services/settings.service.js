import prisma from "../config/database.js";

// Editable store settings (key/value rows). Only whitelisted keys are writable.
export const SETTING_DEFAULTS = {
  store_name: "BLACKDREAD",
  support_email: "support@blackdread.dev",
  announcement: "Drop 01 now live",
  currency: "PHP",
  free_shipping_threshold: "3500",
  shipping_fee: "150",
};

export const SETTING_KEYS = Object.keys(SETTING_DEFAULTS);

export async function getSettings() {
  const rows = await prisma.storeSetting.findMany();
  const byKey = Object.fromEntries(rows.map((r) => [r.key, r.value]));
  return SETTING_KEYS.map((key) => ({
    key,
    value: byKey[key] ?? SETTING_DEFAULTS[key],
    isDefault: !(key in byKey),
  }));
}

export async function getSettingValue(key, fallback) {
  const row = await prisma.storeSetting.findUnique({ where: { key } });
  return row?.value ?? fallback ?? SETTING_DEFAULTS[key] ?? "";
}

export async function updateSetting(key, value) {
  if (!SETTING_KEYS.includes(key)) {
    const error = new Error(`Unknown setting key: ${key}`);
    error.statusCode = 400;
    throw error;
  }
  return prisma.storeSetting.upsert({
    where: { key },
    update: { value },
    create: { key, value },
  });
}

// Combined payload for the Settings pages (admin + owner): settings plus
// live status counts so both roles see the same system picture.
export async function getSystemStatus() {
  const [settings, products, variants, orders, payments, usersByRole] = await Promise.all([
    getSettings(),
    prisma.product.count(),
    prisma.productVariant.count(),
    prisma.order.count(),
    prisma.payment.count(),
    prisma.user.groupBy({ by: ["role"], _count: { _all: true } }),
  ]);

  return {
    settings,
    environment: process.env.NODE_ENV || "development",
    counts: { products, variants, orders, payments },
    usersByRole: usersByRole.map((g) => ({ role: g.role, count: g._count._all })),
  };
}
