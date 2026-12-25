import { z } from "zod";

const imageSchema = z.object({
  imageUrl: z.string().url(),
  altText: z.string().max(255).optional(),
  position: z.number().int().min(0).default(0),
});

const variantSchema = z.object({
  sku: z.string().min(2).max(50),
  size: z.string().min(1).max(20),
  color: z.string().min(1).max(50),
  stock: z.number().int().min(0).default(0),
});

export const createProductSchema = z.object({
  name: z.string().trim().min(2).max(150),

  slug: z.string()
    .trim()
    .min(2)
    .max(180)
    .regex(/^[a-z0-9]+(?:-[a-z0-9]+)*$/),

  description: z.string().max(5000).optional(),

  category: z.string().trim().min(2).max(100),

  price: z.number().positive().max(99999999.99),

  isActive: z.boolean().default(true),

  isFeatured: z.boolean().default(false),

  images: z.array(imageSchema).max(20).default([]),

  variants: z.array(variantSchema).min(1).max(100),
});

export const updateProductSchema = z.object({
  name: z.string().trim().min(2).max(150).optional(),
  slug: z.string().trim().min(2).max(180)
    .regex(/^[a-z0-9]+(?:-[a-z0-9]+)*$/)
    .optional(),
  description: z.string().max(5000).nullable().optional(),
  category: z.string().trim().min(2).max(100).optional(),
  price: z.number().positive().max(99999999.99).optional(),
  isActive: z.boolean().optional(),
  isFeatured: z.boolean().optional(),
}).strict();