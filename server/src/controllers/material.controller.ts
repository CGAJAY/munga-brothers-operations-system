import { StatusCodes } from "http-status-codes";
import { asyncHandler, sendSuccess } from "@/utils/index.js";
import { materialService } from "@/services/material.service.js";

export const materialController = {
  list: asyncHandler(async (_req, res) => {
    const materials = await materialService.list();
    sendSuccess(res, materials);
  }),

  getById: asyncHandler(async (req, res) => {
    const material = await materialService.getById(req.params.id as string);
    sendSuccess(res, material);
  }),

  create: asyncHandler(async (req, res) => {
    const material = await materialService.create(req.body);
    sendSuccess(res, material, StatusCodes.CREATED);
  }),

  update: asyncHandler(async (req, res) => {
    const material = await materialService.update(req.params.id as string, req.body);
    sendSuccess(res, material);
  }),
};
