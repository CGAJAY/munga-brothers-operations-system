import mongoose, { Schema, Document, Model, Types } from "mongoose";
import { DELIVERY_STATUSES, type DeliveryStatus } from "@/constants/enums.js";

export interface IDelivery extends Document {
  order: Types.ObjectId;
  driver: Types.ObjectId;
  truck: Types.ObjectId;
  status: DeliveryStatus;
  assignedAt?: Date;
  startedAt?: Date;
  completedAt?: Date;
  proofOfDelivery?: string;
  notes?: string;
  createdAt: Date;
  updatedAt: Date;
}

const deliverySchema = new Schema<IDelivery>(
  {
    order: {
      type: Schema.Types.ObjectId,
      ref: "Order",
      required: true,
      unique: true, // enforces the 1:1 Order<->Delivery MVP relationship
      index: true,
    },

    driver: {
      type: Schema.Types.ObjectId,
      ref: "Driver",
      required: true,
      index: true,
    },

    truck: {
      type: Schema.Types.ObjectId,
      ref: "Truck",
      required: true,
      index: true,
    },

    status: {
      type: String,
      enum: DELIVERY_STATUSES,
      default: "Pending",
      index: true,
    },

    assignedAt: { type: Date, required: false },
    startedAt: { type: Date, required: false },
    completedAt: { type: Date, required: false },
    proofOfDelivery: { type: String, required: false },
    notes: { type: String, required: false },
  },
  { timestamps: true }
);

export const Delivery: Model<IDelivery> =
  mongoose.models.Delivery || mongoose.model<IDelivery>("Delivery", deliverySchema);
