import { Material } from "@/db/models/material.model.js";

interface CreateMaterialInput {
  name: string;
  category?: string;
  unitPrice: number;
  unit?: string;
  description?: string;
}

interface UpdateMaterialInput {
  name?: string;
  category?: string;
  unitPrice?: number;
  unit?: string;
  description?: string;
}

export const materialRepository = {
  create: (data: CreateMaterialInput) => Material.create(data),

  findById: (id: string) => Material.findById(id),

  findAll: () => Material.find(),

  updateById: (id: string, data: UpdateMaterialInput) =>
    Material.findByIdAndUpdate(id, data, { returnDocument: "after" }),
};
