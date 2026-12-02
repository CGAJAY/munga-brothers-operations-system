import { asyncHandler, sendSuccess } from "@/utils/index.js";
import { userService } from "@/services/user.service.js";

export const userController = {
  list: asyncHandler(async (_req, res) => {
    const users = await userService.list();
    sendSuccess(res, users);
  }),

  getById: asyncHandler(async (req, res) => {
    const user = await userService.getById(req.params.id as string);
    sendSuccess(res, user);
  }),

  update: asyncHandler(async (req, res) => {
    const user = await userService.update(req.params.id as string, req.body);
    sendSuccess(res, user);
  }),
};
