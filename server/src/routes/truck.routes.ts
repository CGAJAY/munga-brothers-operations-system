import { Router } from "express";
import { truckController } from "@/controllers/truck.controller.js";
import { requireAuth, requireRole, validateRequest } from "@/middleware/index.js";
import { ROLES } from "@/constants/roles.js";
import { createTruckSchema, updateTruckSchema } from "@/validators/truck.schema.js";
import { objectIdParamSchema } from "@/validators/common.schema.js";

export const truckRoutes = Router();

truckRoutes.use(requireAuth, requireRole(ROLES.ADMIN, ROLES.MANAGER));

truckRoutes.get("/", truckController.list);

truckRoutes.get("/:id", validateRequest({ params: objectIdParamSchema }), truckController.getById);

truckRoutes.post("/", validateRequest({ body: createTruckSchema }), truckController.create);

truckRoutes.patch(
  "/:id",
  validateRequest({ params: objectIdParamSchema, body: updateTruckSchema }),
  truckController.update
);
