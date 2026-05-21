import { PrismaClient } from "@prisma/client";

const prisma = new PrismaClient();

const defaultCategories = [
  {
    name: "income",
    displayName: "Receita",
    icon: "trending-up",
    background: "#16A34A",
    isIncome: true,
    isDefault: true
  },
  {
    name: "food",
    displayName: "Alimentacao",
    icon: "utensils",
    background: "#F97316",
    isIncome: false,
    isDefault: true
  },
  {
    name: "transport",
    displayName: "Transporte",
    icon: "car",
    background: "#2563EB",
    isIncome: false,
    isDefault: true
  },
  {
    name: "home",
    displayName: "Casa",
    icon: "home",
    background: "#7C3AED",
    isIncome: false,
    isDefault: true
  },
  {
    name: "education",
    displayName: "Educacao",
    icon: "book-open",
    background: "#0F766E",
    isIncome: false,
    isDefault: true
  }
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
