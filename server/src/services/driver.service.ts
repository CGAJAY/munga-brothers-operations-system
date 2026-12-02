import { ConflictError, NotFoundError } from "@/errors/index.js";
import { driverRepository } from "@/repositories/driver.repository.js";
import type { DriverStatus } from "@/constants/enums.js";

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

export const driverService = {
  create: async (data: CreateDriverInput) => {
    const existing = await driverRepository.findByPhone(data.phone);
    if (existing) {
      throw new ConflictError("Phone number already in use", "phone");
    }

    return driverRepository.create(data);
  },

  list: (filter: { status?: DriverStatus } = {}) => driverRepository.findAll(filter),

  getById: async (id: string) => {
    const driver = await driverRepository.findById(id);
    if (!driver) throw new NotFoundError("Driver not found");
    return driver;
  },

  update: async (id: string, data: UpdateDriverInput) => {
    const driver = await driverRepository.updateById(id, data);
    if (!driver) throw new NotFoundError("Driver not found");
    return driver;
  },

  setStatus: async (id: string, status: DriverStatus) => {
    const driver = await driverRepository.setStatus(id, status);
    if (!driver) throw new NotFoundError("Driver not found");
    return driver;
  },

  // Used by DeliveryService before assigning a delivery - a driver must be
  // "Available" to be dispatched.
  assertAvailable: async (id: string) => {
    const driver = await driverRepository.findById(id);
    if (!driver) throw new NotFoundError("Driver not found");
    if (driver.status !== "Available") {
      throw new ConflictError("Driver is not available");
    }
    return driver;
  },
};
