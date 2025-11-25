## NFT Marketplace Backend

This repository contains the **backend service for the NFT Marketplace**, built with **NestJS**, **Prisma**, and **PostgreSQL**, with Redis-backed sessions and comprehensive API documentation via Swagger.

The service provides:

- **User authentication & sessions** (JWT + cookie sessions via Redis).
- **NFT collections & listings** with offers, likes, and hides.
- **Launchpad** flows for new NFT collections.
- **Health checks & structured logging** for production observability.

---

## Tech Stack

- **Runtime**: Node.js 18+
- **Framework**: NestJS 10
- **Database**: PostgreSQL (via Prisma ORM)
- **Cache / Sessions**: Redis
- **Auth**: JWT + Passport + session cookies
- **API Docs**: Swagger (OpenAPI) exposed from the Nest app

---

## Prerequisites

- **Node.js** v18 or higher
- **Yarn** (or npm) for dependency management
- **PostgreSQL** instance
- **Redis** instance

You should also have a `.env` (or environment variables) configured to match the values used by the Nest config, such as:

- `DB_USER`, `DB_PASSWORD`, `DB_DATABASE`, `DB_HOST`, `DB_PORT`
- `SESSION_SECRET`
- `AWS_S3_*` (if you use S3 features)
- `INFURA_*` and `ACCOUNT_PRIVATE_KEY` for blockchain integration

See `src/config/configs/default.ts` and environment-specific configs for the full list of options.

---

## Getting Started

### 1. Clone the repository

```sh
git clone <your-repo-url>
cd Marketplace_Backend
```

### 2. Install dependencies

```sh
yarn install
```

### 3. Configure environment

Create your environment variables (for example, `.env` or your deployment’s env vars) to match the configuration fields under:

- `src/config/configs/default.ts`
- `src/config/configs/development.ts` / `production.ts`

At minimum, ensure your **database** and **session** secrets are set correctly.

### 4. Run database migrations & generate Prisma client

```sh
yarn prisma:migrate:dev
yarn prisma:generate
```

### 5. Start the development server

```sh
yarn start:dev
```

The API will be available at `http://localhost:<PORT>/api`, where `<PORT>` defaults to the value in the config (see `application.PORT` in `src/config/configs/default.ts`).

---

## Scripts

Useful scripts from `package.json`:

- **Development**
  - `yarn start:dev` – start the Nest server with hot reload.
- **Build & production**
  - `yarn build` – compile the TypeScript code to `dist`.
  - `yarn start:prod` – build, run database migrations, and start the compiled app.
- **Database / Prisma**
  - `yarn prisma:migrate:dev` – run dev migrations.
  - `yarn prisma:migrate:deploy` – apply pending migrations in production.
  - `yarn prisma:generate` – generate Prisma client.
- **Quality**
  - `yarn lint` – run ESLint with auto-fix.
  - `yarn format` – run Prettier on `src` and `test`.
  - `yarn test`, `yarn test:watch`, `yarn test:e2e` – run unit and e2e tests.

---

## API Documentation

Swagger is configured in `src/main.ts`. Once the app is running, the docs are exposed under the `/api` path:

- Base API: `http://localhost:<PORT>/api`
- Swagger UI: `http://localhost:<PORT>/api` (same path; the Swagger UI is mounted there)

You can explore and test all available endpoints here.

---

## Project Structure (high level)

- `src/app.module.ts` – root Nest module, imports all feature modules and global middleware.
- `src/main.ts` – application bootstrap (Nest factory, global pipes, Swagger, CORS, security).
- `src/modules/*` – feature modules such as `auth`, `user`, `nft`, `launchpad`, etc.
- `src/prisma` – Prisma module and service integration.
- `src/redis` – Redis module, service, and session configuration.
- `src/common` – shared utilities, middlewares, logging, and common components.
- `src/health` – health check endpoints and configuration.

---

## Contributing

- Follow the existing **ESLint** and **Prettier** configuration.
- Use conventional commits (configured via Commitizen and Commitlint) when possible.
- Run `yarn lint` and `yarn test` before opening a pull request.

---

## License

This project is currently marked as **UNLICENSED** in `package.json`.  
If you intend to open source it or share it broadly, update the license field and add a `LICENSE` file accordingly.

