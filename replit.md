# VR Lopes Engenharia

Site institucional da VR Lopes com catálogo público de projetos e um CRUD administrativo protegido por senha.

## Run & Operate

- `pnpm run dev` — executa o site Next.js na porta 5173
- `pnpm run typecheck` — typecheck completo do workspace (o CI valida especificamente o site)
- `pnpm run ci` — typecheck e build do site, usado pelo GitHub Actions
- `pnpm run build` — compila o site e prepara o artefato de publicação
- Variáveis do site: consulte `artifacts/vr-lopes/.env.example`
- Migração do CRUD: `artifacts/vr-lopes/supabase/migrations/001_projects.sql`

## Stack

- pnpm workspaces, Node.js 24, TypeScript 5.9
- Site: Next.js 16, React e Tailwind CSS
- Persistência: PostgreSQL gerenciado pelo Supabase
- Validação: Zod no servidor
- O artefato Express permanece apenas como scaffold/health check e não participa do CRUD

## Where things live

- Modelo compartilhado: `artifacts/vr-lopes/src/data/project.ts`
- Validação: `artifacts/vr-lopes/src/lib/project-validation.ts`
- Repositório Supabase: `artifacts/vr-lopes/src/lib/projects.ts`
- Autenticação: `artifacts/vr-lopes/src/app/admin/actions.ts`
- CRUD: `artifacts/vr-lopes/src/app/admin/project-actions.ts`
- Guia operacional: `artifacts/vr-lopes/ADMIN_BACKEND.md`

## Architecture decisions

- `/projetos` e `/admin` usam a mesma tabela `projects`; não manter coleções paralelas.
- O CRUD roda em Server Actions do Next, sem duplicar endpoints no Express.
- A chave `service_role` do Supabase é server-only; acesso direto de `anon` e `authenticated` é revogado.
- A sessão administrativa é assinada, HttpOnly e expira em 12 horas.
- Dados de entrada são revalidados no servidor antes de qualquer mutação.

## Product

- Site institucional e catálogo filtrável de projetos.
- Painel administrativo com criação, edição, listagem e exclusão de projetos.

## User preferences

- Manter o painel simples: apenas CRUD de projetos e autenticação por uma senha.
- Não adicionar contas, papéis ou recursos administrativos especulativos.
- Segurança deve ser pragmática, mas real e aplicada no servidor.

## Gotchas

- Nunca definir uma senha administrativa padrão no código.
- Nunca prefixar a chave `service_role` com `NEXT_PUBLIC_`.
- Em produção, a ausência de Supabase resulta em catálogo vazio; projetos fictícios nunca são usados como fallback.
- O limitador de login atual é por processo. Em deploy horizontal, usar um limitador compartilhado.

## Pointers

- Consulte `artifacts/vr-lopes/ADMIN_BACKEND.md` para ativar o painel.
