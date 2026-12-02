import { Router } from "express";
import { authRoutes } from "./auth.routes.js";
import { userRoutes } from "./user.routes.js";
import { driverRoutes } from "./driver.routes.js";
import { truckRoutes } from "./truck.routes.js";
import { materialRoutes } from "./material.routes.js";
import { orderRoutes } from "./order.routes.js";
import { deliveryRoutes } from "./delivery.routes.js";
import { smsLogRoutes } from "./sms-log.routes.js";
import { activityLogRoutes } from "./activity-log.routes.js";

export const router = Router();

router.use("/auth", authRoutes);
router.use("/users", userRoutes);
router.use("/drivers", driverRoutes);
router.use("/trucks", truckRoutes);
router.use("/materials", materialRoutes);
router.use("/orders", orderRoutes);
router.use("/deliveries", deliveryRoutes);
router.use("/sms-logs", smsLogRoutes);
router.use("/activity-logs", activityLogRoutes);
