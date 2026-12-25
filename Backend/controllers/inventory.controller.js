import { adjustInventory } from "../services/inventory.service.js";

export async function adjustInventoryController(req, res) {
  const result = await adjustInventory(req.params.variantId, req.body ?? {});
  res.json({ success: true, data: result });
}
