import { adjustInventory } from "../services/inventory.service.js";

import {
  adjustInventorySchema,
} from "../validators/inventory.validator.js";

export async function adjustInventoryController(req, res) {
  const data = adjustInventorySchema.parse(req.body);

  const result = await adjustInventory(
    req.params.variantId,
    data
  );

  res.status(200).json({
    success: true,
    message: "Inventory updated successfully.",
    data: result,
  });
}