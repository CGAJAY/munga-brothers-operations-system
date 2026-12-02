export const ORDER_STATUSES = ["Pending", "Dispatched", "Completed", "Cancelled"] as const;
export type OrderStatus = (typeof ORDER_STATUSES)[number];

export const DELIVERY_STATUSES = [
  "Pending",
  "Assigned",
  "In Transit",
  "Delivered",
  "Completed",
  "Cancelled",
] as const;
export type DeliveryStatus = (typeof DELIVERY_STATUSES)[number];

export const DRIVER_STATUSES = ["Available", "Busy", "Offline"] as const;
export type DriverStatus = (typeof DRIVER_STATUSES)[number];

export const TRUCK_STATUSES = ["Available", "In Use", "Maintenance"] as const;
export type TruckStatus = (typeof TRUCK_STATUSES)[number];

export const SMS_STATUSES = ["Sent", "Delivered", "Failed"] as const;
export type SmsStatus = (typeof SMS_STATUSES)[number];

export const SMS_TYPES = ["Assignment", "StatusUpdate", "DeliveryConfirmation"] as const;
export type SmsType = (typeof SMS_TYPES)[number];

// Deliveries that occupy a driver/truck's single "active delivery" slot.
export const ACTIVE_DELIVERY_STATUSES: DeliveryStatus[] = ["Assigned", "In Transit", "Delivered"];
