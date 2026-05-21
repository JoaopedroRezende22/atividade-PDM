import { z } from "zod";

export const categorySchema = z.object({
  name: z.string().min(2).max(50).regex(/^[a-z0-9_-]+$/),
  displayName: z.string().min(2).max(80),
  icon: z.string().min(1).max(40),
  background: z.string().regex(/^#([A-Fa-f0-9]{6}|[A-Fa-f0-9]{3})$/),
  isIncome: z.boolean().default(false)
});

export const updateCategorySchema = categorySchema.partial().refine(
  (data) => Object.keys(data).length > 0,
  { message: "Informe ao menos um campo para atualizar." }
);

export type CategoryInput = z.infer<typeof categorySchema>;
export type UpdateCategoryInput = z.infer<typeof updateCategorySchema>;
