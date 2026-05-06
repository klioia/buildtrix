# Deploy do Buildtrix

Este projeto esta preparado para a seguinte arquitetura de producao:

- Frontend web: Vercel
- Backend API: Railway
- Dominio principal: `https://buildtrix.online`
- API publica: `https://api.buildtrix.online`

## GitHub

Repositorio remoto configurado:

- `https://github.com/klioia/buildtrix.git`

## URLs de producao

Frontend:

- `NEXTAUTH_URL=https://buildtrix.online`
- `NEXT_PUBLIC_APP_URL=https://buildtrix.online`

API:

- `NEXT_PUBLIC_API_URL=https://api.buildtrix.online/api`

## Vercel

Crie um projeto Vercel apontando para:

- Root Directory: `apps/web`
- Framework Preset: `Next.js`
- Install Command: `pnpm install`
- Build Command: `pnpm build`

Variaveis de ambiente minimas no projeto web:

- `NEXTAUTH_SECRET`
- `NEXTAUTH_URL=https://buildtrix.online`
- `NEXT_PUBLIC_APP_URL=https://buildtrix.online`
- `NEXT_PUBLIC_API_URL=https://api.buildtrix.online/api`
- `GOOGLE_CLIENT_ID`
- `GOOGLE_CLIENT_SECRET`
- `ANTHROPIC_API_KEY`

Depois de publicado:

1. Adicione o dominio `buildtrix.online` no projeto web da Vercel
2. Defina `www.buildtrix.online` como redirect para o dominio principal, se desejar
3. Atualize o OAuth do Google com:
   - Authorized JavaScript origin: `https://buildtrix.online`
   - Authorized redirect URI: `https://buildtrix.online/api/auth/callback/google`

## Railway

Publique a API com root em `apps/api`.

Variaveis de ambiente minimas:

- `DATABASE_URL`
- `REDIS_URL`
- `ANTHROPIC_API_KEY`
- `APIFY_API_TOKEN`
- `STRIPE_SECRET_KEY`
- `STRIPE_WEBHOOK_SECRET`
- `SUPABASE_URL`
- `SUPABASE_ANON_KEY`
- `API_PORT=3333`

Depois de publicada:

1. Aponte um subdominio como `api.buildtrix.online`
2. Configure DNS no provedor do dominio
3. Atualize `NEXT_PUBLIC_API_URL` no frontend para `https://api.buildtrix.online/api`

## Checklist final

1. Conectar o repositorio `buildtrix` ao GitHub
2. Subir o codigo para o repositiorio remoto
3. Criar projeto web na Vercel
4. Criar servico da API na Railway
5. Configurar variaveis de ambiente de producao
6. Configurar dominio `buildtrix.online`
7. Atualizar credenciais do Google OAuth e Stripe webhook
