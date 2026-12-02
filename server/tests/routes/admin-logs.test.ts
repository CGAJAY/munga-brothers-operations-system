import { describe, it, expect } from "vitest";
import request from "supertest";
import { buildTestApp } from "../helpers/build-test-app.js";
import { createTestUser } from "../helpers/auth.js";
import { ROLES } from "@/constants/roles.js";

const app = buildTestApp();

describe("GET /api/v1/activity-logs", () => {
  it("lets an Admin list activity logs", async () => {
    const { cookie } = await createTestUser({ role: ROLES.ADMIN });

    const res = await request(app).get("/api/v1/activity-logs").set("Cookie", cookie);

    expect(res.status).toBe(200);
    expect(res.body.success).toBe(true);
    expect(Array.isArray(res.body.data)).toBe(true);
    // The login that produced `cookie` itself writes a LOGIN activity log.
    expect(res.body.data.length).toBeGreaterThan(0);
  });

  it("rejects a Manager", async () => {
    const { cookie } = await createTestUser({ role: ROLES.MANAGER });
    const res = await request(app).get("/api/v1/activity-logs").set("Cookie", cookie);
    expect(res.status).toBe(403);
  });
});

describe("GET /api/v1/sms-logs", () => {
  it("lets an Admin list sms logs (empty when none sent)", async () => {
    const { cookie } = await createTestUser({ role: ROLES.ADMIN });

    const res = await request(app).get("/api/v1/sms-logs").set("Cookie", cookie);

    expect(res.status).toBe(200);
    expect(res.body.data).toEqual([]);
  });

  it("rejects an unauthenticated request", async () => {
    const res = await request(app).get("/api/v1/sms-logs");
    expect(res.status).toBe(401);
  });
});
