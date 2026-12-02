import { Router } from "express";
import { authController } from "@/controllers/auth.controller.js";
import { requireAuth, requireRole, validateRequest } from "@/middleware/index.js";
import { loginSchema, registerSchema } from "@/validators/auth.schema.js";
import { ROLES } from "@/constants/roles.js";

export const authRoutes = Router();

authRoutes.post("/login", validateRequest({ body: loginSchema }), authController.login);

authRoutes.post(
  "/register",
  requireAuth,
  requireRole(ROLES.ADMIN),
  validateRequest({ body: registerSchema }),
  authController.register
);

authRoutes.post("/logout", authController.logout);

authRoutes.get("/me", requireAuth, authController.me);
