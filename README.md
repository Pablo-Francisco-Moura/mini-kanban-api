# Mini Kanban API

API RESTful para gerenciamento de tarefas do Mini Kanban, desenvolvida com NestJS, Prisma e PostgreSQL.

## 🚀 Rodando o projeto localmente (Docker)

1. **Clone o repositório:**

   ```bash
   git clone https://github.com/Pablo-Francisco-Moura/mini-kanban-api.git
   cd mini-kanban-api
   ```

2. **Configure as variáveis de ambiente:**
   - O arquivo `.env` já está configurado para uso local. Se necessário, ajuste a string de conexão do banco.

3. **Suba os containers (API + Banco):**

   ```bash
   docker compose up --build
   ```

   - A API estará disponível em http://localhost:3000
   - O banco PostgreSQL estará em localhost:5432 (usuário/senha: kanban)

4. **Aplique as migrações do banco:**
   (Se necessário, em outro terminal)
   ```bash
   docker compose exec api npx prisma migrate deploy
   ```

## 🧪 Executando os testes

1. **Instale as dependências:**
   ```bash
   npm install
   ```
2. **Execute os testes unitários:**
   ```bash
   npm run test
   ```

## 📚 Endpoints principais

- `POST   /boards` — Cria um novo quadro
- `GET    /boards` — Lista todos os quadros
- `GET    /boards/:id` — Detalha um quadro (com colunas e cards)
- `POST   /boards/:id/columns` — Cria coluna em um quadro
- `POST   /columns/:id/cards` — Cria card em uma coluna
- `PUT    /cards/:id` — Atualiza um card
- `DELETE /cards/:id` — Remove um card
- `PATCH  /cards/:id/move` — Move um card para outra coluna
