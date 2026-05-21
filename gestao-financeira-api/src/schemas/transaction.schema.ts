import { z } from "zod";

export const transactionSchema = z.object({
  description: z.string().min(2).max(120),
  value: z.coerce.number().positive(),
  date: z.coerce.date(),
  categoryId: z.string().uuid()
});

export const updateTransactionSchema = transactionSchema.partial().refine(
  (data) => Object.keys(data).length > 0,
  { message: "Informe ao menos um campo para atualizar." }
);

export type TransactionInput = z.infer<typeof transactionSchema>;
export type UpdateTransactionInput = z.infer<typeof updateTransactionSchema>;
