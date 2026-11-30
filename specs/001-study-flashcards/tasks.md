---

description: "Task list for Study Flashcards"
---

# Tasks: Study Flashcards

**Input**: Design documents from `/specs/001-study-flashcards/`

**Prerequisites**: plan.md, spec.md, research.md, data-model.md, contracts/, quickstart.md

**Tests**: sem testes automáticos (não pedidos; constituição, Princípio VI). Cada fase termina
com uma tarefa de verificação manual que executa os passos de [quickstart.md](./quickstart.md).

**Organization**: tarefas agrupadas por história de utilizador, para implementar e verificar cada
uma de forma independente.

## Format: `[ID] [P?] [Story] Description`

- **[P]**: pode correr em paralelo (ficheiros diferentes, sem dependências pendentes)
- **[Story]**: história a que pertence (US1, US2, US3)

## Path Conventions

Site estático em `site/` na raiz do repositório (ver plan.md, Project Structure).

---

## Phase 1: Setup

**Purpose**: criar a estrutura de ficheiros e a configuração de publicação.

- [X] T001 Criar `netlify.toml` na raiz com `[build]` `publish = "site"` e sem `command` (research.md R9)
- [X] T002 [P] Criar `site/index.html`: `<html lang="pt">`, `<meta name="viewport">`, `<title>` e `<h1>` "Study Flashcards"; `<main>` com secção de estudo (texto de progresso, `<progress>`, `<button class="card">` com `.card-inner` contendo `.card-front` e `.card-back`, botões "Sabido" ✓ e "A rever" ↻ `disabled`, botão "Baralhar"), secção de resumo `hidden` (título "Resumo" com `tabindex="-1"`, contagens, `<ul>` a rever, mensagem vazia, botões "Recomeçar" e "Baralhar"), elemento de erro `hidden`, região `aria-live="polite"`; no fim do `<body>`, `<script src="cards.js">` seguido de `<script src="app.js">` — ordem de Tab e elementos conforme contracts/ui.md
- [X] T003 [P] Criar `site/cards.js` com `window.CARDS` = 10 cartões sobre fundamentos da web (HTML, CSS, JavaScript, HTTP) em português, conforme contracts/cards-data.md e data-model.md `Card.id`, `Card.front`, `Card.back`; incluir pelo menos um verso longo (≈ 200 caracteres) para testar o edge case de texto longo
- [X] T004 [P] Criar `site/styles.css` base: custom properties (`--color-bg`, `--color-surface`, `--color-text`, `--color-accent`, `--color-known` verde, `--color-review` âmbar, `--radius`, `--space-1..4`), `font-family: system-ui`, reset mínimo, layout mobile-first centrado com largura máxima ~40rem, `:focus-visible` com contorno ≥ 3:1, botões com mínimo 44×44 px (research.md R8)

---

## Phase 2: Foundational

**Purpose**: carregamento dos dados e estado da sessão, de que todas as histórias dependem.

**⚠️ CRITICAL**: nenhuma história começa antes desta fase estar completa.

- [X] T005 Em `site/app.js`, validar `window.CARDS` ao arrancar: array com ≥ 8 entradas, cada uma com data-model.md `Card.id` (único), `Card.front` e `Card.back` válidos; se falhar, mostrar o elemento de erro de `site/index.html` com mensagem em português e esconder a secção de estudo
- [X] T006 Em `site/app.js`, criar o objeto de estado com data-model.md `Session.order`, `Session.position`, `Session.flipped`, `Session.seenBack`, `Session.marks`, `Session.view`; função `startSession(order)` que aplica a transição "start / restart" do data-model.md; função `render()` que mostra/esconde as secções conforme `Session.view` e chama o render da vista ativa; cache das referências DOM numa só função de arranque

**Checkpoint**: abrir `site/index.html` mostra a estrutura sem erros na consola.

---

## Phase 3: User Story 1 — Estudar um cartão de cada vez (Priority: P1) 🎯 MVP

**Goal**: ver um cartão, virá-lo (clique ou teclado), marcá-lo e avançar até ao fim do baralho.

**Independent Test**: abrir a app, virar o cartão 1, marcá-lo e ver o cartão 2 com a frente
visível (quickstart.md A1–A5, B6–B7).

- [X] T007 [US1] Em `site/app.js`, `renderStudy()`: preencher `.card-front`/`.card-back` com `textContent` (nunca `innerHTML`) a partir do cartão em `Session.order[Session.position]`; aplicar classe `is-flipped` conforme data-model.md `Session.flipped`; definir `aria-label` do cartão com o lado visível ("Frente: … Ativar para ver o verso" / "Verso: … Ativar para ver a frente"); `disabled` dos botões de marcação conforme data-model.md `Session.seenBack` (research.md R5)
- [X] T008 [US1] Em `site/app.js`, handler `click` do cartão: transição "flip" do data-model.md (`Session.flipped`, `Session.seenBack`), depois `render()`; Enter/Espaço funcionam pelo `<button>` nativo, sem `keydown` manual
- [X] T009 [P] [US1] Em `site/styles.css`, cartão 3D: `.card` com `perspective`, `.card-inner` com `transform-style: preserve-3d` e `transition: transform`, `.is-flipped .card-inner { transform: rotateY(180deg) }`, faces com `backface-visibility: hidden` e `.card-back` pré-rodada; altura mínima, texto com `overflow-wrap: anywhere` dentro dos limites a 320 px; `@media (prefers-reduced-motion: reduce)` remove a transição (research.md R4); classe utilitária `.no-anim .card-inner { transition: none }` usada por T010 para trocar de cartão sem rotação
- [X] T010 [US1] Em `site/app.js`, handlers de "Sabido"/"A rever": transição "mark" do data-model.md, gravando em `Session.marks` só os valores `"known"`/`"review"` e avançando `Session.position` dentro de 0..T-1; ao avançar, aplicar a regra de apresentação da transição `mark` do data-model.md (troca instantânea): adicionar `.no-anim` ao cartão, `render()`, forçar reflow (ex.: ler `offsetWidth`) e remover `.no-anim`, para que o verso do cartão seguinte nunca fique visível; foco no cartão e anúncio "Cartão N de T" na região `aria-live`; no último cartão, `Session.view = "summary"` (renderizado na US2) (research.md R7)
- [X] T011 [P] [US1] Em `site/styles.css`, botões de marcação lado a lado (empilhados se faltar espaço), cores `--color-known`/`--color-review` com ícone + texto, estado `:disabled` visível mas distinguível, contraste AA em todos os estados
- [X] T012 [US1] Verificação manual: executar quickstart.md A1–A5a e B6–B7; corrigir falhas em `site/app.js`/`site/styles.css`

**Checkpoint**: US1 funcional e verificada isoladamente — MVP.

---

## Phase 4: User Story 2 — Progresso e resumo final (Priority: P2)

**Goal**: indicador "N / T" com barra, resumo no fim com contagens, lista a rever e "Recomeçar".

**Independent Test**: percorrer o baralho com 6 "Sabido" e 4 "A rever"; o progresso avança e o
resumo mostra 6 / 4 e as 4 frentes certas (quickstart.md C9–C11, B8).

- [X] T013 [US2] Em `site/app.js`, dentro de `renderStudy()`, atualizar texto "N / T" e `<progress value max>` a partir de data-model.md `Session.position` (N = position + 1) e `Session.order` (T = length)
- [X] T014 [US2] Em `site/app.js`, `renderSummary()`: contagens derivadas de data-model.md `Session.marks` (`"known"` / `"review"`), lista das frentes marcadas `"review"` pela ordem de estudo via `textContent`, mensagem "Não há cartões a rever." quando R = 0; ao entrar na vista, foco no título "Resumo" e anúncio "Resumo: S sabidos, R a rever" na região `aria-live`
- [X] T015 [US2] Em `site/app.js`, handler de "Recomeçar": `startSession(Session.order)` mantendo a ordem atual (data-model.md `Session.order`), foco no cartão
- [X] T016 [P] [US2] Em `site/styles.css`, estilo do texto de progresso e do `<progress>` (cor `--color-accent`, cantos arredondados, cross-browser via `::-webkit-progress-value`/`::-moz-progress-bar`) e da vista de resumo (contagens destacadas com cor + ícone, lista legível)
- [X] T017 [US2] Verificação manual: executar quickstart.md B8 e C9–C11; corrigir falhas

**Checkpoint**: US1 + US2 funcionam em conjunto; sessão completa com resumo.

---

## Phase 5: User Story 3 — Baralhar (Priority: P3)

**Goal**: botão "Baralhar" (estudo e resumo) que recomeça com nova ordem e marcas limpas.

**Independent Test**: anotar as primeiras frentes, ativar "Baralhar" e confirmar nova ordem com
os mesmos 10 cartões (quickstart.md D12–D14).

- [X] T018 [US3] Em `site/app.js`, `shuffledOrder(previous)`: Fisher–Yates sobre cópia de `previous`, repetindo enquanto o resultado for igual a `previous` (research.md R6); resultado é permutação válida de data-model.md `Session.order`
- [X] T019 [US3] Em `site/app.js`, ligar ambos os botões "Baralhar" (estudo e resumo) a `startSession(shuffledOrder(Session.order))`, foco no cartão e anúncio "Cartão 1 de T"
- [X] T020 [US3] Verificação manual: executar quickstart.md D12–D14; corrigir falhas

**Checkpoint**: todas as histórias funcionais.

---

## Phase 6: Polish & Cross-Cutting Concerns

- [X] T021 [P] Ajustes responsivos em `site/styles.css`: verificar 320, 375, 414, 768 e 1920 px; sem scroll horizontal, cartão com tamanho razoável em desktop (quickstart.md E15–E17)
- [X] T022 Verificar contraste de todos os textos e botões (DevTools/Lighthouse) e afinar tokens em `site/styles.css` até AA (quickstart.md E18, E20)
- [X] T023 Verificar movimento reduzido e leitor de ecrã (quickstart.md E19, F21); corrigir em `site/styles.css`/`site/app.js`
- [X] T024 Verificar separação de dados e erro de dados inválidos (quickstart.md G22–G23) em `site/cards.js`/`site/app.js`
- [X] T025 Rever legibilidade de `site/app.js` (funções curtas, nomes claros, sem código morto) e executar o quickstart.md completo uma última vez
- [X] T026 Verificar desempenho (SC-005 e plan.md Performance Goals): DevTools com rede "Fast 4G" e cache desativada, confirmar página pronta a usar em < 2 s e transferência total de `site/` < 30 KB (quickstart.md H24); reduzir em `site/styles.css`/`site/app.js` se falhar
- [ ] T027 Teste de primeira utilização (SC-001): pessoa que nunca viu a app, sem instruções, cronometrar até virar e marcar o primeiro cartão; < 15 s (quickstart.md H25); se falhar, ajustar rótulos/dicas visuais em `site/index.html`/`site/styles.css`
- [ ] T028 Publicar no Netlify a pasta `site/` via `netlify.toml` (pedir confirmação ao utilizador antes) e repetir quickstart.md A1–A5, E15 e H24 no URL publicado

---

## Dependencies & Execution Order

### Phase Dependencies

- **Setup (Phase 1)**: sem dependências; T002–T004 em paralelo depois de T001 (ou em simultâneo)
- **Foundational (Phase 2)**: depende de T002 (IDs/classes do HTML) e T003 (dados); bloqueia todas as histórias
- **US1 (Phase 3)**: depende da Phase 2
- **US2 (Phase 4)**: depende da US1 (o resumo é atingido ao marcar o último cartão — T010)
- **US3 (Phase 5)**: depende da Phase 2 e de `startSession` (T006); o botão no resumo depende de T014
- **Polish (Phase 6)**: depois das histórias desejadas

### Within Each User Story

- Tarefas em `site/app.js` são sequenciais (mesmo ficheiro)
- Tarefas [P] em `site/styles.css` podem correr ao mesmo tempo que as de `site/app.js`
- Verificação manual é sempre a última tarefa da fase

### Parallel Opportunities

- Phase 1: T002, T003, T004 (três ficheiros diferentes)
- US1: T009 e T011 (CSS) em paralelo com T007 → T008 → T010 (JS)
- US2: T016 (CSS) em paralelo com T013 → T014 → T015 (JS)
- Polish: T021 em paralelo com T024; T027 (pessoa externa) pode decorrer em paralelo com T026

---

## Parallel Example: User Story 1

```bash
# Em paralelo (ficheiros diferentes):
Task: "T009 [P] [US1] Cartão 3D e movimento reduzido em site/styles.css"
Task: "T007 [US1] renderStudy() em site/app.js"   # seguido de T008, T010
# Depois de T007 terminar, T011 pode correr enquanto T008/T010 avançam
```

---

## Implementation Strategy

### MVP First (User Story 1 Only)

1. Phase 1 → Phase 2 → Phase 3 (US1)
2. **PARAR e VERIFICAR**: T012 (quickstart.md A e B6–B7)
3. Já é uma ferramenta de estudo utilizável, publicável se necessário

### Incremental Delivery

1. Setup + Foundational → estrutura pronta
2. + US1 → verificar → MVP
3. + US2 → verificar → sessão completa com resumo
4. + US3 → verificar → baralhar
5. Polish → verificação completa → publicar (T028)

---

## Notes

- Sem dependências nem build: nunca adicionar `package.json` (Princípio I)
- Texto dos cartões só em `site/cards.js`; `site/app.js` não contém conteúdo (Princípio V)
- Inserir texto sempre com `textContent`
- Commit após cada fase ou grupo lógico de tarefas
