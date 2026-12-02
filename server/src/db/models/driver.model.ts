import mongoose, { Schema, Document, Model } from "mongoose";
import { DRIVER_STATUSES, type DriverStatus } from "@/constants/enums.js";

export interface IDriver extends Document {
  firstName: string;
  lastName: string;
  phone: string;
  licenseNumber: string;
  status: DriverStatus;
  address?: string;
  notes?: string;
  createdAt: Date;
  updatedAt: Date;
}

const driverSchema = new Schema<IDriver>(
  {
    firstName: { type: String, required: true, trim: true },
    lastName: { type: String, required: true, trim: true },

    phone: {
      type: String,
      required: true,
      unique: true,
      index: true,
    },

    licenseNumber: {
      type: String,
      required: true,
      index: true,
    },

    status: {
      type: String,
      enum: DRIVER_STATUSES,
      default: "Available",
    },

    address: { type: String, required: false },
    notes: { type: String, required: false },
  },
  { timestamps: true }
);

export const Driver: Model<IDriver> =
  mongoose.models.Driver || mongoose.model<IDriver>("Driver", driverSchema);
