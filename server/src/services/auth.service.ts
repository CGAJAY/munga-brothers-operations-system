import { AuthError, ConflictError } from "@/errors/index.js";
import { userRepository } from "@/repositories/user.repository.js";
import { activityLogService } from "@/services/activity-log.service.js";
import { hashSecret, compareSecret } from "@/utils/password.js";
import { signToken } from "@/utils/jwt.js";
import type { Role } from "@/constants/roles.js";

interface RegisterInput {
  firstName: string;
  lastName: string;
  email: string;
  phone?: string;
  password: string;
  role: Role;
}

export const authService = {
  register: async (data: RegisterInput) => {
    const existing = await userRepository.findByEmail(data.email);
    if (existing) {
      throw new ConflictError("Email already in use", "email");
    }

    const password = await hashSecret(data.password);
    return userRepository.create({ ...data, password });
  },

  // Only Users (Admin/Manager) log in - Drivers have no login, they are
  // notified of assignments/status changes via SMS only (see README.md).
  login: async (email: string, password: string) => {
    const user = await userRepository.findByEmail(email, true);
    if (!user || !user.isActive) {
      throw new AuthError("Invalid credentials");
    }

    const isMatch = await compareSecret(password, user.password);
    if (!isMatch) {
      throw new AuthError("Invalid credentials");
    }

    const token = signToken({ id: user._id.toString(), role: user.role });
    const id = user._id.toString();
    await activityLogService.log(id, "LOGIN", "User", id, `${user.role} logged in`);
    return { account: user, token };
  },
};
