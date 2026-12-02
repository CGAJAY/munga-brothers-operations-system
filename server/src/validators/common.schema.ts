import { z } from "zod";

// Shared across every route group that takes a Mongo ObjectId in :id.
export const objectIdParamSchema = z.object({
  id: z.string().regex(/^[0-9a-fA-F]{24}$/, "Invalid id"),
});
