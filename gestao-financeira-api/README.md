# Gestao Financeira API

API REST em Node.js, Express, TypeScript, Prisma e PostgreSQL para gestao financeira.

## Requisitos

- Node.js
- PostgreSQL
- npm

## Instalacao

```bash
npm install
```

Crie o arquivo `.env` a partir do exemplo:

```bash
cp .env.example .env
```

Configure `DATABASE_URL`:

```env
DATABASE_URL="postgresql://postgres:postgres@localhost:5432/gestao_financeira?schema=public"
PORT=3333
```

## Prisma

Gerar Prisma Client:

```bash
npm run prisma:generate
```

Executar migration:

```bash
npm run prisma:migrate
```

Executar seed:

```bash
npm run seed
```

## Execucao

Ambiente de desenvolvimento:

```bash
npm run dev
```

Build:

```bash
npm run build
```

Producao:

```bash
npm start
```

## Endpoints

| Metodo | Rota | Descricao |
| --- | --- | --- |
| GET | `/` | Health-check |
| GET | `/categories` | Lista categorias |
| POST | `/categories` | Cria categoria |
| PUT | `/categories/:id` | Atualiza categoria |
| DELETE | `/categories/:id` | Exclui categoria customizada |
| GET | `/transactions` | Lista transacoes |
| GET | `/transactions?month=5&year=2026` | Lista transacoes filtradas |
| POST | `/transactions` | Cria transacao |
| PUT | `/transactions/:id` | Atualiza transacao |
| DELETE | `/transactions/:id` | Exclui transacao |

## Validacao

Erros de validacao retornam:

```json
{
  "error": "Dados inválidos",
  "details": []
}
```

## Categorias padrao

O seed cria:

- income
- food
- transport
- home
- education

Categorias padrao nao podem ser excluidas.

## Postman

A collection esta em:

```text
postman/collection.json
```
