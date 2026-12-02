import { describe, it, expect } from "vitest";
import request from "supertest";
import { buildTestApp } from "../helpers/build-test-app.js";
import { createTestUser } from "../helpers/auth.js";
import { ROLES } from "@/constants/roles.js";

const app = buildTestApp();

describe("POST /api/v1/drivers", () => {
  it("creates a driver profile (no login credentials involved)", async () => {
    const { cookie } = await createTestUser({ role: ROLES.MANAGER });

    const res = await request(app).post("/api/v1/drivers").set("Cookie", cookie).send({
      firstName: "John",
      lastName: "Driver",
      phone: "0712345678",
      licenseNumber: "DL-001",
    });

    expect(res.status).toBe(201);
    expect(res.body.data.phone).toBe("0712345678");
    expect(res.body.data.pin).toBeUndefined();
  });

  it("rejects a duplicate phone number", async () => {
    const { cookie } = await createTestUser({ role: ROLES.ADMIN });

    await request(app).post("/api/v1/drivers").set("Cookie", cookie).send({
      firstName: "Jane",
      lastName: "Driver",
      phone: "0700111222",
      licenseNumber: "DL-002",
    });

    const res = await request(app).post("/api/v1/drivers").set("Cookie", cookie).send({
      firstName: "Someone",
      lastName: "Else",
      phone: "0700111222",
      licenseNumber: "DL-003",
    });

    expect(res.status).toBe(409);
  });

  it("rejects an unauthenticated request", async () => {
    const res = await request(app).post("/api/v1/drivers").send({});
    expect(res.status).toBe(401);
  });
});

describe("GET /api/v1/drivers", () => {
  it("lists drivers for Admin/Manager", async () => {
    const { cookie } = await createTestUser({ role: ROLES.ADMIN });

    const res = await request(app).get("/api/v1/drivers").set("Cookie", cookie);

    expect(res.status).toBe(200);
    expect(res.body.success).toBe(true);
    expect(Array.isArray(res.body.data)).toBe(true);
  });
});

describe("POST /api/v1/auth/login with a driver's phone", () => {
  it("rejects phone-based login - drivers have no login", async () => {
    const { cookie } = await createTestUser({ role: ROLES.ADMIN });

    await request(app).post("/api/v1/drivers").set("Cookie", cookie).send({
      firstName: "No",
      lastName: "Login",
      phone: "0799000111",
      licenseNumber: "DL-004",
    });

    const res = await request(app)
      .post("/api/v1/auth/login")
      .send({ email: "0799000111", password: "anything" });

    expect(res.status).toBe(400); // fails email validation - phone is not an email
  });
});
