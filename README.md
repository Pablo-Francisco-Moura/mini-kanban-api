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

## **Database ER Diagram**

Abaixo segue um diagrama de Entidade-Relacionamento (Mermaid) gerado a partir de `prisma/schema.prisma`.

```mermaid
erDiagram
      BOARD {
            INT id PK
            STRING name
            DATETIME createdAt
            DATETIME updatedAt
      }
      COLUMN {
            INT id PK
            STRING name
            INT order
            INT boardId FK
            INT columnColorId FK?
            DATETIME createdAt
            DATETIME updatedAt
      }
      CARD {
            INT id PK
            STRING title
            STRING description
            INT columnId FK
            DATETIME createdAt
            DATETIME updatedAt
      }
      COLUMNCOLOR {
            INT id PK
            STRING name
            STRING hex
            DATETIME createdAt
            DATETIME updatedAt
      }

      BOARD ||--o{ COLUMN : "has"
      COLUMN ||--o{ CARD : "has"
      COLUMN }o--|| COLUMNCOLOR : "optional color"

```

### Descrição das tabelas e relações

- **Board**: representa um quadro; possui `id` (autoincrement), `name`, `createdAt` e `updatedAt`.
  - Relações: 1 Board -> N Column.

- **Column**: representa uma coluna dentro de um board; possui `id`, `name`, `order`, `boardId` (FK para Board), `columnColorId` (FK opcional para ColumnColor), `createdAt` e `updatedAt`.
  - Relações: 1 Column -> N Card; Column pertence a 1 Board; Column pode opcionalmente referenciar 1 ColumnColor.

- **Card**: item dentro de uma coluna; possui `id`, `title`, `description` (opcional), `columnId` (FK para Column), `createdAt` e `updatedAt`.
  - Relações: Card pertence a 1 Column.

- **ColumnColor**: tabela de cores reutilizáveis para colunas; possui `id`, `name`, `hex`, `createdAt` e `updatedAt`.
  - Relações: 1 ColumnColor -> N Column (opcional).

Notas:

- O diagrama foi gerado com base em `prisma/schema.prisma` presente no repositório; caso o schema seja alterado, atualize este bloco no README.
- Em ambiente de desenvolvimento o React pode executar fetches duplicados por causa do `React.StrictMode` (múltiplas montagens em dev). Isso não altera o modelo de dados, apenas as chamadas à API.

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

## ⚙️ Render — Build & Migrations

Recomendações para configurar o serviço no Render (garante que o Prisma rode as migrações antes da app iniciar):

- **Build Command (recomendado, falha pára o deploy):**

```bash
npm install --legacy-peer-deps && npx prisma generate && npx prisma migrate deploy && npm run build
```

- **Alternativa (migrar como Pre-Deploy):**

Build Command:

```bash
npm install --legacy-peer-deps && npx prisma generate && npm run build
```

Pre-Deploy Command:

```bash
./scripts/prod-migrate.sh
```

Notas importantes:

- Garanta que a variável de ambiente `DATABASE_URL` esteja definida no painel do Render (Settings → Environment).
- Use `&&` em vez de `;` para parar o deploy caso `prisma generate` ou `migrate` falhem.
- O `pg_dump` pode não estar disponível dentro do ambiente do Render; para backup, execute localmente com `PG_DUMP=1` apontando para o banco de produção.

Exemplo de backup + migração local (apontando para o banco do Render):

```bash
export DATABASE_URL="postgres://USER:PASS@HOST:PORT/DBNAME"
PG_DUMP=1 ./scripts/prod-migrate.sh
```

Ou fazer `pg_dump` direto:

```bash
pg_dump --dbname="$DATABASE_URL" -Fc -f backup.dump
```

Como executar apenas a migração localmente (sem backup):

```bash
export DATABASE_URL="postgres://USER:PASS@HOST:PORT/DBNAME"
./scripts/prod-migrate.sh
```

O script `scripts/prod-migrate.sh` realiza (opcionalmente) o dump quando `PG_DUMP=1`, em seguida roda `npx prisma generate` e `npx prisma migrate deploy`. Ele também possui opção para acionar um redeploy no Render quando `RENDER_SERVICE_ID` e `RENDER_API_KEY` são fornecidos.

Após aplicar migrações, force um redeploy/restart do serviço para garantir que o Prisma Client seja recarregado.
