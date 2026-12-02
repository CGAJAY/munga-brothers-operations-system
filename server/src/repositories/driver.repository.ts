import { Driver } from "@/db/models/driver.model.js";
import { omitUndefined } from "@/utils/omit-undefined.js";
import type { DriverStatus } from "@/constants/enums.js";
import type { ClientSession } from "mongoose";

interface CreateDriverInput {
  firstName: string;
  lastName: string;
  phone: string;
  licenseNumber: string;
  address?: string;
  notes?: string;
}

interface UpdateDriverInput {
  firstName?: string;
  lastName?: string;
  phone?: string;
  licenseNumber?: string;
  address?: string;
  notes?: string;
  status?: DriverStatus;
}

export const driverRepository = {
  create: (data: CreateDriverInput) => Driver.create(data),

  findById: (id: string) => Driver.findById(id),

  findByPhone: (phone: string) => Driver.findOne({ phone }),

  findAll: (filter: { status?: DriverStatus } = {}) => Driver.find(omitUndefined(filter)),

  updateById: (id: string, data: UpdateDriverInput) =>
    Driver.findByIdAndUpdate(id, data, { returnDocument: "after" }),

  setStatus: (id: string, status: DriverStatus, session?: ClientSession) =>
    Driver.findByIdAndUpdate(id, { status }, { returnDocument: "after", session }),
};
