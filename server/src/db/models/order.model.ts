import mongoose, { Schema, Document, Model, Types } from "mongoose";
import { ORDER_STATUSES, type OrderStatus } from "@/constants/enums.js";

export interface IOrder extends Document {
  orderNumber: string;
  customerName: string;
  customerPhone: string;
  deliveryLocation: string;
  totalAmount: number;
  status: OrderStatus;
  notes?: string;
  createdBy: Types.ObjectId;
  createdAt: Date;
  updatedAt: Date;
}

const orderSchema = new Schema<IOrder>(
  {
    orderNumber: {
      type: String,
      required: true,
      unique: true,
      index: true,
    },

    customerName: { type: String, required: true, trim: true },

    customerPhone: {
      type: String,
      required: true,
      index: true,
    },

    deliveryLocation: { type: String, required: true },

    totalAmount: {
      type: Number,
      required: true,
      min: 0,
    },

    status: {
      type: String,
      enum: ORDER_STATUSES,
      default: "Pending",
      index: true,
    },

    notes: { type: String, required: false },

    createdBy: {
      type: Schema.Types.ObjectId,
      ref: "User",
      required: true,
    },
  },
  {
    timestamps: true,
    toJSON: { virtuals: true },
  }
);

orderSchema.index({ createdAt: -1 });

// Order items reference their Order, not the other way round - this virtual
// lets `Order.findById(id).populate("items")` read them back as if Order
// owned the array.
orderSchema.virtual("items", {
  ref: "OrderItem",
  localField: "_id",
  foreignField: "order",
});

export const Order: Model<IOrder> =
  mongoose.models.Order || mongoose.model<IOrder>("Order", orderSchema);
