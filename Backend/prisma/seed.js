import "dotenv/config";
import { PrismaPg } from "@prisma/adapter-pg";
import { PrismaClient } from "../src/generated/prisma/client.ts";

const connectionString = process.env.DATABASE_URL;
const adapter = new PrismaPg({ connectionString });
const prisma = new PrismaClient({ adapter });

const SIZES = ["S", "M", "L", "XL", "XXL"];
const PRODUCTS = [
  { id: "tee-logo-blk", name: "Logo Tee", cat: "Tees", price: 1290, cname: "Black", note: "Chest print", flag: "New" },
  { id: "tee-big-bone", name: "Billboard Tee", cat: "Tees", price: 1390, cname: "Bone", note: "Oversized print" },
  { id: "tee-tag-ash", name: "Tag Tee", cat: "Tees", price: 1190, cname: "Ash", note: "Left chest print" },
  { id: "hood-blk", name: "Dread Hoodie", cat: "Hoodies", price: 2690, cname: "Black", note: "Heavyweight fleece", flag: "Limited" },
  { id: "hood-chr", name: "Dread Hoodie", cat: "Hoodies", price: 2690, cname: "Charcoal", note: "Heavyweight fleece" },
  { id: "short-blk", name: "Cargo Shorts", cat: "Bottoms", price: 1890, cname: "Black", note: "Cargo pockets" },
  { id: "short-ash", name: "Cargo Shorts", cat: "Bottoms", price: 1890, cname: "Ash", note: "Cargo pockets" },
  { id: "cap-blk", name: "Dread Cap", cat: "Headwear", price: 790, cname: "Black", note: "Logo cap", one: true },
  { id: "cap-bone", name: "Dread Cap", cat: "Headwear", price: 790, cname: "Bone", note: "Logo cap", one: true },
];

async function main() {
  for (const p of PRODUCTS) {
    const sizes = p.one ? ["ONE"] : SIZES;
    const product = await prisma.product.upsert({
      where: { slug: p.id },
      update: {
        name: p.name, description: p.note, category: p.cat,
        price: p.price, isActive: true, isFeatured: !!p.flag,
      },
      create: {
        name: p.name, slug: p.id, description: p.note, category: p.cat,
        price: p.price, isActive: true, isFeatured: !!p.flag,
        variants: {
          create: sizes.map((size) => ({
            sku: `${p.id}-${size}`.toUpperCase(),
            size,
            color: p.cname,
            stock: 10,
          })),
        },
      },
    });
    // ensure variants exist for existing product
    for (const size of sizes) {
      const sku = `${p.id}-${size}`.toUpperCase();
      await prisma.productVariant.upsert({
        where: { sku },
        update: { size, color: p.cname },
        create: { productId: product.id, sku, size, color: p.cname, stock: 10 },
      });
    }
    console.log("seeded", product.slug);
  }
  console.log("done");
}

main().catch((e) => { console.error(e); process.exit(1); }).finally(() => prisma.$disconnect());
