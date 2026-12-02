import { z } from "zod";
import { DRIVER_STATUSES } from "@/constants/enums.js";

export const createDriverSchema = z.object({
  firstName: z.string().min(1),
  lastName: z.string().min(1),
  phone: z.string().min(1),
  licenseNumber: z.string().min(1),
  address: z.string().optional(),
  notes: z.string().optional(),
});

export const updateDriverSchema = z
  .object({
    firstName: z.string().min(1),
    lastName: z.string().min(1),
    phone: z.string().min(1),
    licenseNumber: z.string().min(1),
    address: z.string(),
    notes: z.string(),
    status: z.enum(DRIVER_STATUSES),
  })
  .partial();
