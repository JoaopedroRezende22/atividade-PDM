import { Router } from "express";
import { validate } from "../middlewares/validate";
import { transactionSchema, updateTransactionSchema } from "../schemas/transaction.schema";
import {
  createTransaction,
  deleteTransaction,
  listTransactions,
  updateTransaction
} from "../services/transaction.service";
import { isPrismaError } from "../utils/prisma-error";

export const transactionRoutes = Router();

transactionRoutes.get("/", async (request, response) => {
  const month = request.query.month ? Number(request.query.month) : undefined;
  const year = request.query.year ? Number(request.query.year) : undefined;
  const transactions = await listTransactions(month, year);
  return response.json(transactions);
});

transactionRoutes.post("/", validate(transactionSchema), async (request, response) => {
  try {
    const transaction = await createTransaction(request.body);
    return response.status(201).json(transaction);
  } catch (error) {
    if (isPrismaError(error, "P2003")) {
      return response.status(404).json({ error: "Categoria nao encontrada." });
    }

    throw error;
  }
});

transactionRoutes.put("/:id", validate(updateTransactionSchema), async (request, response) => {
  try {
    const transaction = await updateTransaction(request.params.id, request.body);
    return response.json(transaction);
  } catch (error) {
    if (isPrismaError(error, "P2025")) {
      return response.status(404).json({ error: "Transacao nao encontrada." });
    }

    if (isPrismaError(error, "P2003")) {
      return response.status(404).json({ error: "Categoria nao encontrada." });
    }

    throw error;
  }
});

transactionRoutes.delete("/:id", async (request, response) => {
  try {
    await deleteTransaction(request.params.id);
    return response.status(204).send();
  } catch (error) {
    if (isPrismaError(error, "P2025")) {
      return response.status(404).json({ error: "Transacao nao encontrada." });
    }

    throw error;
  }
});
