import { Delivery } from "@/db/models/delivery.model.js";
import { ACTIVE_DELIVERY_STATUSES, type DeliveryStatus } from "@/constants/enums.js";
import type { ClientSession } from "mongoose";

interface CreateDeliveryInput {
  order: string;
  driver: string;
  truck: string;
  status: DeliveryStatus;
  assignedAt: Date;
}

interface UpdateDeliveryInput {
  status?: DeliveryStatus;
  startedAt?: Date;
  completedAt?: Date;
  proofOfDelivery?: string;
}

export const deliveryRepository = {
  create: (data: CreateDeliveryInput, session?: ClientSession) =>
    Delivery.create([data], { session }).then(([delivery]) => delivery),

  // Raw (unpopulated) lookup - used for service-internal business logic so
  // `delivery.driver`/`delivery.truck`/`delivery.order` stay plain ObjectIds.
  findById: (id: string) => Delivery.findById(id),

  // Populated lookup - used only to shape the final API response.
  findByIdPopulated: (id: string) =>
    Delivery.findById(id).populate("order").populate("driver").populate("truck"),

  findPending: () =>
    Delivery.find({ status: "Pending" })
      .sort({ createdAt: -1 })
      .populate("order")
      .populate("driver")
      .populate("truck"),

  findActiveByDriver: (driverId: string) =>
    Delivery.findOne({ driver: driverId, status: { $in: ACTIVE_DELIVERY_STATUSES } }),

  findActiveByTruck: (truckId: string) =>
    Delivery.findOne({ truck: truckId, status: { $in: ACTIVE_DELIVERY_STATUSES } }),

  findByOrder: (orderId: string) => Delivery.findOne({ order: orderId }),

  updateById: (id: string, data: UpdateDeliveryInput, session?: ClientSession) =>
    Delivery.findByIdAndUpdate(id, data, { returnDocument: "after", session }),
};
