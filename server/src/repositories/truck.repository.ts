import { Truck } from "@/db/models/truck.model.js";
import { omitUndefined } from "@/utils/omit-undefined.js";
import type { TruckStatus } from "@/constants/enums.js";
import type { ClientSession } from "mongoose";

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

export const truckRepository = {
  create: (data: CreateTruckInput) => Truck.create(data),

  findById: (id: string) => Truck.findById(id),

  findAll: (filter: { status?: TruckStatus } = {}) => Truck.find(omitUndefined(filter)),

  updateById: (id: string, data: UpdateTruckInput) =>
    Truck.findByIdAndUpdate(id, data, { returnDocument: "after" }),

  setStatus: (id: string, status: TruckStatus, session?: ClientSession) =>
    Truck.findByIdAndUpdate(id, { status }, { returnDocument: "after", session }),
};
