import { StatusCodes } from "http-status-codes";
import { CustomError } from "./custom-error.js";
import { IErrorResponse, ISerializedError } from "@/types/index.js";

export class ConflictError extends CustomError {
  statusCode = StatusCodes.CONFLICT;

  constructor(
    public message: string = "Conflict",
    public field?: string
  ) {
    super(message);

    Object.setPrototypeOf(this, new.target.prototype);
  }

  serializeErrors(): IErrorResponse<ISerializedError> {
    return {
      success: false,
      errors: [{ message: this.message, field: this.field }],
    };
  }
}
