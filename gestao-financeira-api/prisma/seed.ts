import { PrismaClient } from "@prisma/client";

const prisma = new PrismaClient();

const defaultCategories = [
  {
    name: "income",
    displayName: "Salario", // Corrigido: De "Receita" para algo semântico e sem acento
    icon: "trending-up",
    background: "#16A34A", // Verde
    isIncome: true,
    isDefault: true
  },
  {
    name: "food",
    displayName: "Alimentacao", // Padronizado sem acento
    icon: "utensils",
    background: "#F97316", // Laranja
    isIncome: false,
    isDefault: true
  },
  {
    name: "transport",
    displayName: "Transporte",
    icon: "car",
    background: "#2563EB", // Azul
    isIncome: false,
    isDefault: true
  },
  {
    name: "home",
    displayName: "Casa",
    icon: "home",
    background: "#7C3AED", // Roxo
    isIncome: false,
    isDefault: true
  },
  {
    name: "education",
    displayName: "Educacao", // Padronizado sem acento
    icon: "book-open",
    background: "#0F766E", // Verde escuro / Teal
    isIncome: false,
    isDefault: true
  },
  {
    name: "lazer",
    displayName: "Lazer",
    icon: "smile",
    background: "#EC4899", // Corrigido: Rosa vibrante para diferenciar totalmente de "Casa"
    isIncome: false,
    isDefault: true
  },
  {
    name: "health",
    displayName: "Saude", // Mantendo o padrão sem acento que combinamos
    icon: "activity", // Ícone de batimento cardíaco/atividade
    background: "#06B6D4", 
    isIncome: false,
    isDefault: true
},
];
  

async function main() {
  for (const category of defaultCategories) {
    await prisma.category.upsert({
      where: { name: category.name },
      update: category,
      create: category
    });
  }
}

main()
  .then(async () => {
    await prisma.$disconnect();
    console.log("Seed executado com sucesso.");
  })
  .catch(async (error) => {
    console.error(error);
    await prisma.$disconnect();
    process.exit(1);
  });