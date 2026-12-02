import { User } from "@/db/models/user.model.js";
import type { Role } from "@/constants/roles.js";

interface CreateUserInput {
  firstName: string;
  lastName: string;
  email: string;
  phone?: string;
  password: string;
  role: Role;
}

interface UpdateUserInput {
  firstName?: string;
  lastName?: string;
  phone?: string;
  role?: Role;
  isActive?: boolean;
}

interface UserFilter {
  role?: Role;
  isActive?: boolean;
}

export const userRepository = {
  create: (data: CreateUserInput) => User.create(data),

  findById: (id: string) => User.findById(id),

  findByEmail: (email: string, withPassword = false) => {
    const query = User.findOne({ email: email.toLowerCase() });
    return withPassword ? query.select("+password") : query;
  },

  findAll: (filter: UserFilter = {}) => User.find(filter),

  updateById: (id: string, data: UpdateUserInput) =>
    User.findByIdAndUpdate(id, data, { returnDocument: "after" }),
};
