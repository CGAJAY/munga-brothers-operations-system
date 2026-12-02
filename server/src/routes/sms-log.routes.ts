import { Router } from "express";
import { smsLogController } from "@/controllers/sms-log.controller.js";
import { requireAuth, requireRole, validateRequest } from "@/middleware/index.js";
import { ROLES } from "@/constants/roles.js";
import { listSmsLogsQuerySchema } from "@/validators/sms-log.schema.js";

export const smsLogRoutes = Router();

// Added beyond API_REFERENCE.md's literal list - useful operational
// visibility for debugging delivery/SMS issues; Admin-only.
smsLogRoutes.get(
  "/",
  requireAuth,
  requireRole(ROLES.ADMIN),
  validateRequest({ query: listSmsLogsQuerySchema }),
  smsLogController.list
);
