import { z } from "zod";
import { USER_ROLES } from "@/constants/roles.js";

export const updateUserSchema = z
  .object({
    firstName: z.string().min(1),
    lastName: z.string().min(1),
    phone: z.string(),
    role: z.enum(USER_ROLES),
    isActive: z.boolean(),
  })
  .partial();
