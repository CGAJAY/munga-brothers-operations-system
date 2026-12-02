import type { NextFunction, Request, Response } from "express";

type AsyncRouteHandler = (req: Request, res: Response, next: NextFunction) => Promise<unknown>;

// Wraps an async route/controller handler so a rejected promise (or thrown
// error) is forwarded to the error-handling middleware via next(). Express 5
// already does this natively, but every handler is wrapped anyway for
// explicitness/uniformity across the codebase.
export const asyncHandler =
  (handler: AsyncRouteHandler) =>
  (req: Request, res: Response, next: NextFunction): void => {
    handler(req, res, next).catch(next);
  };
