import { StatusCodes } from "http-status-codes";
import { asyncHandler, sendSuccess } from "@/utils/index.js";
import { orderService } from "@/services/order.service.js";
import type { OrderStatus } from "@/constants/enums.js";

export const orderController = {
  create: asyncHandler(async (req, res) => {
    const order = await orderService.createOrder(req.body, req.user!);
    sendSuccess(res, order, StatusCodes.CREATED);
  }),

  list: asyncHandler(async (req, res) => {
    const { status, customerPhone } = req.query as { status?: OrderStatus; customerPhone?: string };
    const orders = await orderService.list({ status, customerPhone });
    sendSuccess(res, orders);
  }),

  getById: asyncHandler(async (req, res) => {
    const order = await orderService.getById(req.params.id as string);
    sendSuccess(res, order);
  }),

  cancel: asyncHandler(async (req, res) => {
    const order = await orderService.cancelOrder(req.params.id as string, req.user!);
    sendSuccess(res, order);
  }),
};
