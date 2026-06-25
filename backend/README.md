# Backend

API REST do Sistema de Resgate e Adoção de Animais.

## Tecnologias

- Express
- TypeScript
- Prisma
- PostgreSQL
- JWT
- bcryptjs

## Configuração

```bash
cp .env.example .env
npm install
npm run prisma:migrate
npm run dev
```

Variáveis:

```env
DATABASE_URL="postgresql://usuario:senha@localhost:5432/resgate_animais"
JWT_SECRET="sua_chave_secreta"
PORT=3333
```

## Rotas

Autenticação:

- `POST /auth/register`
- `POST /auth/login`
- `GET /auth/me`

Animais:

- `POST /animals` admin
- `GET /animals`
- `GET /animals/:id`
- `PUT /animals/:id` admin
- `DELETE /animals/:id` admin

Filtros em `GET /animals`:

- `name`
- `species`
- `size`
- `status`
- `page`
- `limit`

Solicitações de adoção:

- `POST /adoptions`
- `GET /adoptions/me`
- `GET /adoptions` admin
- `PATCH /adoptions/:id/status` admin

Registros de resgate:

- `POST /rescue-reports`
- `GET /rescue-reports/me`
- `GET /rescue-reports` admin
- `PATCH /rescue-reports/:id/status` admin

Use o header `Authorization: Bearer TOKEN` nas rotas protegidas.
