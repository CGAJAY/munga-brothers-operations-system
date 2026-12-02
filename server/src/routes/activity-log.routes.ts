import { Router } from "express";
import { activityLogController } from "@/controllers/activity-log.controller.js";
import { requireAuth, requireRole, validateRequest } from "@/middleware/index.js";
import { ROLES } from "@/constants/roles.js";
import { listActivityLogsQuerySchema } from "@/validators/activity-log.schema.js";

export const activityLogRoutes = Router();

// Added beyond API_REFERENCE.md's literal list - Admin's defined
// permissions explicitly include "full system access"/"reports"; this is a
// filterable read endpoint over the audit trail.
activityLogRoutes.get(
  "/",
  requireAuth,
  requireRole(ROLES.ADMIN),
  validateRequest({ query: listActivityLogsQuerySchema }),
  activityLogController.list
);
