import { ConflictError, NotFoundError } from "@/errors/index.js";
import { orderRepository } from "@/repositories/order.repository.js";
import { orderItemRepository } from "@/repositories/order-item.repository.js";
import { materialRepository } from "@/repositories/material.repository.js";
import { deliveryService } from "@/services/delivery.service.js";
import { activityLogService } from "@/services/activity-log.service.js";
import { withTransaction, generateOrderNumber } from "@/utils/index.js";
import type { OrderStatus } from "@/constants/enums.js";
import type { AuthUser } from "@/types/index.js";
import type { ClientSession } from "mongoose";

interface OrderItemInput {
  materialId: string;
  quantity: number;
}

interface CreateOrderInput {
  customerName: string;
  customerPhone: string;
  deliveryLocation: string;
  notes?: string;
  items: OrderItemInput[];
}

export const orderService = {
  createOrder: async (payload: CreateOrderInput, actor: AuthUser) => {
    const orderId = await withTransaction(async (session) => {
      let totalAmount = 0;
      const itemsWithSubtotal: { material: string; quantity: number; subtotal: number }[] = [];

      for (const item of payload.items) {
        const material = await materialRepository.findById(item.materialId);
        if (!material) {
          throw new NotFoundError(`Material not found: ${item.materialId}`);
        }

        const subtotal = material.unitPrice * item.quantity;
        totalAmount += subtotal;
        itemsWithSubtotal.push({ material: item.materialId, quantity: item.quantity, subtotal });
      }

      const order = await orderRepository.create(
        {
          orderNumber: generateOrderNumber(),
          customerName: payload.customerName,
          customerPhone: payload.customerPhone,
          deliveryLocation: payload.deliveryLocation,
          notes: payload.notes,
          totalAmount,
          createdBy: actor.id,
        },
        session
      );

      await orderItemRepository.createMany(
        itemsWithSubtotal.map((item) => ({ ...item, order: order._id.toString() })),
        session
      );

      return order._id.toString();
    });

    await activityLogService.log(actor.id, "CREATE_ORDER", "Order", orderId, "Order created");
    return orderRepository.findById(orderId);
  },

  list: (filter: { status?: OrderStatus; customerPhone?: string } = {}) =>
    orderRepository.findAll(filter),

  getById: async (id: string) => {
    const order = await orderRepository.findById(id);
    if (!order) throw new NotFoundError("Order not found");
    return order;
  },

  cancelOrder: async (id: string, actor: AuthUser) => {
    const order = await orderRepository.findById(id);
    if (!order) throw new NotFoundError("Order not found");

    if (order.status !== "Pending" && order.status !== "Dispatched") {
      throw new ConflictError(`Cannot cancel an order with status "${order.status}"`);
    }

    const updated = await withTransaction(async (session) => {
      const result = await orderRepository.updateById(id, { status: "Cancelled" }, session);
      // If a Delivery exists for this order, release its driver/truck too.
      await deliveryService.cancelForOrder(id, session);
      return result;
    });

    await activityLogService.log(actor.id, "CANCEL_ORDER", "Order", id, "Order cancelled");
    return updated;
  },

  // Called internally by DeliveryService when its delivery reaches
  // "Completed" - never exposed as a direct user-facing action. Accepts the
  // caller's transaction session so the order flip and the delivery/driver/
  // truck updates commit or roll back together.
  completeOrder: async (id: string, session?: ClientSession) => {
    const order = await orderRepository.updateById(id, { status: "Completed" }, session);
    if (!order) throw new NotFoundError("Order not found");
    return order;
  },
};
