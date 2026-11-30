# Contract: interface (controlos, teclado, acessibilidade)

## Vista de estudo

| Elemento | Tipo | Ação | Teclado | Estado |
|----------|------|------|---------|--------|
| Progresso | texto "N / T" + `<progress value=N max=T>` | — | — | atualiza a cada cartão |
| Cartão | `<button>` | vira frente/verso | Enter, Espaço (nativo) | nome acessível indica o lado visível |
| Sabido | `<button>` ✓ + texto | marca e avança | Tab + Enter/Espaço | `disabled` até `seenBack` |
| A rever | `<button>` ↻ + texto | marca e avança | Tab + Enter/Espaço | `disabled` até `seenBack` |
| Baralhar | `<button>` | nova ordem, recomeça | Tab + Enter/Espaço | sempre ativo |

## Vista de resumo

| Elemento | Conteúdo |
|----------|----------|
| Título | "Resumo" (recebe foco ao aparecer) |
| Contagens | "S sabidos" e "R a rever" |
| Lista a rever | frentes dos cartões "a rever"; se R = 0, mensagem "Não há cartões a rever." |
| Recomeçar | `<button>`: mesma ordem, marcas limpas, volta ao cartão 1 |
| Baralhar | `<button>`: nova ordem, marcas limpas, volta ao cartão 1 |

## Acessibilidade transversal

- `<html lang="pt">`; um `<h1>` com o nome da app.
- Ordem de Tab: Cartão → Sabido → A rever → Baralhar.
- Foco visível em todos os controlos (`:focus-visible`, contorno ≥ 3:1 contra o fundo).
- Região `aria-live="polite"` anuncia "Cartão N de T" e "Resumo: S sabidos, R a rever".
- Após marcar, o foco vai para o novo cartão; ao abrir o resumo, para o título.
- Alvos de toque ≥ 44×44 px; contraste de texto ≥ 4.5:1.
- `prefers-reduced-motion: reduce` → virar sem rotação.
