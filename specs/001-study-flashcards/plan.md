# Implementation Plan: Study Flashcards

**Branch**: `001-study-flashcards` | **Date**: 2026-11-30 | **Spec**: [spec.md](./spec.md)

**Input**: Feature specification from `/specs/001-study-flashcards/spec.md`

## Summary

Aplicação de página única para estudar um baralho de 10 cartões: virar com clique/teclado,
marcar "Sabido"/"A rever", ver progresso, baralhar e ver resumo final com opção de recomeçar.
Abordagem técnica (Opção A, escolhida pelo utilizador): HTML + CSS + JavaScript nativos, sem
dependências e sem etapa de build; conteúdo num ficheiro de dados próprio; publicação estática
no Netlify a partir da pasta `site/`.

## Technical Context

**Language/Version**: HTML5, CSS3, JavaScript ES2020 (scripts clássicos, sem módulos)

**Primary Dependencies**: nenhuma

**Storage**: N/A — estado só em memória; recarregar recomeça (spec, Assumptions)

**Testing**: verificação manual guiada por [quickstart.md](./quickstart.md) (Princípio VI);
sem framework de testes

**Target Platform**: versões atuais de Chrome, Firefox e Safari, desktop e mobile

**Project Type**: site estático de página única

**Performance Goals**: pronto a usar em < 2 s em 4G (SC-005); total da página < 30 KB

**Constraints**: sem backend; sem pedidos de rede externos (fontes/CDN); funciona aberto
diretamente do disco (`file://`); 320–1920 px sem scroll horizontal

**Scale/Scope**: 1 baralho, 10 cartões, 2 vistas (estudo, resumo), 1 utilizador local

## Constitution Check

*GATE: Must pass before Phase 0 research. Re-check after Phase 1 design.*

| Princípio | Verificação | Estado |
|-----------|-------------|--------|
| I. Simplicidade e dependências mínimas | Zero dependências, zero build; só APIs nativas | ✅ |
| II. Código legível e organizado | HTML/CSS/JS em ficheiros separados; funções curtas por responsabilidade (render, flip, mark, shuffle) | ✅ |
| III. Responsiva (mobile-first) | CSS mobile-first, 320 px mínimo, alvos ≥ 44×44 px | ✅ |
| IV. Acessibilidade básica | `<button>` nativos, foco visível, contraste AA, `aria-live`, `lang="pt"`, `prefers-reduced-motion` | ✅ |
| V. Dados separados da lógica | Conteúdo só em `site/cards.js`; `app.js` não contém texto de cartões | ✅ |
| VI. Verificável manualmente | Cada FR mapeado para um passo em quickstart.md | ✅ |
| Restrições: estático/Netlify | `netlify.toml` publica `site/` sem comando de build | ✅ |

**Pós-design (Phase 1)**: reavaliado — sem violações. Complexity Tracking vazio.

## Project Structure

### Documentation (this feature)

```text
specs/001-study-flashcards/
├── plan.md              # Este ficheiro
├── research.md          # Phase 0
├── data-model.md        # Phase 1
├── quickstart.md        # Phase 1 — guia de verificação manual
├── contracts/
│   ├── cards-data.md    # Formato do ficheiro de conteúdo
│   └── ui.md            # Controlos, teclado e anúncios acessíveis
└── tasks.md             # Phase 2 (/speckit-tasks — não criado aqui)
```

### Source Code (repository root)

```text
site/                    # Tudo o que é publicado (e só isto)
├── index.html           # Estrutura: cabeçalho, vista de estudo, vista de resumo
├── styles.css           # Tokens (cores, tipografia, espaçamento), layout, animação do cartão
├── cards.js             # DADOS: window.CARDS = [{ id, front, back }, ...]
└── app.js               # LÓGICA: estado da sessão, render, eventos

netlify.toml             # publish = "site", sem build
```

**Structure Decision**: uma pasta `site/` isola o que é publicado de `specs/`, `.specify/` e
`.claude/`, que não devem ir para produção. `cards.js` é carregado antes de `app.js` como
script clássico, para a página funcionar também com duplo clique (`file://`). Ver
[research.md](./research.md) para as decisões.

## Complexity Tracking

Sem violações da constituição — secção não aplicável.
