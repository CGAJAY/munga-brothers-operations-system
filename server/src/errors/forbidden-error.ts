import { StatusCodes } from "http-status-codes";
import { CustomError } from "./custom-error.js";
import { IErrorResponse, ISerializedError } from "@/types/index.js";

export class ForbiddenError extends CustomError {
  statusCode = StatusCodes.FORBIDDEN;

  constructor(public message: string = "Forbidden") {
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
