import prisma from "./database.js";

async function testDatabase() {
  try {
    await prisma.$connect();

    console.log("PostgreSQL connection successful!");

    const users = await prisma.user.count();
    const products = await prisma.product.count();

    console.log("Users:", users);
    console.log("Products:", products);

  } catch (error) {
    console.error("Database connection failed:", error);
    process.exitCode = 1;

  } finally {
    await prisma.$disconnect();
  }
}

testDatabase();
