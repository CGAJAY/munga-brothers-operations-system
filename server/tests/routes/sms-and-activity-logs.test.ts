import { describe, it, expect } from "vitest";
import request from "supertest";
import { buildTestApp } from "../helpers/build-test-app.js";
import { createTestUser } from "../helpers/auth.js";
import { Material } from "@/db/models/material.model.js";
import { SmsLog } from "@/db/models/sms-log.model.js";
import { ActivityLog } from "@/db/models/activity-log.model.js";
import { ROLES } from "@/constants/roles.js";

const app = buildTestApp();

describe("SMS + activity logging side effects", () => {
  it("writes an ActivityLog entry for login and order creation", async () => {
    const { cookie } = await createTestUser({ role: ROLES.MANAGER });
    const material = await Material.create({ name: "Sand", unitPrice: 1000 });

    await request(app)
      .post("/api/v1/orders")
      .set("Cookie", cookie)
      .send({
        customerName: "Jane",
        customerPhone: "0700999888",
        deliveryLocation: "Thika",
        items: [{ materialId: material._id.toString(), quantity: 1 }],
      });

    const loginLogs = await ActivityLog.find({ action: "LOGIN" });
    const orderLogs = await ActivityLog.find({ action: "CREATE_ORDER" });

    expect(loginLogs.length).toBeGreaterThan(0);
    expect(orderLogs.length).toBe(1);
  });

  it("writes a Sent SmsLog entry when a delivery is assigned", async () => {
    const { cookie } = await createTestUser({ role: ROLES.ADMIN });
    const material = await Material.create({ name: "Ballast", unitPrice: 900 });

    const orderRes = await request(app)
      .post("/api/v1/orders")
      .set("Cookie", cookie)
      .send({
        customerName: "Bob",
        customerPhone: "0700777666",
        deliveryLocation: "Ruiru",
        items: [{ materialId: material._id.toString(), quantity: 2 }],
      });

    const driverRes = await request(app).post("/api/v1/drivers").set("Cookie", cookie).send({
      firstName: "Sam",
      lastName: "Driver",
      phone: "0788888888",
      licenseNumber: "LIC-SMS",
    });

    const truckRes = await request(app).post("/api/v1/trucks").set("Cookie", cookie).send({
      registrationNumber: "KHH 999H",
      capacityTonnes: 6,
    });

    await request(app)
      .post("/api/v1/deliveries/assign")
      .set("Cookie", cookie)
      .send({
        orderId: orderRes.body.data._id,
        driverId: driverRes.body.data._id,
        truckId: truckRes.body.data._id,
      });

    const smsLogs = await SmsLog.find({ recipientPhone: "0788888888", type: "Assignment" });
    expect(smsLogs).toHaveLength(1);
    expect(smsLogs[0].status).toBe("Sent");

    const assignLogs = await ActivityLog.find({ action: "ASSIGN_DRIVER" });
    expect(assignLogs.length).toBeGreaterThan(0);
  });
});
