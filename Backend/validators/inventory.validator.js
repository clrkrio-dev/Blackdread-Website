import { z } from "zod";

export const adjustInventorySchema = z.object({
  quantityChange: z.number().int().refine(
    (value) => value !== 0,
    "Quantity change cannot be zero."
  ),

  note: z.string().max(500).optional(),
});