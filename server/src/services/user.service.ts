import { NotFoundError } from "@/errors/index.js";
import { userRepository } from "@/repositories/user.repository.js";
import type { Role } from "@/constants/roles.js";

interface UpdateUserInput {
  firstName?: string;
  lastName?: string;
  phone?: string;
  role?: Role;
  isActive?: boolean;
}

export const userService = {
  list: (filter: { role?: Role; isActive?: boolean } = {}) => userRepository.findAll(filter),

  getById: async (id: string) => {
    const user = await userRepository.findById(id);
    if (!user) throw new NotFoundError("User not found");
    return user;
  },

  update: async (id: string, data: UpdateUserInput) => {
    const user = await userRepository.updateById(id, data);
    if (!user) throw new NotFoundError("User not found");
    return user;
  },
};
