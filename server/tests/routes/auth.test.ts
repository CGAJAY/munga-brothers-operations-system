import { describe, it, expect } from "vitest";
import request from "supertest";
import { buildTestApp } from "../helpers/build-test-app.js";
import { createTestUser } from "../helpers/auth.js";
import { ROLES } from "@/constants/roles.js";

const app = buildTestApp();

describe("POST /api/v1/auth/login", () => {
  it("logs in a valid user and sets an auth cookie", async () => {
    const { email, password } = await createTestUser({ role: ROLES.MANAGER });

    const res = await request(app)
      .post("/api/v1/auth/login")
      .send({ email, password });

    expect(res.status).toBe(200);
    expect(res.body.success).toBe(true);
    expect(res.body.data.password).toBeUndefined();
    expect(res.headers["set-cookie"]).toBeDefined();
  });

  it("rejects invalid credentials", async () => {
    const { email } = await createTestUser();

    const res = await request(app)
      .post("/api/v1/auth/login")
      .send({ email, password: "wrong-password" });

    expect(res.status).toBe(401);
    expect(res.body.success).toBe(false);
  });
});

describe("GET /api/v1/auth/me", () => {
  it("returns the authenticated user", async () => {
    const { cookie, role } = await createTestUser({ role: ROLES.ADMIN });

    const res = await request(app).get("/api/v1/auth/me").set("Cookie", cookie);

    expect(res.status).toBe(200);
    expect(res.body.data.role).toBe(role);
  });

  it("rejects an unauthenticated request", async () => {
    const res = await request(app).get("/api/v1/auth/me");

    expect(res.status).toBe(401);
    expect(res.body.success).toBe(false);
  });
});

describe("POST /api/v1/auth/register", () => {
  it("allows an Admin to create a new Manager user", async () => {
    const { cookie } = await createTestUser({ role: ROLES.ADMIN });

    const res = await request(app)
      .post("/api/v1/auth/register")
      .set("Cookie", cookie)
      .send({
        firstName: "New",
        lastName: "Manager",
        email: "new.manager@example.com",
        password: "password123",
        role: ROLES.MANAGER,
      });

    expect(res.status).toBe(201);
    expect(res.body.data.email).toBe("new.manager@example.com");
    expect(res.body.data.password).toBeUndefined();
  });

  it("rejects a Manager trying to register a new user", async () => {
    const { cookie } = await createTestUser({ role: ROLES.MANAGER });

    const res = await request(app)
      .post("/api/v1/auth/register")
      .set("Cookie", cookie)
      .send({
        firstName: "New",
        lastName: "Manager",
        email: "blocked@example.com",
        password: "password123",
        role: ROLES.MANAGER,
      });

    expect(res.status).toBe(403);
  });
});
