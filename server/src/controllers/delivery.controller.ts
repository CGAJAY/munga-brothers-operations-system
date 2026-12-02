import { StatusCodes } from "http-status-codes";
import { asyncHandler, sendSuccess } from "@/utils/index.js";
import { deliveryService } from "@/services/delivery.service.js";

export const deliveryController = {
  assign: asyncHandler(async (req, res) => {
    const delivery = await deliveryService.assignDelivery(req.body, req.user!);
    sendSuccess(res, delivery, StatusCodes.CREATED);
  }),

  listPending: asyncHandler(async (_req, res) => {
    const deliveries = await deliveryService.listPending();
    sendSuccess(res, deliveries);
  }),

  getById: asyncHandler(async (req, res) => {
    const delivery = await deliveryService.getById(req.params.id as string);
    sendSuccess(res, delivery);
  }),

  updateStatus: asyncHandler(async (req, res) => {
    const { status, proofOfDelivery } = req.body;
    const delivery = await deliveryService.updateStatus(req.params.id as string, status, req.user!, {
      proofOfDelivery,
    });
    sendSuccess(res, delivery);
  }),
};
