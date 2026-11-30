# Contract: ficheiro de conteúdo `site/cards.js`

Único ficheiro a editar para mudar o material de estudo (Princípio V). Não contém lógica.

```js
window.CARDS = [
  { id: "html-semantica", front: "O que é HTML semântico?", back: "…" },
  // … mínimo 8 entradas
];
```

Regras:

- Atribui um array a `window.CARDS`; nada mais no ficheiro.
- Cada entrada tem `id`, `front`, `back`, todos strings não vazias; `id` único.
- Texto simples (sem HTML); a aplicação insere-o como texto, nunca como HTML.
- Mínimo 8 entradas; sem máximo definido.
- Carregado em `index.html` antes de `app.js`.

Comportamento perante dados inválidos: ver [data-model.md](../data-model.md) (mensagem de erro
visível).
