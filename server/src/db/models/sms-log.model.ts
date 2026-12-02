import mongoose, { Schema, Document, Model, Types } from "mongoose";
import { SMS_STATUSES, SMS_TYPES, type SmsStatus, type SmsType } from "@/constants/enums.js";

export interface ISmsLog extends Document {
  recipientPhone: string;
  message: string;
  status: SmsStatus;
  delivery?: Types.ObjectId;
  type: SmsType;
  createdAt: Date;
  updatedAt: Date;
}

const smsLogSchema = new Schema<ISmsLog>(
  {
    recipientPhone: { type: String, required: true, index: true },
    message: { type: String, required: true },

    status: {
      type: String,
      enum: SMS_STATUSES,
      required: true,
    },

    delivery: {
      type: Schema.Types.ObjectId,
      ref: "Delivery",
      required: false,
    },

    type: {
      type: String,
      enum: SMS_TYPES,
      required: true,
    },
  },
  { timestamps: true }
);

export const SmsLog: Model<ISmsLog> =
  mongoose.models.SmsLog || mongoose.model<ISmsLog>("SmsLog", smsLogSchema);
