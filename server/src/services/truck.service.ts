import { ConflictError, NotFoundError } from "@/errors/index.js";
import { truckRepository } from "@/repositories/truck.repository.js";
import type { TruckStatus } from "@/constants/enums.js";

interface CreateTruckInput {
  registrationNumber: string;
  type?: string;
  capacityTonnes: number;
  notes?: string;
}

interface UpdateTruckInput {
  registrationNumber?: string;
  type?: string;
  capacityTonnes?: number;
  notes?: string;
  status?: TruckStatus;
}

export const truckService = {
  create: (data: CreateTruckInput) => truckRepository.create(data),

  list: (filter: { status?: TruckStatus } = {}) => truckRepository.findAll(filter),

  getById: async (id: string) => {
    const truck = await truckRepository.findById(id);
    if (!truck) throw new NotFoundError("Truck not found");
    return truck;
  },

  update: async (id: string, data: UpdateTruckInput) => {
    const truck = await truckRepository.updateById(id, data);
    if (!truck) throw new NotFoundError("Truck not found");
    return truck;
  },

  setStatus: async (id: string, status: TruckStatus) => {
    const truck = await truckRepository.setStatus(id, status);
    if (!truck) throw new NotFoundError("Truck not found");
    return truck;
  },

  // Used by DeliveryService before assigning a delivery - a truck must be
  // "Available" to be dispatched.
  assertAvailable: async (id: string) => {
    const truck = await truckRepository.findById(id);
    if (!truck) throw new NotFoundError("Truck not found");
    if (truck.status !== "Available") {
      throw new ConflictError("Truck is not available");
    }
    return truck;
  },
};
