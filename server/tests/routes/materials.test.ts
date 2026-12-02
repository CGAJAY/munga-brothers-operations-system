import { describe, it, expect } from "vitest";
import request from "supertest";
import { buildTestApp } from "../helpers/build-test-app.js";
import { createTestUser } from "../helpers/auth.js";
import { ROLES } from "@/constants/roles.js";

const app = buildTestApp();

describe("POST /api/v1/materials", () => {
  it("creates a material with a default unit", async () => {
    const { cookie } = await createTestUser({ role: ROLES.MANAGER });

    const res = await request(app).post("/api/v1/materials").set("Cookie", cookie).send({
      name: "Sand",
      category: "Aggregate",
      unitPrice: 1500,
    });

    expect(res.status).toBe(201);
    expect(res.body.data.unit).toBe("Tonnes");
  });

  it("rejects an unauthenticated request", async () => {
    const res = await request(app).post("/api/v1/materials").send({});
    expect(res.status).toBe(401);
  });
});

describe("GET /api/v1/materials", () => {
  it("lists materials", async () => {
    const { cookie } = await createTestUser({ role: ROLES.ADMIN });

    await request(app).post("/api/v1/materials").set("Cookie", cookie).send({
      name: "Ballast",
      unitPrice: 1200,
    });

    const res = await request(app).get("/api/v1/materials").set("Cookie", cookie);

    expect(res.status).toBe(200);
    expect(res.body.data.length).toBeGreaterThan(0);
  });
});
