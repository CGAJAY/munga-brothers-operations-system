import { describe, it, expect } from "vitest";
import request from "supertest";
import { buildTestApp } from "../helpers/build-test-app.js";
import { createTestUser } from "../helpers/auth.js";
import { Material } from "@/db/models/material.model.js";
import { ROLES } from "@/constants/roles.js";

const app = buildTestApp();

describe("POST /api/v1/orders", () => {
  it("creates an order and computes totalAmount from items", async () => {
    const { cookie } = await createTestUser({ role: ROLES.MANAGER });
    const material = await Material.create({ name: "Sand", unitPrice: 1500, unit: "Tonnes" });

    const res = await request(app)
      .post("/api/v1/orders")
      .set("Cookie", cookie)
      .send({
        customerName: "Jane Doe",
        customerPhone: "0712345678",
        deliveryLocation: "Nairobi",
        items: [{ materialId: material._id.toString(), quantity: 3 }],
      });

    expect(res.status).toBe(201);
    expect(res.body.success).toBe(true);
    expect(res.body.data.totalAmount).toBe(4500);
    expect(res.body.data.status).toBe("Pending");
    expect(res.body.data.items).toHaveLength(1);
    expect(res.body.data.orderNumber).toBeTruthy();
  });

  it("rejects an order with no items", async () => {
    const { cookie } = await createTestUser({ role: ROLES.MANAGER });

    const res = await request(app)
      .post("/api/v1/orders")
      .set("Cookie", cookie)
      .send({
        customerName: "Jane Doe",
        customerPhone: "0712345678",
        deliveryLocation: "Nairobi",
        items: [],
      });

    expect(res.status).toBe(400);
    expect(res.body.success).toBe(false);
  });

  it("rejects an unauthenticated request", async () => {
    const res = await request(app).post("/api/v1/orders").send({});
    expect(res.status).toBe(401);
    expect(res.body.success).toBe(false);
  });
});

describe("GET /api/v1/orders", () => {
  it("lists all orders with no filter, and filters by status", async () => {
    const { cookie } = await createTestUser({ role: ROLES.ADMIN });
    const material = await Material.create({ name: "Hardcore", unitPrice: 700 });

    const createRes = await request(app)
      .post("/api/v1/orders")
      .set("Cookie", cookie)
      .send({
        customerName: "Filter Test",
        customerPhone: "0799888777",
        deliveryLocation: "Eldoret",
        items: [{ materialId: material._id.toString(), quantity: 1 }],
      });

    const unfiltered = await request(app).get("/api/v1/orders").set("Cookie", cookie);
    expect(unfiltered.status).toBe(200);
    expect(unfiltered.body.data.length).toBeGreaterThan(0);

    const pending = await request(app)
      .get("/api/v1/orders")
      .query({ status: "Pending" })
      .set("Cookie", cookie);
    expect(pending.status).toBe(200);
    expect(pending.body.data.some((o: { _id: string }) => o._id === createRes.body.data._id)).toBe(
      true
    );

    const cancelled = await request(app)
      .get("/api/v1/orders")
      .query({ status: "Cancelled" })
      .set("Cookie", cookie);
    expect(cancelled.body.data).toEqual([]);
  });
});

describe("PATCH /api/v1/orders/:id/cancel", () => {
  it("cancels a pending order", async () => {
    const { cookie } = await createTestUser({ role: ROLES.ADMIN });
    const material = await Material.create({ name: "Cement", unitPrice: 800 });

    const createRes = await request(app)
      .post("/api/v1/orders")
      .set("Cookie", cookie)
      .send({
        customerName: "Bob",
        customerPhone: "0711000111",
        deliveryLocation: "Mombasa",
        items: [{ materialId: material._id.toString(), quantity: 2 }],
      });

    const res = await request(app)
      .patch(`/api/v1/orders/${createRes.body.data._id}/cancel`)
      .set("Cookie", cookie);

    expect(res.status).toBe(200);
    expect(res.body.data.status).toBe("Cancelled");
  });

  it("refuses to cancel an already-completed order", async () => {
    const { cookie } = await createTestUser({ role: ROLES.ADMIN });
    const material = await Material.create({ name: "Hardcore", unitPrice: 600 });

    const createRes = await request(app)
      .post("/api/v1/orders")
      .set("Cookie", cookie)
      .send({
        customerName: "Alice",
        customerPhone: "0722000333",
        deliveryLocation: "Kisumu",
        items: [{ materialId: material._id.toString(), quantity: 1 }],
      });

    await request(app)
      .patch(`/api/v1/orders/${createRes.body.data._id}/cancel`)
      .set("Cookie", cookie);

    const secondAttempt = await request(app)
      .patch(`/api/v1/orders/${createRes.body.data._id}/cancel`)
      .set("Cookie", cookie);

    expect(secondAttempt.status).toBe(409);
  });
});
