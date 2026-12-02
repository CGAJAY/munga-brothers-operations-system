import { Request, Response, NextFunction } from "express";
import { z } from "zod";
import { RequestValidationError } from "@/errors/request-validation-error.js";
import { ISerializedError } from "@/types/index.js";

type RequestSchemas = {
  body?: z.ZodTypeAny;
  params?: z.ZodTypeAny;
  query?: z.ZodTypeAny;
};

const partsOf = (schemas: RequestSchemas) =>
  (["body", "params", "query"] as const).filter((key) => schemas[key]);

export const validateRequest =
  (schemas: RequestSchemas) => (req: Request, res: Response, next: NextFunction) => {
    const errors: ISerializedError[] = [];

    for (const part of partsOf(schemas)) {
      const schema = schemas[part] as z.ZodTypeAny;
      const result = schema.safeParse(req[part]);

      if (!result.success) {
        for (const issue of result.error.issues) {
          errors.push({ message: issue.message, field: [part, ...issue.path].join(".") });
        }
        continue;
      }

      // req.query/req.params are getter-only in Express 5 - only body is
      // safe to overwrite with the parsed/coerced value.
      if (part === "body") {
        req.body = result.data;
      }
    }

    if (errors.length > 0) {
      return next(new RequestValidationError(errors));
    }

    next();
  };
