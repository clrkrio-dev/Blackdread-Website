import prisma from "../config/database.js";

const num = (v) => (v === null || v === undefined ? 0 : Number(v));

export async function getCustomers({ page = 1, limit = 100, search, role = "CUSTOMER" }) {
  const allowed = ["CUSTOMER", "ADMIN", "OWNER"];
  const where = {
    ...(allowed.includes(role) ? { role } : { role: "CUSTOMER" }),
    ...(search && {
      OR: [
        { name: { contains: search, mode: "insensitive" } },
        { email: { contains: search, mode: "insensitive" } },
      ],
    }),
  };

  const [users, total] = await prisma.$transaction([
    prisma.user.findMany({
      where,
      orderBy: { createdAt: "desc" },
      skip: (page - 1) * limit,
      take: limit,
      select: {
        id: true,
        name: true,
        email: true,
        role: true,
        createdAt: true,
        _count: { select: { orders: true, addresses: true } },
      },
    }),
    prisma.user.count({ where }),
  ]);

  return {
    customers: users,
    pagination: { page, limit, total, totalPages: Math.ceil(total / limit) },
  };
}

export async function getOrders({ page = 1, limit = 100, status }) {
  const where = status ? { status } : {};
  const [orders, total] = await prisma.$transaction([
    prisma.order.findMany({
      where,
      orderBy: { createdAt: "desc" },
      skip: (page - 1) * limit,
      take: limit,
      include: {
        user: { select: { id: true, name: true, email: true } },
        items: { select: { id: true, productName: true, sku: true, quantity: true, lineTotal: true } },
        _count: { select: { items: true, payments: true } },
      },
    }),
    prisma.order.count({ where }),
  ]);

  return {
    orders: orders.map((o) => ({ ...o, total: num(o.total), subtotal: num(o.subtotal), shippingFee: num(o.shippingFee), discount: num(o.discount), discountCode: o.discountCode })),
    pagination: { page, limit, total, totalPages: Math.ceil(total / limit) },
  };
}

export async function getPayments({ page = 1, limit = 100, status }) {
  const where = status ? { status } : {};
  const [payments, total] = await prisma.$transaction([
    prisma.payment.findMany({
      where,
      orderBy: { createdAt: "desc" },
      skip: (page - 1) * limit,
      take: limit,
      include: {
        order: { select: { id: true, orderNumber: true, status: true, currency: true } },
      },
    }),
    prisma.payment.count({ where }),
  ]);

  return {
    payments: payments.map((p) => ({ ...p, amount: num(p.amount) })),
    pagination: { page, limit, total, totalPages: Math.ceil(total / limit) },
  };
}

export async function getAnalytics() {
  const [
    productsTotal,
    productsActive,
    productsFeatured,
    variantsTotal,
    lowStockCount,
    usersByRole,
    ordersByStatus,
    paymentsByStatus,
    paidOrdersAgg,
    succeededPaymentsAgg,
    recentMovements,
    recentProducts,
    lowStockVariants,
    categoryProducts,
  ] = await Promise.all([
    prisma.product.count(),
    prisma.product.count({ where: { isActive: true } }),
    prisma.product.count({ where: { isFeatured: true } }),
    prisma.productVariant.count(),
    prisma.productVariant.count({ where: { stock: { lt: 5 } } }),
    prisma.user.groupBy({ by: ["role"], _count: { _all: true } }),
    prisma.order.groupBy({ by: ["status"], _count: { _all: true } }),
    prisma.payment.groupBy({ by: ["status"], _count: { _all: true } }),
    prisma.order.aggregate({
      where: { status: { in: ["PAID", "PROCESSING", "SHIPPED", "DELIVERED"] } },
      _sum: { total: true },
    }),
    prisma.payment.aggregate({
      where: { status: "SUCCEEDED" },
      _sum: { amount: true },
    }),
    prisma.inventoryMovement.findMany({
      orderBy: { createdAt: "desc" },
      take: 20,
      include: {
        variant: {
          select: {
            sku: true,
            size: true,
            color: true,
            product: { select: { name: true, slug: true } },
          },
        },
      },
    }),
    prisma.product.findMany({
      orderBy: { createdAt: "desc" },
      take: 20,
      include: {
        _count: { select: { variants: true } },
        variants: { select: { stock: true } },
      },
    }),
    prisma.productVariant.findMany({
      where: { stock: { lt: 5 } },
      orderBy: { stock: "asc" },
      take: 20,
      include: { product: { select: { name: true, slug: true } } },
    }),
    prisma.product.findMany({
      select: {
        category: true,
        price: true,
        isActive: true,
        variants: { select: { stock: true } },
      },
    }),
  ]);

  const categoryMap = new Map();
  for (const p of categoryProducts) {
    const stock = p.variants.reduce((sum, v) => sum + v.stock, 0);
    const entry = categoryMap.get(p.category) || {
      category: p.category,
      products: 0,
      active: 0,
      stock: 0,
      priceSum: 0,
      inventoryValue: 0,
    };
    entry.products += 1;
    if (p.isActive) entry.active += 1;
    entry.stock += stock;
    entry.priceSum += num(p.price);
    entry.inventoryValue += num(p.price) * stock;
    categoryMap.set(p.category, entry);
  }
  const categories = Array.from(categoryMap.values())
    .map((c) => ({
      ...c,
      avgPrice: c.products ? Math.round((c.priceSum / c.products) * 100) / 100 : 0,
      inventoryValue: Math.round(c.inventoryValue * 100) / 100,
    }))
    .sort((a, b) => b.products - a.products);

  const totalStock = categories.reduce((sum, c) => sum + c.stock, 0);
  const inventoryValue = categories.reduce((sum, c) => sum + c.inventoryValue, 0);
  const ordersTotal = ordersByStatus.reduce((sum, g) => sum + g._count._all, 0);
  const paymentsTotal = paymentsByStatus.reduce((sum, g) => sum + g._count._all, 0);

  return {
    products: { total: productsTotal, active: productsActive, featured: productsFeatured },
    variants: { total: variantsTotal, totalStock, lowStock: lowStockCount },
    inventoryValue: Math.round(inventoryValue * 100) / 100,
    usersByRole: usersByRole.map((g) => ({ role: g.role, count: g._count._all })),
    orders: {
      total: ordersTotal,
      byStatus: ordersByStatus.map((g) => ({ status: g.status, count: g._count._all })),
      revenue: num(paidOrdersAgg._sum.total),
    },
    payments: {
      total: paymentsTotal,
      byStatus: paymentsByStatus.map((g) => ({ status: g.status, count: g._count._all })),
      succeededAmount: num(succeededPaymentsAgg._sum.amount),
    },
    categories,
    lowStockVariants,
    recentMovements,
    recentProducts: recentProducts.map((p) => ({
      ...p,
      price: num(p.price),
      stock: p.variants.reduce((sum, v) => sum + v.stock, 0),
    })),
  };
}
