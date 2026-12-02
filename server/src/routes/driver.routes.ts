import { Router } from "express";
import { driverController } from "@/controllers/driver.controller.js";
import { requireAuth, requireRole, validateRequest } from "@/middleware/index.js";
import { ROLES } from "@/constants/roles.js";
import { createDriverSchema, updateDriverSchema } from "@/validators/driver.schema.js";
import { objectIdParamSchema } from "@/validators/common.schema.js";

export const driverRoutes = Router();

driverRoutes.use(requireAuth, requireRole(ROLES.ADMIN, ROLES.MANAGER));

driverRoutes.get("/", driverController.list);

driverRoutes.get(
  "/:id",
  validateRequest({ params: objectIdParamSchema }),
  driverController.getById
);

driverRoutes.post("/", validateRequest({ body: createDriverSchema }), driverController.create);

driverRoutes.patch(
  "/:id",
  validateRequest({ params: objectIdParamSchema, body: updateDriverSchema }),
  driverController.update
);
