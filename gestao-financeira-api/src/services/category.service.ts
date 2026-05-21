import { prisma } from "../config/prisma";
import { CategoryInput, UpdateCategoryInput } from "../schemas/category.schema";

export async function listCategories() {
  return prisma.category.findMany({
    orderBy: [{ isIncome: "desc" }, { displayName: "asc" }]
  });
}

export async function createCategory(data: CategoryInput) {
  return prisma.category.create({
    data: {
      ...data,
      isDefault: false
    }
  });
}

export async function updateCategory(id: string, data: UpdateCategoryInput) {
  return prisma.category.update({
    where: { id },
    data
  });
}

export async function deleteCategory(id: string) {
  const category = await prisma.category.findUnique({ where: { id } });

  if (!category) {
    return { status: "not_found" as const };
  }

  if (category.isDefault) {
    return { status: "default_category" as const };
  }

  const transactions = await prisma.transaction.count({ where: { categoryId: id } });

  if (transactions > 0) {
    return { status: "category_in_use" as const };
  }

  await prisma.category.delete({ where: { id } });
  return { status: "deleted" as const };
}
