import { OrderItem } from "@/db/models/order-item.model.js";
import type { ClientSession } from "mongoose";

interface CreateOrderItemInput {
  order: string;
  material: string;
  quantity: number;
  subtotal: number;
}

export const orderItemRepository = {
  createMany: (items: CreateOrderItemInput[], session?: ClientSession) =>
    OrderItem.insertMany(items, { session }),

  findByOrder: (orderId: string) => OrderItem.find({ order: orderId }).populate("material"),
};
