Server (Express + Prisma)

Quick start

1. Copy `.env.example` to `.env` and set `JWT_SECRET`.
2. Install dependencies:

```bash
cd server
npm install
```

3. Generate Prisma client and run migrations (creates SQLite at `dev.db`):

```bash
npm run prisma:generate
npm run prisma:migrate
```

4. Start the server:

```bash
npm run dev
```

API endpoints
- `POST /api/auth/signup` — body: `{ name, email, password }`
- `POST /api/auth/signin` — body: `{ email, password }`
- `GET /api/auth/me` — header `Authorization: Bearer <token>`
