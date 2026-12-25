import {
  createVariant,
  updateVariant,
} from "../services/variant.service.js";

import {
  createVariantSchema,
  updateVariantSchema,
} from "../validators/variant.validator.js";

export async function createVariantController(req, res) {
  const data = createVariantSchema.parse(req.body);

  const variant = await createVariant(
    req.params.productId,
    data
  );

  res.status(201).json({
    success: true,
    message: "Variant created successfully.",
    data: variant,
  });
}

export async function updateVariantController(req, res) {
  const data = updateVariantSchema.parse(req.body);

  const variant = await updateVariant(
    req.params.id,
    data
  );

  res.status(200).json({
    success: true,
    message: "Variant updated successfully.",
    data: variant,
  });
}