import request from "supertest";
import { buildTestApp } from "./build-test-app.js";
import { User } from "@/db/models/user.model.js";
import { hashSecret } from "@/utils/password.js";
import { ROLES, type Role } from "@/constants/roles.js";

interface TestUserOptions {
  role?: Role;
  email?: string;
  password?: string;
}

let counter = 0;

// Inserts a User directly via the model (admin-creates-user is already
// covered by auth.test.ts itself), then logs in through the real
// POST /auth/login route to get a genuine session cookie - this exercises
// the real login path rather than hand-crafting a JWT.
export const createTestUser = async (options: TestUserOptions = {}) => {
  counter += 1;
  const email = options.email ?? `user${counter}@example.com`;
  const password = options.password ?? "password123";
  const role = options.role ?? ROLES.MANAGER;

  await User.create({
    firstName: "Test",
    lastName: "User",
    email,
    password: await hashSecret(password),
    role,
    isActive: true,
  });

  const app = buildTestApp();
  const loginRes = await request(app).post("/api/v1/auth/login").send({ email, password });

  return { email, password, role, cookie: loginRes.headers["set-cookie"] };
};
