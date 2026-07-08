# Mini Kanban API

API RESTful para gerenciamento de tarefas do Mini Kanban, desenvolvida com NestJS, Prisma e PostgreSQL.

## 🐳 Rodando com Docker

O projeto já está preparado para subir com Docker Compose usando variáveis de ambiente a partir do arquivo `.env`.

### Passos

1. **Clone o repositório**

   ```bash
   git clone https://github.com/Pablo-Francisco-Moura/mini-kanban-api.git
   cd mini-kanban-api
   ```

2. **Crie o arquivo `.env` a partir do exemplo**

   ```bash
   cp .env.example .env
   ```

   O arquivo `.env.example` contém os valores padrão para:
   - usuário do PostgreSQL
   - senha do PostgreSQL
   - nome do banco
   - porta da API
   - porta do Prisma Studio

3. **Suba os containers**

   ```bash
   docker compose up -d --build
   ```

   Isso irá subir:
   - banco PostgreSQL em `localhost:5432`
   - API em `http://localhost:3000`
   - Swagger em `http://localhost:3000/api`
   - Prisma Studio em `http://localhost:5555`

4. **Acompanhe os logs**

   ```bash
   docker compose logs -f api
   ```

## 🧪 Rodando localmente sem Docker

Se preferir rodar fora do container, use:

```bash
npm install
npx prisma generate
npx prisma migrate deploy
npm run start:dev
```

## 🗄️ Banco de dados

O banco é gerenciado pelo Prisma e usa PostgreSQL. As tabelas principais são:

- `Board`
- `Column`
- `Card`

As relações são:

- `Board` tem muitos `Column`
- `Column` tem muitos `Card`

## 🎨 Cores de coluna

Foi adicionada uma lista de cores disponíveis para as colunas de um board. A rota abaixo retorna as cores cadastradas:

- `GET /column-colors`

A criação de boards aceita um `colorId` opcional para validar a existência da cor, mas a cor é associada ao conceito de coluna do board.

## 📚 Endpoints principais

- `POST   /boards` — Cria um novo quadro
- `GET    /boards` — Lista todos os quadros
- `GET    /boards/:id` — Detalha um quadro com colunas e cards
- `POST   /boards/:id/columns` — Cria coluna em um quadro
- `POST   /columns/:id/cards` — Cria card em uma coluna
- `GET    /column-colors` — Lista as cores disponíveis para colunas
- `PUT    /cards/:id` — Atualiza um card
- `DELETE /cards/:id` — Remove um card
- `PATCH  /cards/:id/move` — Move um card para outra coluna

## 🧪 Testes

```bash
npm install
npm run test
```

## 🚀 Produção

- API: https://mini-kanban-api.onrender.com/
- Swagger: https://mini-kanban-api.onrender.com/api
