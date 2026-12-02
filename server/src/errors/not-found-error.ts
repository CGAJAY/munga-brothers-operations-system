import { StatusCodes } from "http-status-codes";
import { CustomError } from "./custom-error.js";
import { IErrorResponse, ISerializedError } from "@/types/index.js";

export class NotFoundError extends CustomError {
  statusCode = StatusCodes.NOT_FOUND;

  constructor(message: string = "Route not found") {
    super(message);

    Object.setPrototypeOf(this, new.target.prototype);
  }

  serializeErrors(): IErrorResponse<ISerializedError> {
    return {
      success: false,
      errors: [{ message: this.message }],
    };
  }
}
