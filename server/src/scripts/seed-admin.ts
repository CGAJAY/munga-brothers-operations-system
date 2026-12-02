// Bootstraps the first Admin user. POST /auth/register requires an existing
// Admin (per API_REFERENCE.md), so a brand-new database has no way to create
// its first account without this. Run via: npm run seed:admin
import { connectDB } from "@/db/index.js";
import { ROLES } from "@/constants/roles.js";
import { userRepository } from "@/repositories/user.repository.js";
import { hashSecret } from "@/utils/password.js";
import mongoose from "mongoose";

const email = process.env.ADMIN_EMAIL;
const password = process.env.ADMIN_PASSWORD;
const firstName = process.env.ADMIN_FIRST_NAME ?? "Admin";
const lastName = process.env.ADMIN_LAST_NAME ?? "User";

const run = async () => {
  if (!email || !password) {
    console.error("ADMIN_EMAIL and ADMIN_PASSWORD env vars are required to seed an admin.");
    process.exit(1);
  }

  await connectDB();

  const existing = await userRepository.findByEmail(email);
  if (existing) {
    console.log(`A user with email ${email} already exists - nothing to do.`);
    await mongoose.disconnect();
    return;
  }

  await userRepository.create({
    firstName,
    lastName,
    email,
    password: await hashSecret(password),
    role: ROLES.ADMIN,
  });

  console.log(`Admin user created: ${email}`);
  await mongoose.disconnect();
};

run().catch((err) => {
  console.error("Failed to seed admin:", err);
  process.exit(1);
});
