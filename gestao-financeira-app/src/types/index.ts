export type Category = {
  id: string;
  name: string;
  displayName: string;
  icon: string;
  background: string;
  isIncome: boolean;
  isDefault: boolean;
};

export type Transaction = {
  id: string;
  description: string;
  value: number;
  date: string;
  categoryId: string;
  createdAt: string;
  category: Category;
};

export type User = {
  name: string;
  email: string;
};

export type TransactionPayload = {
  description: string;
  value: number;
  date: string;
  categoryId: string;
};

export type CategoryPayload = {
  name: string;
  displayName: string;
  icon: string;
  background: string;
  isIncome: boolean;
};
