# Backend do painel administrativo

O painel usa o próprio servidor Next.js e o Supabase. Não há um segundo backend
Express para o CRUD: isso evita duplicar autenticação, CORS, deploy e configuração.

## Configuração inicial

1. Crie um projeto no Supabase e execute `supabase/migrations/001_projects.sql`
   no SQL Editor. A migração cria a tabela e o bucket público de imagens; os
   uploads continuam sendo autorizados somente pelo servidor.
2. Copie `.env.example` para `.env.local` e preencha as quatro variáveis. Use a
   chave secreta `sb_secret_...` em `SUPABASE_SECRET_KEY`.
3. Use uma senha administrativa exclusiva, com pelo menos 12 caracteres.
4. Gere `ADMIN_SESSION_SECRET` de forma aleatória, com 32 caracteres ou mais.
5. Reinicie a aplicação e acesse `/admin/login`.

O catálogo do banco começa vazio. O conteúdo estático antigo continua aparecendo
somente no desenvolvimento quando o Supabase ainda não foi configurado. Em produção,
o banco é a única fonte de verdade.

## Decisões de segurança

- A senha e a chave secreta do Supabase existem apenas no servidor.
- O navegador recebe uma sessão aleatória, assinada e `HttpOnly`, válida por 12 horas.
- Todas as operações de escrita revalidam sessão, origem da requisição e dados.
- Cinco senhas incorretas bloqueiam novas tentativas por 15 minutos no processo atual.
- O Supabase nega acesso direto às tabelas para as funções `anon` e `authenticated`.
- As rotas administrativas usam `no-store`, `noindex` e não aparecem no sitemap.
- O painel aceita somente upload de JPG, PNG ou WEBP (até 8 MB por arquivo); URLs
  não são solicitadas na interface. O envio passa por `/api/admin/upload`, uma
  rota HTTP autenticada separada das Server Actions, para tratar multipart de
  forma estável.

Se o site passar a usar múltiplas instâncias de servidor, a limitação de login deve
ser movida para um mecanismo compartilhado (por exemplo, Cloudflare ou uma tabela
de tentativas), porque o bloqueio atual é intencionalmente simples e local ao processo.
