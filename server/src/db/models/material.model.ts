import mongoose, { Schema, Document, Model } from "mongoose";

export interface IMaterial extends Document {
  name: string;
  category?: string;
  unitPrice: number;
  unit: string;
  description?: string;
  createdAt: Date;
  updatedAt: Date;
}

const materialSchema = new Schema<IMaterial>(
  {
    name: { type: String, required: true, trim: true, index: true },
    category: { type: String, required: false },

    unitPrice: {
      type: Number,
      required: true,
      min: 0,
    },

    unit: { type: String, default: "Tonnes" },
    description: { type: String, required: false },
  },
  { timestamps: true }
);

export const Material: Model<IMaterial> =
  mongoose.models.Material || mongoose.model<IMaterial>("Material", materialSchema);
