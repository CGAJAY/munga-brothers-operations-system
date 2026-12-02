import { Request, Response, NextFunction } from "express";
import { env } from "@/constants/env.schema.js";
import { AuthError } from "@/errors/index.js";
import { verifyToken } from "@/utils/jwt.js";

export const requireAuth = (req: Request, _res: Response, next: NextFunction) => {
  const token = req.cookies?.[env.COOKIE_NAME];

  if (!token) {
    return next(new AuthError("Authentication required"));
  }

  try {
    req.user = verifyToken(token);
    next();
  } catch {
    next(new AuthError("Invalid or expired session"));
  }
};
