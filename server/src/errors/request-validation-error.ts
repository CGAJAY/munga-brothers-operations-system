import { ISerializedError, IErrorResponse } from "@/types/index.js";
import { CustomError } from "./custom-error.js";

export class RequestValidationError extends CustomError {
  statusCode = 400;

  constructor(public errors: ISerializedError[]) {
    super("Request validation error");

    Object.setPrototypeOf(this, new.target.prototype);
  }

  serializeErrors(): IErrorResponse<ISerializedError> {
    return {
      success: false,
      errors: this.errors,
    };
  }
}
