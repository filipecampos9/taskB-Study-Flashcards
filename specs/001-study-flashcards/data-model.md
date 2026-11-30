# Data Model: Study Flashcards

## Card (conteúdo — `site/cards.js`)

| Campo | Tipo | Regras |
|-------|------|--------|
| `id` | string | Único no baralho; não vazio |
| `front` | string | Texto não vazio (pergunta/termo) |
| `back` | string | Texto não vazio (resposta/definição) |

Validação: o baralho tem ≥ 8 cartões (FR-001). Se `window.CARDS` faltar ou tiver < 8 cartões
válidos, a aplicação mostra uma mensagem de erro visível em vez do cartão. Formato exato em
[contracts/cards-data.md](./contracts/cards-data.md).

## Session (estado em memória — `site/app.js`)

| Campo | Tipo | Significado |
|-------|------|-------------|
| `order` | number[] | Índices de `CARDS` pela ordem atual de estudo |
| `position` | number | Índice em `order` do cartão atual (0..T-1) |
| `flipped` | boolean | Cartão atual mostra o verso |
| `seenBack` | boolean | Cartão atual já foi virado pelo menos uma vez (ativa marcação, FR-006) |
| `marks` | Map<id, "known" \| "review"> | Marca de cada cartão avaliado |
| `view` | "study" \| "summary" | Vista visível |

Derivados (não guardados): `total = order.length`; `known`/`review` = contagens em `marks`;
lista a rever = cartões com marca `"review"`, pela ordem de estudo.

## Transições de estado

```text
start / restart:  order mantém-se (restart) ou identidade (start); position=0;
                  flipped=false; seenBack=false; marks vazio; view="study"
shuffle:          order = nova permutação ≠ anterior; resto como restart
flip:             flipped = !flipped; seenBack = true          (só em view="study")
mark(m):          requer seenBack; marks[id atual] = m;
                  se position < total-1 → position++, flipped=false, seenBack=false
                  senão → view="summary"
```

Regra de apresentação na transição `mark`: a troca para o cartão seguinte é **instantânea**
(sem animação de rotação). O cartão anterior pode estar virado; se a rotação de volta fosse
animada, a face de trás mostraria o verso do cartão seguinte durante a animação, revelando a
resposta. A animação aplica-se só à transição `flip`.

Invariante: em `view="summary"`, `marks.size === total` e `known + review === total` (SC-003).
