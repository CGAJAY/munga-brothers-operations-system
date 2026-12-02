import { Router } from "express";
import { deliveryController } from "@/controllers/delivery.controller.js";
import { requireAuth, requireRole, validateRequest } from "@/middleware/index.js";
import { ROLES } from "@/constants/roles.js";
import { assignDeliverySchema, updateDeliveryStatusSchema } from "@/validators/delivery.schema.js";
import { objectIdParamSchema } from "@/validators/common.schema.js";

export const deliveryRoutes = Router();

deliveryRoutes.use(requireAuth, requireRole(ROLES.ADMIN, ROLES.MANAGER));

deliveryRoutes.post(
  "/assign",
  validateRequest({ body: assignDeliverySchema }),
  deliveryController.assign
);

deliveryRoutes.get("/pending", deliveryController.listPending);

deliveryRoutes.get(
  "/:id",
  validateRequest({ params: objectIdParamSchema }),
  deliveryController.getById
);

// Drivers have no login - a Manager/Admin updates delivery status on the
// driver's behalf, typically after a phone/SMS confirmation.
deliveryRoutes.patch(
  "/:id/status",
  validateRequest({ params: objectIdParamSchema, body: updateDeliveryStatusSchema }),
  deliveryController.updateStatus
);
