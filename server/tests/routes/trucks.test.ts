import { describe, it, expect } from "vitest";
import request from "supertest";
import { buildTestApp } from "../helpers/build-test-app.js";
import { createTestUser } from "../helpers/auth.js";
import { ROLES } from "@/constants/roles.js";

const app = buildTestApp();

describe("POST /api/v1/trucks", () => {
  it("creates a truck", async () => {
    const { cookie } = await createTestUser({ role: ROLES.MANAGER });

    const res = await request(app).post("/api/v1/trucks").set("Cookie", cookie).send({
      registrationNumber: "kda 123a",
      type: "Flatbed",
      capacityTonnes: 10,
    });

    expect(res.status).toBe(201);
    expect(res.body.data.registrationNumber).toBe("KDA 123A");
    expect(res.body.data.status).toBe("Available");
  });

  it("rejects a duplicate registration number", async () => {
    const { cookie } = await createTestUser({ role: ROLES.MANAGER });

    await request(app).post("/api/v1/trucks").set("Cookie", cookie).send({
      registrationNumber: "KDB 456B",
      capacityTonnes: 5,
    });

    const res = await request(app).post("/api/v1/trucks").set("Cookie", cookie).send({
      registrationNumber: "KDB 456B",
      capacityTonnes: 7,
    });

    expect(res.status).toBe(409);
    expect(res.body.success).toBe(false);
  });

  it("rejects an unauthenticated request", async () => {
    const res = await request(app).post("/api/v1/trucks").send({});
    expect(res.status).toBe(401);
  });
});

describe("PATCH /api/v1/trucks/:id", () => {
  it("updates truck status", async () => {
    const { cookie } = await createTestUser({ role: ROLES.ADMIN });

    const createRes = await request(app).post("/api/v1/trucks").set("Cookie", cookie).send({
      registrationNumber: "KDC 789C",
      capacityTonnes: 8,
    });

    const res = await request(app)
      .patch(`/api/v1/trucks/${createRes.body.data._id}`)
      .set("Cookie", cookie)
      .send({ status: "Maintenance" });

    expect(res.status).toBe(200);
    expect(res.body.data.status).toBe("Maintenance");
  });
});
