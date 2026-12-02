import { describe, it, expect } from "vitest";
import request from "supertest";
import { buildTestApp } from "../helpers/build-test-app.js";
import { createTestUser } from "../helpers/auth.js";
import { Material } from "@/db/models/material.model.js";
import { ROLES } from "@/constants/roles.js";

const app = buildTestApp();

const createOrder = async (cookie: string[]) => {
  const material = await Material.create({ name: "Sand", unitPrice: 1000 });
  const res = await request(app)
    .post("/api/v1/orders")
    .set("Cookie", cookie)
    .send({
      customerName: "Customer",
      customerPhone: "0700000000",
      deliveryLocation: "Nairobi",
      items: [{ materialId: material._id.toString(), quantity: 1 }],
    });
  return res.body.data;
};

const createDriver = async (cookie: string[], phone: string) => {
  const res = await request(app).post("/api/v1/drivers").set("Cookie", cookie).send({
    firstName: "D",
    lastName: "River",
    phone,
    licenseNumber: `LIC-${phone}`,
  });
  return res.body.data;
};

const createTruck = async (cookie: string[], registrationNumber: string) => {
  const res = await request(app).post("/api/v1/trucks").set("Cookie", cookie).send({
    registrationNumber,
    capacityTonnes: 5,
  });
  return res.body.data;
};

describe("POST /api/v1/deliveries/assign", () => {
  it("assigns a delivery and dispatches the order", async () => {
    const { cookie } = await createTestUser({ role: ROLES.MANAGER });
    const order = await createOrder(cookie);
    const driver = await createDriver(cookie, "0711111111");
    const truck = await createTruck(cookie, "KAA 111A");

    const res = await request(app)
      .post("/api/v1/deliveries/assign")
      .set("Cookie", cookie)
      .send({ orderId: order._id, driverId: driver._id, truckId: truck._id });

    expect(res.status).toBe(201);
    expect(res.body.data.status).toBe("Assigned");

    const orderRes = await request(app).get(`/api/v1/orders/${order._id}`).set("Cookie", cookie);
    expect(orderRes.body.data.status).toBe("Dispatched");

    const driverRes = await request(app).get(`/api/v1/drivers/${driver._id}`).set("Cookie", cookie);
    expect(driverRes.body.data.status).toBe("Busy");

    const truckRes = await request(app).get(`/api/v1/trucks/${truck._id}`).set("Cookie", cookie);
    expect(truckRes.body.data.status).toBe("In Use");
  });

  it("rejects assigning a driver who already has an active delivery", async () => {
    const { cookie } = await createTestUser({ role: ROLES.ADMIN });
    const driver = await createDriver(cookie, "0722222222");
    const truck1 = await createTruck(cookie, "KBB 222B");
    const truck2 = await createTruck(cookie, "KCC 333C");
    const order1 = await createOrder(cookie);
    const order2 = await createOrder(cookie);

    const first = await request(app)
      .post("/api/v1/deliveries/assign")
      .set("Cookie", cookie)
      .send({ orderId: order1._id, driverId: driver._id, truckId: truck1._id });
    expect(first.status).toBe(201);

    const second = await request(app)
      .post("/api/v1/deliveries/assign")
      .set("Cookie", cookie)
      .send({ orderId: order2._id, driverId: driver._id, truckId: truck2._id });

    expect(second.status).toBe(409);
  });

  it("rejects an unauthenticated request", async () => {
    const res = await request(app).post("/api/v1/deliveries/assign").send({});
    expect(res.status).toBe(401);
  });
});

describe("PATCH /api/v1/deliveries/:id/status", () => {
  it("lets a Manager progress and complete a delivery on the driver's behalf", async () => {
    const { cookie } = await createTestUser({ role: ROLES.MANAGER });
    const order = await createOrder(cookie);
    const driver = await createDriver(cookie, "0733333333");
    const truck = await createTruck(cookie, "KDD 444D");

    const assignRes = await request(app)
      .post("/api/v1/deliveries/assign")
      .set("Cookie", cookie)
      .send({ orderId: order._id, driverId: driver._id, truckId: truck._id });
    const deliveryId = assignRes.body.data._id;

    const transit = await request(app)
      .patch(`/api/v1/deliveries/${deliveryId}/status`)
      .set("Cookie", cookie)
      .send({ status: "In Transit" });
    expect(transit.status).toBe(200);
    expect(transit.body.data.status).toBe("In Transit");

    const delivered = await request(app)
      .patch(`/api/v1/deliveries/${deliveryId}/status`)
      .set("Cookie", cookie)
      .send({ status: "Delivered" });
    expect(delivered.status).toBe(200);

    const completed = await request(app)
      .patch(`/api/v1/deliveries/${deliveryId}/status`)
      .set("Cookie", cookie)
      .send({ status: "Completed" });
    expect(completed.status).toBe(200);
    expect(completed.body.data.status).toBe("Completed");

    const orderRes = await request(app).get(`/api/v1/orders/${order._id}`).set("Cookie", cookie);
    expect(orderRes.body.data.status).toBe("Completed");

    const driverRes = await request(app).get(`/api/v1/drivers/${driver._id}`).set("Cookie", cookie);
    expect(driverRes.body.data.status).toBe("Available");

    const truckRes = await request(app).get(`/api/v1/trucks/${truck._id}`).set("Cookie", cookie);
    expect(truckRes.body.data.status).toBe("Available");
  });

  it("rejects an illegal transition (e.g. Assigned straight to Completed)", async () => {
    const { cookie } = await createTestUser({ role: ROLES.ADMIN });
    const order = await createOrder(cookie);
    const driver = await createDriver(cookie, "0744444444");
    const truck = await createTruck(cookie, "KEE 555E");

    const assignRes = await request(app)
      .post("/api/v1/deliveries/assign")
      .set("Cookie", cookie)
      .send({ orderId: order._id, driverId: driver._id, truckId: truck._id });

    const res = await request(app)
      .patch(`/api/v1/deliveries/${assignRes.body.data._id}/status`)
      .set("Cookie", cookie)
      .send({ status: "Completed" });

    expect(res.status).toBe(409);
  });

  it("rejects a Manager without authentication", async () => {
    const res = await request(app).patch("/api/v1/deliveries/000000000000000000000000/status").send({
      status: "In Transit",
    });
    expect(res.status).toBe(401);
  });
});

describe("PATCH /api/v1/orders/:id/cancel with an active delivery", () => {
  it("cancels the delivery and releases the driver/truck", async () => {
    const { cookie } = await createTestUser({ role: ROLES.ADMIN });
    const order = await createOrder(cookie);
    const driver = await createDriver(cookie, "0777777777");
    const truck = await createTruck(cookie, "KGG 777G");

    await request(app)
      .post("/api/v1/deliveries/assign")
      .set("Cookie", cookie)
      .send({ orderId: order._id, driverId: driver._id, truckId: truck._id });

    const cancelRes = await request(app)
      .patch(`/api/v1/orders/${order._id}/cancel`)
      .set("Cookie", cookie);
    expect(cancelRes.status).toBe(200);
    expect(cancelRes.body.data.status).toBe("Cancelled");

    const driverRes = await request(app).get(`/api/v1/drivers/${driver._id}`).set("Cookie", cookie);
    expect(driverRes.body.data.status).toBe("Available");

    const truckRes = await request(app).get(`/api/v1/trucks/${truck._id}`).set("Cookie", cookie);
    expect(truckRes.body.data.status).toBe("Available");
  });
});
