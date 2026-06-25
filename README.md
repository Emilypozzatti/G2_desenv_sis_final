# Sistema de Resgate e Adoção de Animais

Aplicação full stack com backend em Express + TypeScript + Prisma + PostgreSQL e frontend em React + TypeScript + Vite.

Extras implementados:

- paginação na listagem de animais;
- busca por nome;
- filtro rápido de animais disponíveis;
- cadastro e exibição do sexo do animal;
- imagem por URL ou upload local;
- toasts de sucesso e erro;
- confirmação antes de excluir;
- layout responsivo.

As instruções de publicação estão em `DEPLOY.md`.

## Entregáveis

- Código-fonte do backend em `backend/`
- Código-fonte do frontend em `frontend/`
- Migration SQL em `backend/prisma/migrations/20260625000000_init/migration.sql`
- Coleção Postman em `postman/resgate-animais.postman_collection.json`
- `.env.example` do backend em `backend/.env.example`
- `.env.example` do frontend em `frontend/.env.example`
- Instruções de execução neste README e nos READMEs de cada aplicação

## Como rodar

1. Crie um banco PostgreSQL local ou no Neon DB.
2. Copie `backend/.env.example` para `backend/.env` e ajuste `DATABASE_URL` e `JWT_SECRET`.
3. Copie `frontend/.env.example` para `frontend/.env`.
4. Instale e rode o backend:

```bash
cd backend
npm install
npm run prisma:migrate
npm run dev
```

5. Em outro terminal, instale e rode o frontend:

```bash
cd frontend
npm install
npm run dev
```

Backend: `http://localhost:3333`
Frontend: `http://localhost:5173`

## Usuário administrador

O cadastro público cria usuários com role `USER`. Para transformar um usuário em administrador, rode no banco:

```sql
UPDATE "users" SET "role" = 'ADMIN' WHERE "email" = 'admin@email.com';
```

Depois faça login com esse usuário para acessar `/admin`.

## GitHub

Crie um repositório privado no GitHub, envie o projeto e adicione o usuário `nunesfb` como colaborador com acesso ao repositório.
