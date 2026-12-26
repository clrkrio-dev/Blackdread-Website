import { createVariant, updateVariant } from "../services/variant.service.js";
import { variantCreateSchema, variantUpdateSchema } from "../validation/writeSchemas.js";

export async function createVariantController(req, res) {
  const data = variantCreateSchema.parse(req.body ?? {});
  const variant = await createVariant(req.params.productId, data);
  res.status(201).json({ success: true, data: variant });
}

export async function updateVariantController(req, res) {
  const data = variantUpdateSchema.parse(req.body ?? {});
  const variant = await updateVariant(req.params.id, data);
  res.json({ success: true, data: variant });
}
