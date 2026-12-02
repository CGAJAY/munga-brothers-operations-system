import { Router } from "express";
import { materialController } from "@/controllers/material.controller.js";
import { requireAuth, requireRole, validateRequest } from "@/middleware/index.js";
import { ROLES } from "@/constants/roles.js";
import { createMaterialSchema, updateMaterialSchema } from "@/validators/material.schema.js";
import { objectIdParamSchema } from "@/validators/common.schema.js";

export const materialRoutes = Router();

materialRoutes.use(requireAuth, requireRole(ROLES.ADMIN, ROLES.MANAGER));

materialRoutes.get("/", materialController.list);

materialRoutes.get(
  "/:id",
  validateRequest({ params: objectIdParamSchema }),
  materialController.getById
);

materialRoutes.post(
  "/",
  validateRequest({ body: createMaterialSchema }),
  materialController.create
);

materialRoutes.patch(
  "/:id",
  validateRequest({ params: objectIdParamSchema, body: updateMaterialSchema }),
  materialController.update
);
