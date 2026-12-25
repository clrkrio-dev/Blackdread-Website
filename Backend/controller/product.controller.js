import {
  createProduct,
  getProducts,
  getProductById,
  updateProduct,
  archiveProduct,
} from "../services/product.service.js";

import {
  createProductSchema,
  updateProductSchema,
} from "../validators/product.validator.js";

export async function createProductController(req, res) {
  const data = createProductSchema.parse(req.body);

  const product = await createProduct(data);

  res.status(201).json({
    success: true,
    message: "Product created successfully.",
    data: product,
  });
}

export async function getProductsController(req, res) {
  const result = await getProducts({
    page: Number(req.query.page || 1),
    limit: Number(req.query.limit || 12),
    search: req.query.search,
    category: req.query.category,
    activeOnly: req.query.activeOnly !== "false",
    sort: req.query.sort || "newest",
  });

  res.status(200).json({
    success: true,
    data: result.products,
    pagination: result.pagination,
  });
}

export async function getProductByIdController(req, res) {
  const product = await getProductById(req.params.id);

  if (!product.isActive && req.user?.role !== "ADMIN") {
    return res.status(404).json({
      success: false,
      message: "Product not found.",
    });
  }

  res.status(200).json({
    success: true,
    data: product,
  });
}

export async function updateProductController(req, res) {
  const data = updateProductSchema.parse(req.body);

  const product = await updateProduct(req.params.id, data);

  res.status(200).json({
    success: true,
    message: "Product updated successfully.",
    data: product,
  });
}

export async function archiveProductController(req, res) {
  const product = await archiveProduct(req.params.id);

  res.status(200).json({
    success: true,
    message: "Product archived successfully.",
    data: product,
  });
}