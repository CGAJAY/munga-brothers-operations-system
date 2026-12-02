import { Router } from "express";
import { userController } from "@/controllers/user.controller.js";
import { requireAuth, requireRole, validateRequest } from "@/middleware/index.js";
import { ROLES } from "@/constants/roles.js";
import { updateUserSchema } from "@/validators/user.schema.js";
import { objectIdParamSchema } from "@/validators/common.schema.js";

export const userRoutes = Router();

userRoutes.use(requireAuth, requireRole(ROLES.ADMIN));

userRoutes.get("/", userController.list);

userRoutes.get("/:id", validateRequest({ params: objectIdParamSchema }), userController.getById);

userRoutes.patch(
  "/:id",
  validateRequest({ params: objectIdParamSchema, body: updateUserSchema }),
  userController.update
);
