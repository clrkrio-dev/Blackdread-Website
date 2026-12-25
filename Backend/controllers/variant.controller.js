import { createVariant, updateVariant } from "../services/variant.service.js";

export async function createVariantController(req, res) {
  const variant = await createVariant(req.params.productId, req.body ?? {});
  res.status(201).json({ success: true, data: variant });
}

export async function updateVariantController(req, res) {
  const variant = await updateVariant(req.params.id, req.body ?? {});
  res.json({ success: true, data: variant });
}
