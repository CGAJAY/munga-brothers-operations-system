import { Router } from "express";
import { orderController } from "@/controllers/order.controller.js";
import { requireAuth, requireRole, validateRequest } from "@/middleware/index.js";
import { ROLES } from "@/constants/roles.js";
import { createOrderSchema, listOrdersQuerySchema } from "@/validators/order.schema.js";
import { objectIdParamSchema } from "@/validators/common.schema.js";

export const orderRoutes = Router();

orderRoutes.use(requireAuth, requireRole(ROLES.ADMIN, ROLES.MANAGER));

orderRoutes.post("/", validateRequest({ body: createOrderSchema }), orderController.create);

orderRoutes.get("/", validateRequest({ query: listOrdersQuerySchema }), orderController.list);

orderRoutes.get("/:id", validateRequest({ params: objectIdParamSchema }), orderController.getById);

// Added beyond API_REFERENCE.md's literal list - required by the order
// status lifecycle (Pending/Dispatched -> Cancelled).
orderRoutes.patch(
  "/:id/cancel",
  validateRequest({ params: objectIdParamSchema }),
  orderController.cancel
);
