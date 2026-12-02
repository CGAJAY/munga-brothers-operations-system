import { StatusCodes } from "http-status-codes";
import { asyncHandler, sendSuccess } from "@/utils/index.js";
import { truckService } from "@/services/truck.service.js";

export const truckController = {
  list: asyncHandler(async (_req, res) => {
    const trucks = await truckService.list();
    sendSuccess(res, trucks);
  }),

  getById: asyncHandler(async (req, res) => {
    const truck = await truckService.getById(req.params.id as string);
    sendSuccess(res, truck);
  }),

  create: asyncHandler(async (req, res) => {
    const truck = await truckService.create(req.body);
    sendSuccess(res, truck, StatusCodes.CREATED);
  }),

  update: asyncHandler(async (req, res) => {
    const truck = await truckService.update(req.params.id as string, req.body);
    sendSuccess(res, truck);
  }),
};
