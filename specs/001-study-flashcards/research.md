# Research: Study Flashcards

Phase 0. Sem NEEDS CLARIFICATION pendentes no Technical Context; abaixo as decisões técnicas.

## R1. Stack

- **Decision**: HTML + CSS + JavaScript nativos, sem build, sem dependências.
- **Rationale**: escolhido pelo utilizador entre 3 opções; cumpre o Princípio I diretamente.
  Todas as necessidades do spec têm suporte nativo no browser.
- **Alternatives considered**: Vite + JS (build sem ganho real a este tamanho); Vite + React/
  Preact (dependências de runtime e conceitos extra para 2 vistas).

## R2. Formato e carregamento dos dados

- **Decision**: `site/cards.js` com `window.CARDS = [...]`, carregado por `<script>` clássico
  antes de `app.js`.
- **Rationale**: separa conteúdo de lógica (Princípio V) e funciona em `file://`. Um `.json`
  carregado com `fetch` falha em `file://` (CORS); módulos ES também.
- **Alternatives considered**: `cards.json` + `fetch` (exige servidor local); `<script
  type="application/json">` dentro do HTML (mistura conteúdo com estrutura).

## R3. Tema do conteúdo inicial

- **Decision**: 10 cartões sobre fundamentos da web (HTML, CSS, JavaScript, HTTP), em português.
- **Rationale**: o spec deixa o tema para o planeamento; tema neutro e útil no contexto do
  projeto. 10 > mínimo de 8 e permite testar o baralhar com margem.
- **Alternatives considered**: vocabulário de línguas; capitais. Qualquer um troca-se só
  editando `cards.js`.

## R4. Animação de virar

- **Decision**: CSS 3D — `.card-inner` com `transform-style: preserve-3d` e
  `transform: rotateY(180deg)` quando virado; faces com `backface-visibility: hidden`.
  `@media (prefers-reduced-motion: reduce)` remove a transição (troca instantânea).
- **Rationale**: nativo, acelerado por GPU, zero JS de animação. Cumpre FR-014.
- **Alternatives considered**: Web Animations API (mais código); troca de texto sem animação
  (não cumpre FR-014).

## R5. Elemento clicável do cartão

- **Decision**: o cartão é um `<button>`; o nome acessível descreve o lado visível
  ("Frente: …. Ativar para ver o verso").
- **Rationale**: `<button>` dá foco, Enter e Espaço nativamente (FR-005) sem `keydown` manual.
- **Alternatives considered**: `<div tabindex="0" role="button">` (reimplementa o que o
  botão já faz).

## R6. Baralhar

- **Decision**: Fisher–Yates sobre um array de índices; repetir enquanto a ordem resultante
  for igual à anterior.
- **Rationale**: distribuição uniforme; o laço garante o cenário US3-3 ("ordem diferente").
  Com 10 cartões a probabilidade de repetir é 1/3 628 800, logo o laço quase nunca repete.
- **Alternatives considered**: `sort(() => Math.random() - 0.5)` (enviesado).

## R7. Anúncios para leitores de ecrã

- **Decision**: uma região `aria-live="polite"` que recebe "Cartão N de T" ao mudar de cartão
  e "Resumo: S sabidos, R a rever" ao terminar; o foco passa para o cartão novo / título do
  resumo.
- **Rationale**: cumpre FR-016 com o mínimo de ARIA.

## R8. Identidade visual

- **Decision**: tokens em CSS custom properties (`--color-bg`, `--color-surface`,
  `--color-accent`, `--color-known` verde, `--color-review` âmbar, `--radius`, `--space-*`);
  fonte `system-ui`; botões "Sabido"/"A rever" com ícone (✓ / ↻) + texto.
- **Rationale**: paleta e tipografia consistentes (FR-015, SC-006) sem pedidos externos (SC-005).
  Contraste verificado contra o fundo na implementação.
- **Alternatives considered**: Google Fonts (pedido externo, dependência implícita).

## R9. Publicação

- **Decision**: `netlify.toml` com `[build] publish = "site"` e sem `command`.
- **Rationale**: evita publicar `specs/` e `.specify/`; deploy por Git ou drag-and-drop da
  pasta `site/`.
