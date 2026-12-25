import prisma from "../config/database.js";

export async function createVariant(productId, data) {
  return prisma.$transaction(async (tx) => {
    const product = await tx.product.findUnique({
      where: { id: productId },
    });

    if (!product) {
      const error = new Error("Product not found.");
      error.statusCode = 404;
      throw error;
    }

    return tx.productVariant.create({
      data: {
        productId,
        ...data,

        inventoryMovements:
          data.stock > 0
            ? {
                create: {
                  type: "RESTOCK",
                  quantityChange: data.stock,
                  stockBefore: 0,
                  stockAfter: data.stock,
                  note: "Initial variant stock",
                },
              }
            : undefined,
      },
    });
  });
}

export async function updateVariant(id, data) {
  return prisma.productVariant.update({
    where: { id },
    data,
  });
}