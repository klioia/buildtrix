# BUILDTRIX Architecture Notes

## Phase 1 Delivered
- Monorepo scaffold with Turborepo and pnpm workspaces
- Next.js app in `apps/web`
- Express API in `apps/api`
- Shared packages: `database`, `shared`, `ai`, `exporters`
- Docker Compose for PostgreSQL + Redis

## Next Phase
- NextAuth + plan-based auth gates
- Credits middleware integrated into generation endpoints
- Prisma migrations and seed templates

