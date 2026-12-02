import { z } from "zod";
import { DELIVERY_STATUSES } from "@/constants/enums.js";

const objectId = z.string().regex(/^[0-9a-fA-F]{24}$/, "Invalid id");

export const assignDeliverySchema = z.object({
  orderId: objectId,
  driverId: objectId,
  truckId: objectId,
});

export const updateDeliveryStatusSchema = z.object({
  status: z.enum(DELIVERY_STATUSES),
  proofOfDelivery: z.string().optional(),
});
