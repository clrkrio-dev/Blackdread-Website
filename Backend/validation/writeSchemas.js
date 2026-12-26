import { z } from "zod";

// Zod schemas for admin/customer write APIs. Controllers `.parse()` the body;
// failures throw ZodError, which errorHandler turns into a 400 with issues.

const slug = z
  .string()
  .trim()
  .toLowerCase()
  .regex(/^[a-z0-9]+(?:-[a-z0-9]+)*$/, "Slug must be lowercase letters, numbers, and hyphens");

const variantInput = z.object({
  sku: z.string().trim().min(1, "SKU is required").max(80),
  size: z.string().trim().min(1, "Size is required").max(40),
  color: z.string().trim().min(1, "Color is required").max(60),
  stock: z.coerce.number().int().min(0).max(100000).optional().default(0),
});

export const productCreateSchema = z.object({
  name: z.string().trim().min(1, "Name is required").max(160),
  slug: slug.optional(),
  description: z.string().trim().max(2000).nullish(),
  category: z.string().trim().min(1, "Category is required").max(80),
  price: z.coerce.number({ message: "Price must be a number" }).positive("Price must be greater than 0").max(10000000),
  isActive: z.boolean().optional(),
  isFeatured: z.boolean().optional(),
  images: z
    .array(
      z.object({
        imageUrl: z.string().trim().min(1, "Image URL is required").max(1000),
        altText: z.string().trim().max(200).nullish(),
        position: z.coerce.number().int().min(0).optional(),
      }),
    )
    .optional()
    .default([]),
  variants: z.array(variantInput).min(1, "At least one variant is required").max(100).optional().default([]),
});

export const productUpdateSchema = z
  .object({
    name: z.string().trim().min(1).max(160).optional(),
    slug: slug.optional(),
    description: z.string().trim().max(2000).nullish(),
    category: z.string().trim().min(1).max(80).optional(),
    price: z.coerce.number().positive().max(10000000).optional(),
    isActive: z.boolean().optional(),
    isFeatured: z.boolean().optional(),
  })
  .refine((obj) => Object.keys(obj).length > 0, { message: "No updatable fields provided" });

export const variantCreateSchema = variantInput;

export const variantUpdateSchema = z
  .object({
    sku: z.string().trim().min(1).max(80).optional(),
    size: z.string().trim().min(1).max(40).optional(),
    color: z.string().trim().min(1).max(60).optional(),
    stock: z.coerce.number().int().min(0).max(100000).optional(),
  })
  .refine((obj) => Object.keys(obj).length > 0, { message: "No updatable fields provided" });

export const inventoryAdjustSchema = z.object({
  quantityChange: z.coerce
    .number({ message: "quantityChange must be a number" })
    .int("quantityChange must be an integer")
    .min(-100000)
    .max(100000)
    .refine((v) => v !== 0, { message: "quantityChange cannot be 0" }),
  note: z.string().trim().max(200).optional(),
  type: z.string().optional(),
  reference: z.string().trim().max(120).optional(),
});

export const orderCreateSchema = z.object({
  items: z
    .array(
      z.object({
        variantId: z.string().trim().min(1, "variantId is required"),
        quantity: z.coerce.number().int().min(1).max(1000),
      }),
    )
    .min(1, "At least one item is required")
    .max(100),
  recipient: z.string().trim().min(1, "Recipient is required").max(120),
  phone: z.string().trim().min(1, "Phone is required").max(40),
  addressLine: z.string().trim().min(1, "Address line is required").max(240),
  barangay: z.string().trim().max(120).nullish(),
  city: z.string().trim().min(1, "City is required").max(120),
  province: z.string().trim().min(1, "Province is required").max(120),
  postalCode: z.string().trim().min(1, "Postal code is required").max(20),
  country: z.string().trim().max(80).optional(),
  notes: z.string().trim().max(500).nullish(),
});

export const paymentCreateSchema = z.object({
  provider: z.enum(["PAYMONGO", "CASH_ON_DELIVERY", "BANK_TRANSFER", "GCASH", "MAYA", "ONLINE_BANKING", "OTHER"]).optional().default("CASH_ON_DELIVERY"),
  idempotencyKey: z.string().trim().min(1).max(120).optional(),
});

export const settingUpdateSchema = z.object({
  value: z.coerce.string().trim().max(500),
});
