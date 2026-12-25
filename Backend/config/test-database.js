import prisma from "./database.js";

async function testDatabase() {
  try {
    await prisma.$connect();

    console.log("BLACKDREAD DATABASE CONNECTED!");

    const results = {
      users: await prisma.user.count(),
      products: await prisma.product.count(),
      variants: await prisma.productVariant.count(),
      addresses: await prisma.address.count(),
      carts: await prisma.cart.count(),
      cartItems: await prisma.cartItem.count(),
      orders: await prisma.order.count(),
      orderItems: await prisma.orderItem.count(),
      payments: await prisma.payment.count(),
      inventoryMovements:
        await prisma.inventoryMovement.count(),
      webhookEvents:
        await prisma.paymentWebhookEvent.count(),
    };

    console.table(results);

  } catch (error) {
    console.error("DATABASE ERROR:", error);
    process.exitCode = 1;

  } finally {
    await prisma.$disconnect();
  }
}

testDatabase();