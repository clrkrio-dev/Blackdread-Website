import {
  createProduct,
  getProducts,
  getProductById,
  updateProduct,
  archiveProduct,
} from "../services/product.service.js";

export async function createProductController(req, res) {
  const product = await createProduct(req.body ?? {});
  res.status(201).json({ success: true, data: product });
}

export async function getProductsController(req, res) {
  const page = Math.max(1, parseInt(req.query.page, 10) || 1);
  const limit = Math.min(100, Math.max(1, parseInt(req.query.limit, 10) || 12));
  const activeOnly = req.query.activeOnly === undefined
    ? true
    : req.query.activeOnly === "true";

  const result = await getProducts({
    page,
    limit,
    search: req.query.search || undefined,
    category: req.query.category || undefined,
    activeOnly,
    sort: req.query.sort || "newest",
  });

  res.json({ success: true, ...result });
}

export async function getProductByIdController(req, res) {
  const product = await getProductById(req.params.id);
  res.json({ success: true, data: product });
}

export async function updateProductController(req, res) {
  const product = await updateProduct(req.params.id, req.body ?? {});
  res.json({ success: true, data: product });
}

export async function archiveProductController(req, res) {
  const product = await archiveProduct(req.params.id);
  res.json({ success: true, data: product });
}
