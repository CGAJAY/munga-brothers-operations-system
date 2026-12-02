import { z } from "zod";
import { ORDER_STATUSES } from "@/constants/enums.js";

const orderItemInputSchema = z.object({
  materialId: z.string().regex(/^[0-9a-fA-F]{24}$/, "Invalid materialId"),
  quantity: z.number().positive(),
});

export const createOrderSchema = z.object({
  customerName: z.string().min(1),
  customerPhone: z.string().min(1),
  deliveryLocation: z.string().min(1),
  notes: z.string().optional(),
  items: z.array(orderItemInputSchema).min(1, "An order must have at least one item"),
});

export const listOrdersQuerySchema = z.object({
  status: z.enum(ORDER_STATUSES).optional(),
  customerPhone: z.string().optional(),
});
