import { z } from "zod";
import { SMS_STATUSES, SMS_TYPES } from "@/constants/enums.js";

export const listSmsLogsQuerySchema = z.object({
  status: z.enum(SMS_STATUSES).optional(),
  type: z.enum(SMS_TYPES).optional(),
});
