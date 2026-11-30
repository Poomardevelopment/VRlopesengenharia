# DESIGN.md · VR Lopes Engenharia (Painel Admin)

> Se este arquivo e o código discordarem, o código vence até decisão explícita. Registre o conflito em Perguntas em aberto.

## Product
Painel administrativo interno da **VR Lopes Engenharia** (construção civil no Amazonas — obras públicas, residenciais, condominiais e industriais) para a equipe de 2 a 10 integrantes (`owner` e `member`). Uso principal em **desktop/notebook** no escritório, com adaptação responsiva para consultas ocasionais em telas menores.

Trabalho principal: manter o catálogo público de obras sempre completo e atualizado, acompanhar os contatos/orçamentos recebidos pelo site e consultar métricas simples de negócio (área construída, volume mensal de contatos, serviços mais procurados e completude do portfólio) em um só lugar, organizado por sidebar fixa.

## Audience and voice
Equipe interna da construtora (gestores e integrantes cadastrando obras e acompanhando leads), perfil não-técnico (não são desenvolvedores). Linguagem direta, sóbria e objetiva em **português do Brasil (`pt-BR`)**: frases curtas, sem jargão de SaaS, sem jargão de infraestrutura/dev e sem texto explicando o óbvio (`/unslop-ui`). Formatos locais: datas `dd/mm/aaaa`, horas `14:30`, áreas `350 m²`, telefones `(92) 99999-9999`, números tabulares alinhados (`tabular-nums`).

## Mood
Words: **técnico, arquitetônico, preciso**.
Never like: IA slop (eyebrows em caixa alta em todo bloco, pontos pulsantes decorativos, ícones em quadrados coloridos nos KPIs, gradientes ou brilhos coloridos, badges sem estado real, `window.confirm`/`window.prompt`), painel SaaS genérico em tons de `slate` desconectado da marca.

## Brand
- **Design system source:** `artifacts/vr-lopes/src/global.css` + `artifacts/vr-lopes/src/components/ui/` (55 componentes Radix/shadcn já presentes no código).
- **Logo:** `/vr-lopes-logo.svg` + `/ve-lopes-nome.svg`.
- **Cores (tokens existentes em `global.css`):**
  - Fundo principal: `--background` (`#FAF9F6` off-white quente)
  - Superfície de painéis/tabelas: `--card` (`#FFFFFF`) com bordas hairline `--border`
  - Tinta principal e estrutura: `--foreground` / `--secondary` (`#021644` azul-marinho profundo)
  - Ação primária e foco: `--primary` / `--ring` (`#FF5500` laranja vibrante — usado com parcimônia, apenas em CTA principal, item ativo e anel de foco)
  - Textos secundários e superfícies neutras: `--muted` e `--muted-foreground`
  - Erro/destrutivo: `--destructive`
  - Status reais (obras/saúde): verde esmeralda, âmbar e azul apenas quando ligados a estado real de dados (sem pontos pulsantes).
- **Tipografia:** `Bricolage Grotesque` (`--font-display`) para títulos e valores numéricos de destaque; `Inter` (`--font-sans`) para interface, tabelas e formulários; `--font-mono` para slugs, latência e identificadores técnicos. Pesos 400, 500 e 600 (sem `font-extrabold`/`font-black`, regra U19).
- **Raio e elevação:** `--radius: 0.25rem` (cantos técnicos nítidos de 4–6px, evitando `rounded-2xl` genérico); hierarquia por bordas finas de 1px em vez de sombras pesadas.

## References
- **Linear** — take: sidebar fixa discreta, hierarquia tipográfica precisa, tabelas densas sem caixas sobrando, atalhos claros; avoid: tema escuro predominante e jargão de engenharia de software.
- **Stripe Dashboard** — take: visão geral com métricas reais e gráficos limpos sem moldura pesada, separação por linhas finas, gavetas laterais de detalhe; avoid: banners promocionais e muitas cores competindo.
- **Prancha técnica / Vercel** — take: grade estrutural rigorosa, números tabulares (`tabular-nums`), latência e saúde de sistema diretas ao ponto; avoid: monocromático frio que apaga a identidade `#021644` / `#FF5500` da VR Lopes.

## Constraints
- **Plataforma:** desktop-first (`1280px+`) com sidebar fixa (`240px`) e drawer recolhível no mobile/tablet.
- **Tema:** claro (`#FAF9F6` / `#FFFFFF`) por padrão (assumed: sem alternância de tema dark nesta etapa).
- **Acessibilidade:** WCAG AA, foco visível (`outline: 3px solid hsl(var(--ring))`), todos os inputs com `<label>` visível vinculado (`htmlFor`), diálogos acessíveis (`Dialog`/`AlertDialog`/`Sheet` do Radix) substituindo `window.confirm`/`window.prompt`.
- **Ícones:** Lucide React (`lucide-react`), apenas funcionais (navegação, botões de ação, controles) — nunca decorativos em títulos ou caixas coloridas (regra U11).
- **Movimento:** apenas transições de cor/opacidade nomeadas (`150ms ease-out`), respeitando `prefers-reduced-motion`; zero `transition-all`, zero `hover:scale-*` em cards (regra U20).
- **Dados reais:** toda métrica exibida na Visão Geral e em Observabilidade deve vir de dados reais do Turso, Vercel Blob e ambiente do servidor — nunca números fictícios.

## Decisions log
- 2026-11-30 — Direção técnica e arquitetônica em tema claro (`#FAF9F6`, `#021644`, `#FF5500`) com sidebar fixa desktop-first — alinha o `/admin` aos tokens reais da marca e remove o aspecto de painel genérico IA slop.
- 2026-11-30 — Incluir Visão Geral, Contatos/Orçamentos e Observabilidade além de Obras e Equipe — aproveita tabelas já existentes no Turso (`contact_messages`, `admin_sessions`, `security_rate_limits`) e entrega valor real para o cliente construtora.
- 2026-11-30 — Adicionar coluna `status` (`novo` / `respondido` / `arquivado`) em `contact_messages` via migração automática segura no `db.ts` — permite à equipe controlar o atendimento dos leads do site sem perder registros existentes.
- 2026-11-30 — Restaurar os campos `style` e `slug` no editor de obras e adicionar reordenação de fotos/capa — corrige quebra de validação Zod no cadastro e facilita a curadoria visual.
- 2026-11-30 — Remover botão primário duplicado da sidebar e manter `font-medium` constante nos itens de navegação (auto-revisão `craft-critique`) — garante no máximo uma ação primária por tela e zero salto de layout ao alternar seções.
- 2026-11-30 — Remover banner/botão de migração do Supabase e trocar aba técnica de observabilidade por "Métricas" de negócio — o cliente não é desenvolvedor; precisa de indicadores simples e acionáveis (contatos por mês, serviços mais procurados, m² por fase, completude das obras).

## Open questions
- Tema escuro no painel admin fica fora de escopo nesta versão? (assumed: sim, foco total no tema claro técnico).
