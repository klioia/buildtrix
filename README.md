# BUILDTRIX Monorepo

SaaS para geração inteligente de landing pages, páginas de vendas, ebooks, roteiros, análises de Instagram e automações criativas.

## Stack
- Frontend: Next.js 14 + TypeScript + Tailwind
- Backend: Express + TypeScript
- Banco: PostgreSQL (Prisma)
- Cache/Fila: Redis
- Monorepo: Turborepo + pnpm

## Estrutura
- `apps/web`: Dashboard e marketing
- `apps/api`: API backend e integrações
- `packages/database`: Prisma schema/client
- `packages/shared`: Tipos e contratos compartilhados
- `packages/ai`: Wrappers e prompts por ferramenta
- `packages/exporters`: PDF/DOCX/HTML

## Setup em 5 comandos
1. `cp .env.example .env`
2. `docker compose up -d`
3. `cmd /c pnpm install`
4. `cmd /c pnpm db:generate && cmd /c pnpm db:migrate`
5. `cmd /c pnpm dev`

## Apps
- Web: http://localhost:3000
- API: http://localhost:3333

## Demo local rapido
- Web em execucao atual: `http://localhost:3009`
- Login demo:
  - `demo@buildtrix.app`
  - `buildtrix123`

## Deploy de producao
- Dominio alvo: `https://buildtrix.online`
- Guia completo: `docs/DEPLOY.md`

## Modo Prisma (database real)
- Por padrao, o login demo funciona mesmo sem PostgreSQL.
- Para forcar adapter Prisma/NextAuth com banco real, defina no `apps/web/.env.local`:
  - `BUILDTRIX_USE_PRISMA_ADAPTER=true`

## Próximos passos
- Fase 2: autenticação NextAuth + schema completo
- Fase 3: dashboard + créditos

