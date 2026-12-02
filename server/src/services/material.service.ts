import { NotFoundError } from "@/errors/index.js";
import { materialRepository } from "@/repositories/material.repository.js";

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

export const materialService = {
  create: (data: CreateMaterialInput) => materialRepository.create(data),

  list: () => materialRepository.findAll(),

  getById: async (id: string) => {
    const material = await materialRepository.findById(id);
    if (!material) throw new NotFoundError("Material not found");
    return material;
  },

  update: async (id: string, data: UpdateMaterialInput) => {
    const material = await materialRepository.updateById(id, data);
    if (!material) throw new NotFoundError("Material not found");
    return material;
  },
};
