import { Request, Response, NextFunction } from "express";
import { StatusCodes } from "http-status-codes";
import { CustomError } from "@/errors/custom-error.js";

interface MongoDuplicateKeyError extends Error {
  code: number;
  keyValue?: Record<string, unknown>;
}

const isDuplicateKeyError = (err: Error): err is MongoDuplicateKeyError =>
  (err as MongoDuplicateKeyError).code === 11000;

export const errorHandler = (
  err: Error,
  req: Request,
  res: Response,
  next: NextFunction
) => {
  // If it's a known app error
  if (err instanceof CustomError) {
    return res.status(err.statusCode).json(err.serializeErrors());
  }

  // Raw Mongoose/MongoDB errors get translated into the same envelope as
  // defense-in-depth, even though the primary place these are caught is the
  // repository layer where a field-aware message is easier to produce.
  if (isDuplicateKeyError(err)) {
    const field = Object.keys(err.keyValue ?? {})[0] ?? "field";
    return res.status(StatusCodes.CONFLICT).json({
      success: false,
      errors: [{ message: `${field} already exists`, field }],
    });
  }

  if (err.name === "CastError") {
    return res.status(StatusCodes.BAD_REQUEST).json({
      success: false,
      errors: [{ message: "Invalid identifier" }],
    });
  }

  // Unexpected/unhandled errors
  console.error("🔥 Unexpected Error:", err);

  return res.status(StatusCodes.INTERNAL_SERVER_ERROR).json({
    success: false,
    errors: [
      {
        message: "Internal Server Error",
      },
    ],
  });
};
