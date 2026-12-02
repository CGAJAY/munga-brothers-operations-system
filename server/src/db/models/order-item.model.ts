import mongoose, { Schema, Document, Model, Types } from "mongoose";

export interface IOrderItem extends Document {
  order: Types.ObjectId;
  material: Types.ObjectId;
  quantity: number;
  subtotal: number;
}

const orderItemSchema = new Schema<IOrderItem>(
  {
    order: {
      type: Schema.Types.ObjectId,
      ref: "Order",
      required: true,
      index: true,
    },

    material: {
      type: Schema.Types.ObjectId,
      ref: "Material",
      required: true,
    },

    quantity: {
      type: Number,
      required: true,
      min: 0,
    },

    subtotal: {
      type: Number,
      required: true,
      min: 0,
    },
  },
  { timestamps: true }
);

export const OrderItem: Model<IOrderItem> =
  mongoose.models.OrderItem || mongoose.model<IOrderItem>("OrderItem", orderItemSchema);
