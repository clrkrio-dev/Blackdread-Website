import { createOrder, getMyOrders, createOrderPayment } from "../services/order.service.js";
import { orderCreateSchema, paymentCreateSchema } from "../validation/writeSchemas.js";

export async function createOrderController(req, res) {
  const data = orderCreateSchema.parse(req.body ?? {});
  const order = await createOrder(req.user.id, data);
  res.status(201).json({ success: true, data: order });
}

export async function getMyOrdersController(req, res) {
  const orders = await getMyOrders(req.user.id);
  res.json({ success: true, orders });
}

export async function createPaymentController(req, res) {
  const data = paymentCreateSchema.parse(req.body ?? {});
  const payment = await createOrderPayment(req.user.id, req.params.id, data);
  res.status(201).json({ success: true, data: payment });
}
