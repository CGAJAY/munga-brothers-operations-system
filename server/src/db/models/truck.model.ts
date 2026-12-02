import mongoose, { Schema, Document, Model } from "mongoose";
import { TRUCK_STATUSES, type TruckStatus } from "@/constants/enums.js";

export interface ITruck extends Document {
  registrationNumber: string;
  type?: string;
  capacityTonnes: number;
  status: TruckStatus;
  notes?: string;
  createdAt: Date;
  updatedAt: Date;
}

const truckSchema = new Schema<ITruck>(
  {
    registrationNumber: {
      type: String,
      required: true,
      unique: true,
      index: true,
      uppercase: true,
      trim: true,
    },

    type: { type: String, required: false },

    capacityTonnes: {
      type: Number,
      required: true,
      min: 0,
    },

    status: {
      type: String,
      enum: TRUCK_STATUSES,
      default: "Available",
    },

    notes: { type: String, required: false },
  },
  { timestamps: true }
);

export const Truck: Model<ITruck> =
  mongoose.models.Truck || mongoose.model<ITruck>("Truck", truckSchema);
