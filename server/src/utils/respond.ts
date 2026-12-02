import type { Response } from "express";
import { StatusCodes } from "http-status-codes";

// Shared success-response shaper so controllers never hand-write the
// envelope - keeps every controller's "last line" identical.
export const sendSuccess = <T>(
  res: Response,
  data: T,
  statusCode: number = StatusCodes.OK
): void => {
  res.status(statusCode).json({ success: true, data });
};
