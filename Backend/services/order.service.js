import { randomUUID } from "node:crypto";
import prisma from "../config/database.js";
import { Prisma } from "../src/generated/prisma/client.ts";
import { getSettingValue } from "./settings.service.js";

const num = (v) => (v === null || v === undefined ? 0 : Number(v));

const COUPONS = {
  BLACKDREAD: 10,
};

function badRequest(message) {
  const error = new Error(message);
  error.statusCode = 400;
  return error;
}

function conflict(message) {
  const error = new Error(message);
  error.statusCode = 409;
  return error;
}

function makeOrderNumber() {
  return `BD-${randomUUID().slice(0, 8).toUpperCase()}`;
}

export async function createOrder(userId, data) {
  const qtyByVariant = new Map();
  for (const item of data.items) {
    qtyByVariant.set(item.variantId, (qtyByVariant.get(item.variantId) || 0) + item.quantity);
  }
  const lines = Array.from(qtyByVariant.entries()).map(([variantId, quantity]) => ({ variantId, quantity }));

  const threshold = num(await getSettingValue("free_shipping_threshold", "3500"));
  const fee = num(await getSettingValue("shipping_fee", "150"));
  const currency = (await getSettingValue("currency", "PHP")) || "PHP";

  return prisma.$transaction(async (tx) => {
    const variants = await tx.productVariant.findMany({
      where: { id: { in: lines.map((l) => l.variantId) } },
      include: { product: true },
    });
    const byId = new Map(variants.map((v) => [v.id, v]));

    let subtotal = new Prisma.Decimal(0);
    const orderItems = [];

    for (const line of lines) {
      const variant = byId.get(line.variantId);
      if (!variant) throw badRequest("One or more items are not available.");
      if (!variant.product.isActive) throw badRequest(`"${variant.product.name}" is not available.`);
      if (variant.stock < line.quantity) {
        throw conflict(`Insufficient stock for ${variant.sku}.`);
      }

      const unitPrice = new Prisma.Decimal(variant.product.price);
      const lineTotal = unitPrice.mul(line.quantity);
      subtotal = subtotal.add(lineTotal);

      orderItems.push({
        variantId: variant.id,
        productName: variant.product.name,
        sku: variant.sku,
        size: variant.size,
        color: variant.color,
        unitPrice,
        quantity: line.quantity,
        lineTotal,
      });
    }

    const shippingFee = subtotal.gte(threshold)
      ? new Prisma.Decimal(0)
      : new Prisma.Decimal(fee);

    const code = (data.discountCode || "").trim().toUpperCase();
    let discount = new Prisma.Decimal(0);
    let discountCode = null;
    if (code) {
      const percent = COUPONS[code];
      if (!percent) throw badRequest(`Unknown discount code "${code}".`);
      discount = subtotal.mul(percent).div(100).toDecimalPlaces(2);
      discountCode = code;
    }

    const total = subtotal.minus(discount).add(shippingFee);

    const order = await tx.order.create({
      data: {
        orderNumber: makeOrderNumber(),
        userId,
        status: "PENDING_PAYMENT",
        subtotal,
        shippingFee,
        discount,
        discountCode,
        total,
        currency,
        recipient: data.recipient,
        phone: data.phone,
        addressLine: data.addressLine,
        barangay: data.barangay || null,
        city: data.city,
        province: data.province,
        postalCode: data.postalCode,
        country: data.country || "Philippines",
        notes: data.notes || null,
        items: { create: orderItems },
      },
      include: { items: true },
    });

    for (const line of lines) {
      const variant = byId.get(line.variantId);
      const result = await tx.productVariant.updateMany({
        where: { id: line.variantId, stock: { gte: line.quantity } },
        data: { stock: { decrement: line.quantity } },
      });
      if (result.count !== 1) throw conflict(`Insufficient stock for ${variant.sku}.`);

      await tx.inventoryMovement.create({
        data: {
          variantId: line.variantId,
          type: "SALE",
          quantityChange: -line.quantity,
          stockBefore: variant.stock,
          stockAfter: variant.stock - line.quantity,
          reference: order.orderNumber,
          note: "Order sale",
        },
      });
    }

    return {
      ...order,
      subtotal: num(order.subtotal),
      shippingFee: num(order.shippingFee),
      discount: num(order.discount),
      discountCode: order.discountCode,
      total: num(order.total),
    };
  });
}

export async function getMyOrders(userId) {
  const orders = await prisma.order.findMany({
    where: { userId },
    orderBy: { createdAt: "desc" },
    include: { items: true, payments: true },
  });
  return orders.map((o) => ({
    ...o,
    subtotal: num(o.subtotal),
    shippingFee: num(o.shippingFee),
    discount: num(o.discount),
    discountCode: o.discountCode,
    total: num(o.total),
    payments: (o.payments || []).map((p) => ({ ...p, amount: num(p.amount) })),
  }));
}

export async function createOrderPayment(userId, orderId, data) {
  const order = await prisma.order.findFirst({
    where: { id: orderId, userId },
  });
  if (!order) {
    const error = new Error("Order not found.");
    error.statusCode = 404;
    throw error;
  }

  if (data.idempotencyKey) {
    const existing = await prisma.payment.findUnique({
      where: { idempotencyKey: data.idempotencyKey },
    });
    if (existing && existing.orderId === order.id) return existing;
    if (existing) throw conflict("Idempotency key already used for another order.");
  }

  const payment = await prisma.payment.create({
    data: {
      orderId: order.id,
      provider: data.provider,
      status: "PENDING",
      amount: order.total,
      currency: order.currency,
      idempotencyKey: data.idempotencyKey || null,
    },
  });

  return { ...payment, amount: num(payment.amount) };
}
