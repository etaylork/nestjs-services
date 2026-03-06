# nestjs-services

An Nx integrated monorepo for NestJS microservices using Fastify and pnpm.

## Getting Started

### Prerequisites

Before you begin, ensure you have the following installed:

- **Node.js** `24.14.0` — use [nvm](https://github.com/nvm-sh/nvm) to manage versions
- **pnpm** `>=10.0.0` — fast, disk-efficient package manager

#### Install Node.js

```bash
nvm install
nvm use
```

> This will automatically pick up the version from `.nvmrc`.

#### Install pnpm

```bash
npm install -g pnpm
```

### Install Dependencies

From the root of the repository:

```bash
pnpm install
```

---

## demo-service

A minimal NestJS service with a single health check endpoint.

### Start the Service

Build and serve in development mode:

```bash
pnpm nx serve demo-service
```

The service will start at `http://localhost:3000`.

#### Health Check Endpoint

```
GET http://localhost:3000/api/health
```

Example response:

```json
{
  "status": "ok",
  "service": "demo-service",
  "timestamp": "2026-03-05T00:00:00.000Z"
}
```

### Run Tests

```bash
pnpm nx test demo-service
``
```
