# Backend do painel administrativo (Turso + Vercel Blob)

O painel administrativo roda inteiramente nas Server Actions e rotas do próprio Next.js na Vercel, usando:

- **Turso (libSQL / SQLite)** — plano grátis (5 GB, 500M leituras/mês) que **não pausa por inatividade**.
- **Vercel Blob** — armazenamento público de imagens integrado à própria conta da Vercel.
- **Autenticação própria por e-mail e senha** (`scrypt` + sessão `HttpOnly` assinada e revogável no banco) com gestão dos 2–3 integrantes direto dentro do `/admin`.

## Configuração em 5 minutos (100% grátis)

1. **Crie o banco no Turso** ([turso.tech](https://turso.tech)):
   - Crie uma conta gratuita e um banco (ex.: `vr-lopes`).
   - Copie a **Database URL** (`libsql://...`) para `TURSO_DATABASE_URL` e gere um **Auth Token** para `TURSO_AUTH_TOKEN`.
   - Não precisa rodar SQL manualmente: na primeira requisição, `src/lib/db.ts` cria automaticamente todas as tabelas (`projects`, `contact_messages`, `admin_users`, `admin_sessions` e `security_rate_limits`). O schema completo de referência também fica em `turso/schema.sql`.
2. **Ative o Vercel Blob** (na própria Vercel):
   - No projeto da Vercel, vá em **Storage → Create Database → Blob**.
   - A Vercel injeta automaticamente a variável `BLOB_READ_WRITE_TOKEN`.
3. **Configure o acesso inicial** nas variáveis de ambiente da Vercel (ou em `.env.local` localmente):
   - `ADMIN_NAME` (ex.: `VR Lopes Admin`)
   - `ADMIN_EMAIL` (e-mail do administrador principal)
   - `ADMIN_PASSWORD` (mínimo 8 caracteres; recomenda-se 12+)
   - `ADMIN_SESSION_SECRET` (segredo aleatório com 32+ caracteres)
4. **Primeiro acesso e cadastro dos integrantes**:
   - Acesse `/admin/login` (ou clique em **Entrar** na navbar).
   - Entre com `ADMIN_EMAIL` e `ADMIN_PASSWORD`. O servidor cria automaticamente o usuário `owner` no Turso na primeira entrada.
   - Abra a aba **Equipe & Acesso** dentro do `/admin` para cadastrar os demais integrantes (2–3 pessoas), definir perfis (`Integrante` ou `Administrador`), redefinir senhas ou revogar acessos instantaneamente.

## Segurança implementada

- Senhas armazenadas com `scrypt` + salt aleatório individual (comparação em tempo constante e mitigação contra enumeração de e-mails).
- Cookie de sessão `HttpOnly`, `SameSite=Strict`, `Secure` (em produção), válido por 8h com expiração por inatividade de 2h e revogação imediata no banco ao sair, desativar integrante ou trocar senha.
- Rate limit persistente no Turso por IP (5 tentativas / 15 min) e por e-mail (8 tentativas / 15 min), além de limite no formulário de contato e no upload de imagens.
- Upload de imagens em `/api/admin/upload` com validação de MIME (JPG/PNG/WEBP), assinatura binária, tamanho máximo (8 MB) e dimensões/pixels, além de limpeza automática de arquivos órfãos no Vercel Blob ao editar ou excluir projetos.
