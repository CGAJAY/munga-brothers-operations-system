import { Order } from "@/db/models/order.model.js";
import { omitUndefined } from "@/utils/omit-undefined.js";
import type { OrderStatus } from "@/constants/enums.js";
import type { ClientSession } from "mongoose";

interface CreateOrderInput {
  orderNumber: string;
  customerName: string;
  customerPhone: string;
  deliveryLocation: string;
  totalAmount: number;
  notes?: string;
  createdBy: string;
}

interface OrderFilter {
  status?: OrderStatus;
  customerPhone?: string;
}

export const orderRepository = {
  create: (data: CreateOrderInput, session?: ClientSession) => Order.create([data], { session }).then(([order]) => order),

  findById: (id: string) => Order.findById(id).populate("items").populate("createdBy", "firstName lastName email"),

  findAll: (filter: OrderFilter = {}) =>
    Order.find(omitUndefined(filter)).sort({ createdAt: -1 }).populate("items"),

  updateById: (id: string, data: Partial<{ status: OrderStatus; totalAmount: number }>, session?: ClientSession) =>
    Order.findByIdAndUpdate(id, data, { returnDocument: "after", session }),
};
