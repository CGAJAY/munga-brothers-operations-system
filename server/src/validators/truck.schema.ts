import { z } from "zod";
import { TRUCK_STATUSES } from "@/constants/enums.js";

export const createTruckSchema = z.object({
  registrationNumber: z.string().min(1),
  type: z.string().optional(),
  capacityTonnes: z.number().positive(),
  notes: z.string().optional(),
});

export const updateTruckSchema = z
  .object({
    registrationNumber: z.string().min(1),
    type: z.string(),
    capacityTonnes: z.number().positive(),
    notes: z.string(),
    status: z.enum(TRUCK_STATUSES),
  })
  .partial();
