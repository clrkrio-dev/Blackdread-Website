import prisma from "../config/database.js";

import { Prisma } from "../src/generated/prisma/client.ts";

export async function createProduct(data) {
  return prisma.$transaction(async (tx) => {
    const product = await tx.product.create({
      data: {
        name: data.name,
        slug: data.slug,
        description: data.description || null,
        category: data.category,

        price: new Prisma.Decimal(Number(data.price).toFixed(2)),

        isActive: data.isActive ?? true,
        isFeatured: data.isFeatured ?? false,

        images: {
          create: data.images || [],
        },

        variants: {
          create: (data.variants || []).map((variant) => ({
            sku: variant.sku,
            size: variant.size,
            color: variant.color,
            stock: variant.stock,

            inventoryMovements:
              variant.stock > 0
                ? {
                    create: {
                      type: "RESTOCK",
                      quantityChange: variant.stock,
                      stockBefore: 0,
                      stockAfter: variant.stock,
                      note: "Initial product stock",
                    },
                  }
                : undefined,
          })),
        },
      },

      include: {
        images: true,
        variants: true,
      },
    });

    return product;
  });
}

export async function getProducts({
  page = 1,
  limit = 12,
  search,
  category,
  activeOnly = true,
  sort = "newest",
}) {
  const where = {
    ...(activeOnly && { isActive: true }),

    ...(category && {
      category: {
        equals: category,
        mode: "insensitive",
      },
    }),

    ...(search && {
      OR: [
        {
          name: {
            contains: search,
            mode: "insensitive",
          },
        },
        {
          description: {
            contains: search,
            mode: "insensitive",
          },
        },
        {
          slug: {
            contains: search,
            mode: "insensitive",
          },
        },
      ],
    }),
  };

  const orderBy =
    sort === "price_asc"
      ? { price: "asc" }
      : sort === "price_desc"
        ? { price: "desc" }
        : sort === "oldest"
          ? { createdAt: "asc" }
          : { createdAt: "desc" };

  const [products, total] = await prisma.$transaction([
    prisma.product.findMany({
      where,
      include: {
        images: {
          orderBy: { position: "asc" },
        },
        variants: true,
      },
      orderBy,
      skip: (page - 1) * limit,
      take: limit,
    }),

    prisma.product.count({ where }),
  ]);

  return {
    products,
    pagination: {
      page,
      limit,
      total,
      totalPages: Math.ceil(total / limit),
    },
  };
}

// Accepts either the UUID id or the unique slug (catalog identity).
async function findProductOrThrow(idOrSlug, includeDetails = false) {
  const product = await prisma.product.findFirst({
    where: { OR: [{ id: idOrSlug }, { slug: idOrSlug }] },
    ...(includeDetails
      ? { include: { images: { orderBy: { position: "asc" } }, variants: true } }
      : {}),
  });

  if (!product) {
    const error = new Error("Product not found.");
    error.statusCode = 404;
    throw error;
  }
  return product;
}

export async function getProductById(idOrSlug) {
  return findProductOrThrow(idOrSlug, true);
}

export async function updateProduct(idOrSlug, data) {
  const existing = await findProductOrThrow(idOrSlug);
  const allowed = ["name", "slug", "description", "category", "isActive", "isFeatured"];
  const scalar = Object.fromEntries(
    allowed.filter((key) => data[key] !== undefined).map((key) => [key, data[key]])
  );

  return prisma.product.update({
    where: { id: existing.id },

    data: {
      ...scalar,

      ...(data.price !== undefined && {
        price: new Prisma.Decimal(Number(data.price).toFixed(2)),
      }),
    },

    include: {
      images: true,
      variants: true,
    },
  });
}

export async function archiveProduct(idOrSlug) {
  const existing = await findProductOrThrow(idOrSlug);
  return prisma.product.update({
    where: { id: existing.id },

    data: {
      isActive: false,
      isFeatured: false,
    },
  });
}