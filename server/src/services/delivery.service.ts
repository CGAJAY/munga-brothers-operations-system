import { ConflictError, NotFoundError } from "@/errors/index.js";
import { deliveryRepository } from "@/repositories/delivery.repository.js";
import { orderRepository } from "@/repositories/order.repository.js";
import { driverRepository } from "@/repositories/driver.repository.js";
import { truckRepository } from "@/repositories/truck.repository.js";
import { driverService } from "@/services/driver.service.js";
import { truckService } from "@/services/truck.service.js";
import { orderService } from "@/services/order.service.js";
import { activityLogService } from "@/services/activity-log.service.js";
import { smsService } from "@/services/sms/sms.service.js";
import { withTransaction } from "@/utils/index.js";
import type { DeliveryStatus } from "@/constants/enums.js";
import type { AuthUser } from "@/types/index.js";
import type { ClientSession } from "mongoose";

interface AssignDeliveryInput {
  orderId: string;
  driverId: string;
  truckId: string;
}

// Drivers have no login (SMS-only) - only Admin/Manager drive status
// transitions, typically after a phone/SMS confirmation from the driver.
const ALLOWED_TRANSITIONS: Partial<Record<DeliveryStatus, DeliveryStatus[]>> = {
  Assigned: ["In Transit", "Cancelled"],
  "In Transit": ["Delivered", "Cancelled"],
  Delivered: ["Completed", "Cancelled"],
};

const releaseResources = async (
  driverId: string,
  truckId: string,
  session: ClientSession
): Promise<void> => {
  await driverRepository.setStatus(driverId, "Available", session);
  await truckRepository.setStatus(truckId, "Available", session);
};

export const deliveryService = {
  assignDelivery: async (input: AssignDeliveryInput, actor: AuthUser) => {
    const order = await orderRepository.findById(input.orderId);
    if (!order) throw new NotFoundError("Order not found");
    if (order.status !== "Pending") {
      throw new ConflictError(`Order is not in a dispatchable state (status: ${order.status})`);
    }

    // Belt-and-suspenders: check both the Driver/Truck's own status field
    // AND the absence of an active Delivery, in case a previous release
    // ever failed and left stale state.
    const driver = await driverService.assertAvailable(input.driverId);
    if (await deliveryRepository.findActiveByDriver(input.driverId)) {
      throw new ConflictError("Driver already has an active delivery");
    }

    await truckService.assertAvailable(input.truckId);
    if (await deliveryRepository.findActiveByTruck(input.truckId)) {
      throw new ConflictError("Truck already has an active delivery");
    }

    const deliveryId = await withTransaction(async (session) => {
      const delivery = await deliveryRepository.create(
        {
          order: input.orderId,
          driver: input.driverId,
          truck: input.truckId,
          status: "Assigned",
          assignedAt: new Date(),
        },
        session
      );

      await orderRepository.updateById(input.orderId, { status: "Dispatched" }, session);
      await driverRepository.setStatus(input.driverId, "Busy", session);
      await truckRepository.setStatus(input.truckId, "In Use", session);

      return delivery._id.toString();
    });

    await activityLogService.log(
      actor.id,
      "ASSIGN_DRIVER",
      "Delivery",
      deliveryId,
      `Driver ${driver.firstName} ${driver.lastName} assigned to order ${order.orderNumber}`
    );

    // SMS failure never rolls back the assignment - send() writes its own
    // SmsLog entry regardless of outcome. This is the driver's only
    // notification channel, since they have no login/dashboard access.
    await smsService.send({
      to: driver.phone,
      message: `You have been assigned delivery for order ${order.orderNumber} to ${order.deliveryLocation}.`,
      type: "Assignment",
      deliveryId,
    });

    return deliveryRepository.findByIdPopulated(deliveryId);
  },

  listPending: () => deliveryRepository.findPending(),

  getById: async (id: string) => {
    const delivery = await deliveryRepository.findByIdPopulated(id);
    if (!delivery) throw new NotFoundError("Delivery not found");
    return delivery;
  },

  // Admin/Manager only - drivers report progress by phone/SMS to a
  // Manager, who updates the delivery status on their behalf.
  updateStatus: async (
    id: string,
    newStatus: DeliveryStatus,
    actor: AuthUser,
    extra: { proofOfDelivery?: string } = {}
  ) => {
    const delivery = await deliveryRepository.findById(id);
    if (!delivery) throw new NotFoundError("Delivery not found");

    const allowedTargets = ALLOWED_TRANSITIONS[delivery.status] ?? [];
    if (!allowedTargets.includes(newStatus)) {
      throw new ConflictError(
        `Cannot transition delivery from "${delivery.status}" to "${newStatus}"`
      );
    }

    const driverId = delivery.driver.toString();
    const truckId = delivery.truck.toString();
    const orderId = delivery.order.toString();

    if (newStatus === "Completed" || newStatus === "Cancelled") {
      await withTransaction(async (session) => {
        await deliveryRepository.updateById(
          id,
          newStatus === "Completed" ? { status: newStatus, completedAt: new Date() } : { status: newStatus },
          session
        );

        await releaseResources(driverId, truckId, session);

        if (newStatus === "Completed") {
          await orderService.completeOrder(orderId, session);
        } else {
          await orderRepository.updateById(orderId, { status: "Cancelled" }, session);
        }
      });
    } else if (newStatus === "In Transit") {
      await deliveryRepository.updateById(id, { status: newStatus, startedAt: new Date() });
    } else {
      await deliveryRepository.updateById(id, { status: newStatus, ...extra });
    }

    await activityLogService.log(
      actor.id,
      "DELIVERY_STATUS_UPDATE",
      "Delivery",
      id,
      `Delivery status changed to "${newStatus}"`
    );

    if (newStatus === "In Transit") {
      const driverDoc = await driverRepository.findById(driverId);
      if (driverDoc) {
        await smsService.send({
          to: driverDoc.phone,
          message: "Your delivery is now marked as In Transit. Drive safely.",
          type: "StatusUpdate",
          deliveryId: id,
        });
      }
    }

    if (newStatus === "Completed") {
      const order = await orderRepository.findById(orderId);
      if (order) {
        await smsService.send({
          to: order.customerPhone,
          message: `Your order ${order.orderNumber} has been delivered. Thank you for your business.`,
          type: "DeliveryConfirmation",
          deliveryId: id,
        });
      }
    }

    return deliveryRepository.findByIdPopulated(id);
  },

  // Called by OrderService.cancelOrder when a Pending/Dispatched order with
  // an existing Delivery is cancelled - releases the driver/truck too. No
  // `actor` is threaded this deep; logged without a user reference.
  cancelForOrder: async (orderId: string, session: ClientSession) => {
    const delivery = await deliveryRepository.findByOrder(orderId);
    if (!delivery) return;

    await deliveryRepository.updateById(delivery._id.toString(), { status: "Cancelled" }, session);
    await releaseResources(delivery.driver.toString(), delivery.truck.toString(), session);

    await activityLogService.log(
      undefined,
      "DELIVERY_STATUS_UPDATE",
      "Delivery",
      delivery._id.toString(),
      "Delivery cancelled via order cancellation"
    );
  },
};
