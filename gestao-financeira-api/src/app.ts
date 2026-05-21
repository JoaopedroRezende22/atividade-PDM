import cors from "cors";
import "dotenv/config";
import express, { NextFunction, Request, Response } from "express";
import { categoryRoutes } from "./routes/category.routes";
import { transactionRoutes } from "./routes/transaction.routes";

export const app = express();

app.use(cors());
app.use(express.json());

app.get("/", (_request, response) => {
  return response.json({
    status: "ok",
    name: "gestao-financeira-api"
  });
});

app.use("/categories", categoryRoutes);
app.use("/transactions", transactionRoutes);

app.use((error: Error, _request: Request, response: Response, _next: NextFunction) => {
  console.error(error);
  return response.status(500).json({ error: "Erro interno do servidor." });
});
