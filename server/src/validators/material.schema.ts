import { z } from "zod";

export const createMaterialSchema = z.object({
  name: z.string().min(1),
  category: z.string().optional(),
  unitPrice: z.number().positive(),
  unit: z.string().optional(),
  description: z.string().optional(),
});

export const updateMaterialSchema = z
  .object({
    name: z.string().min(1),
    category: z.string(),
    unitPrice: z.number().positive(),
    unit: z.string(),
    description: z.string(),
  })
  .partial();
