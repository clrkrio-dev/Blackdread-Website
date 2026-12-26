import prisma from "../config/database.js";

export async function adjustInventory(variantId, data) {
  return prisma.$transaction(async (tx) => {
    const variant = await tx.productVariant.findUnique({
      where: { id: variantId },
    });

    if (!variant) {
      const error = new Error("Variant not found.");
      error.statusCode = 404;
      throw error;
    }

    const stockBefore = variant.stock;
    const stockAfter = stockBefore + data.quantityChange;

    if (stockAfter < 0) {
      const error = new Error("Insufficient inventory.");
      error.statusCode = 409;
      throw error;
    }

    // Compare-and-update prevents concurrent adjustments
    // from overwriting another stock update.
    const result = await tx.productVariant.updateMany({
      where: {
        id: variantId,
        stock: stockBefore,
      },

      data: {
        stock: {
          increment: data.quantityChange,
        },
      },
    });

    if (result.count !== 1) {
      const error = new Error(
        "Inventory changed concurrently. Please retry."
      );

      error.statusCode = 409;
      throw error;
    }

    const movement = await tx.inventoryMovement.create({
      data: {
        variantId,

        type:
          data.quantityChange > 0
            ? "RESTOCK"
            : "ADJUSTMENT",

        quantityChange: data.quantityChange,
        stockBefore,
        stockAfter,
        reference: data.reference || null,
        note: data.note,
      },
    });

    return {
      variantId,
      stockBefore,
      stockAfter,
      movement,
    };
  });
}