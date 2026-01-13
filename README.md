# Mini Kanban API

API RESTful para gerenciamento de tarefas do Mini Kanban, desenvolvida com NestJS, Prisma e PostgreSQL.

> **Nota:** Os comandos `npm install`, `npx prisma generate`, `npx prisma migrate deploy` e `npm run start:dev` são para rodar a API localmente, fora do Docker.
> Se estiver usando Docker, basta rodar:
>
> ```bash
> docker compose up -d --build
> ```
>
> Isso irá subir tanto o banco quanto a API em containers. Acesse http://localhost:3000 para usar a API e http://localhost:3000/api para a documentação Swagger.

## 🚀 Rodando o projeto localmente (Docker)

1. **Clone o repositório:**

   ```bash
   git clone https://github.com/Pablo-Francisco-Moura/mini-kanban-api.git
   cd mini-kanban-api
   ```

2. **Configure as variáveis de ambiente:**
   - O arquivo `.env` já está configurado para uso local. Se necessário, ajuste a string de conexão do banco.

3. **Suba os containers:**

   ```bash
   docker compose up -d
   ```

   - O banco PostgreSQL estará em localhost:5432 (usuário/senha: kanban)

4. **Instale as dependências e gere o Prisma Client:**

   ```bash
   npm install
   npx prisma generate
   ```

5. **Aplique as migrações do banco:**

   ```bash
   npx prisma migrate deploy
   ```

6. **Inicie a API:**

   ```bash
   npm run start:dev
   ```

   - A API estará disponível em http://localhost:3000

7. **Verifique os logs da API:**

   Para garantir que a API está rodando corretamente, utilize:

   ```bash
   docker compose logs api --tail=50
   ```

   Isso mostrará as últimas linhas de log do serviço da API.

8. **Documentação Swagger:**

   Após iniciar a API, acesse a documentação interativa em:

   http://localhost:3000/api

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

## 🚀 Produção

- Api:
  https://mini-kanban-api.onrender.com/

- Swagger:
  https://mini-kanban-api.onrender.com/api
