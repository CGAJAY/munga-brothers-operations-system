import { Request, Response, NextFunction } from "express";
import { ForbiddenError } from "@/errors/index.js";
import type { Role } from "@/constants/roles.js";

// Must run after requireAuth. Checks role membership only - ownership
// checks (e.g. "is this the driver's own delivery") belong in the service
// layer, not here.
export const requireRole =
  (...roles: Role[]) =>
  (req: Request, _res: Response, next: NextFunction) => {
    if (!req.user || !roles.includes(req.user.role)) {
      return next(new ForbiddenError("You do not have permission to perform this action"));
    }

    next();
  };
