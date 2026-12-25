import { z } from "zod";

export const createVariantSchema = z.object({
  sku: z.string().min(2).max(50),
  size: z.string().min(1).max(20),
  color: z.string().min(1).max(50),
  stock: z.number().int().min(0).default(0),
});

export const updateVariantSchema = z.object({
  sku: z.string().min(2).max(50).optional(),
  size: z.string().min(1).max(20).optional(),
  color: z.string().min(1).max(50).optional(),
}).strict();