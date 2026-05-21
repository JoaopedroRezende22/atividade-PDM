import { Router } from "express";
import { validate } from "../middlewares/validate";
import { categorySchema, updateCategorySchema } from "../schemas/category.schema";
import { createCategory, deleteCategory, listCategories, updateCategory } from "../services/category.service";
import { isPrismaError } from "../utils/prisma-error";

export const categoryRoutes = Router();

categoryRoutes.get("/", async (_request, response) => {
  const categories = await listCategories();
  return response.json(categories);
});

categoryRoutes.post("/", validate(categorySchema), async (request, response) => {
  try {
    const category = await createCategory(request.body);
    return response.status(201).json(category);
  } catch (error) {
    if (isPrismaError(error, "P2002")) {
      return response.status(409).json({ error: "Categoria ja cadastrada." });
    }

    throw error;
  }
});

categoryRoutes.put("/:id", validate(updateCategorySchema), async (request, response) => {
  try {
    const category = await updateCategory(request.params.id, request.body);
    return response.json(category);
  } catch (error) {
    if (isPrismaError(error, "P2025")) {
      return response.status(404).json({ error: "Categoria nao encontrada." });
    }

    if (isPrismaError(error, "P2002")) {
      return response.status(409).json({ error: "Categoria ja cadastrada." });
    }

    throw error;
  }
});

categoryRoutes.delete("/:id", async (request, response) => {
  const result = await deleteCategory(request.params.id);

  if (result.status === "not_found") {
    return response.status(404).json({ error: "Categoria nao encontrada." });
  }

  if (result.status === "default_category") {
    return response.status(409).json({ error: "Categorias padrao nao podem ser excluidas." });
  }

  if (result.status === "category_in_use") {
    return response.status(409).json({ error: "Categoria possui transacoes vinculadas." });
  }

  return response.status(204).send();
});
