import { adjustInventory } from "../services/inventory.service.js";
import { inventoryAdjustSchema } from "../validation/writeSchemas.js";

export async function adjustInventoryController(req, res) {
  const data = inventoryAdjustSchema.parse(req.body ?? {});
  const result = await adjustInventory(req.params.variantId, data);
  res.json({ success: true, data: result });
}
