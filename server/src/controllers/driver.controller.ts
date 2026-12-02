import { StatusCodes } from "http-status-codes";
import { asyncHandler, sendSuccess } from "@/utils/index.js";
import { driverService } from "@/services/driver.service.js";

export const driverController = {
  list: asyncHandler(async (_req, res) => {
    const drivers = await driverService.list();
    sendSuccess(res, drivers);
  }),

  getById: asyncHandler(async (req, res) => {
    const driver = await driverService.getById(req.params.id as string);
    sendSuccess(res, driver);
  }),

  create: asyncHandler(async (req, res) => {
    const driver = await driverService.create(req.body);
    sendSuccess(res, driver, StatusCodes.CREATED);
  }),

  update: asyncHandler(async (req, res) => {
    const driver = await driverService.update(req.params.id as string, req.body);
    sendSuccess(res, driver);
  }),
};
