import { z } from "zod";

export const listActivityLogsQuerySchema = z.object({
  entity: z.string().optional(),
  entityId: z.string().optional(),
  user: z.string().optional(),
});
