import { prisma } from "../config/prisma";
import { TransactionInput, UpdateTransactionInput } from "../schemas/transaction.schema";

function serializeTransaction(transaction: Awaited<ReturnType<typeof prisma.transaction.findMany>>[number]) {
  return {
    ...transaction,
    value: Number(transaction.value)
  };
}

export async function listTransactions(month?: number, year?: number) {
  const where =
    month && year
      ? {
          date: {
            gte: new Date(Date.UTC(year, month - 1, 1)),
            lt: new Date(Date.UTC(year, month, 1))
          }
        }
      : undefined;

  const transactions = await prisma.transaction.findMany({
    where,
    include: { category: true },
    orderBy: { date: "desc" }
  });

  return transactions.map(serializeTransaction);
}

export async function createTransaction(data: TransactionInput) {
  const transaction = await prisma.transaction.create({
    data,
    include: { category: true }
  });

  return serializeTransaction(transaction);
}

export async function updateTransaction(id: string, data: UpdateTransactionInput) {
  const transaction = await prisma.transaction.update({
    where: { id },
    data,
    include: { category: true }
  });

  return serializeTransaction(transaction);
}

export async function deleteTransaction(id: string) {
  await prisma.transaction.delete({ where: { id } });
}
