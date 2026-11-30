# Quickstart: correr e verificar manualmente

## Correr

- Local: abrir `site/index.html` no browser (duplo clique). Sem instalação.
- Netlify: ligar o repositório (o `netlify.toml` publica `site/`) ou arrastar a pasta `site/`
  para o Netlify Drop.

## Verificação manual (critério de aceitação — Princípio VI)

Marcar cada passo como passou/falhou. Referências aos requisitos entre parênteses.

### A. Estudo (US1)

1. Ao abrir, vê-se "1 / 10" e a frente do primeiro cartão. (FR-003, FR-008) ✅
2. "Sabido" e "A rever" estão desativados. (FR-006) ✅
3. Clicar no cartão → mostra o verso com animação de rotação. Clicar outra vez → frente. (FR-004, FR-014) ✅
4. Após virar, "Sabido" e "A rever" ficam ativos. (FR-006) ✅
5. Clicar "Sabido" → aparece "2 / 10", frente do cartão 2, barra avança. (FR-007, FR-008)✅
   5a. Com o cartão virado (verso visível), clicar "A rever" e observar a troca: o novo cartão
   aparece logo de frente, **sem rotação** e sem nunca mostrar o seu verso. Repetir com o
   painel Animations do DevTools a 10% de velocidade para confirmar. (data-model.md, transição `mark`)✅

### B. Teclado (SC-002)

6. Recarregar. Só com teclado: Tab até ao cartão, Espaço vira, Enter vira de volta. (FR-005) ✅
7. Foco visível em cada controlo ao usar Tab. (FR-013) ✅
8. Completar o baralho inteiro até ao resumo sem rato. ✅

### C. Resumo (US2)

9. Marcar 6 "Sabido" e 4 "A rever" → resumo mostra 6 e 4, e lista as 4 frentes certas. (FR-009, SC-003) ✅
10. "Recomeçar" → "1 / 10", mesma ordem de antes, botões de marcação desativados. (FR-010) ✅
11. Marcar tudo "Sabido" → resumo mostra 10 e 0 e "Não há cartões a rever." (Edge case) ✅

### D. Baralhar (US3)

12. Anotar as 3 primeiras frentes; "Baralhar" → ordem diferente, "1 / 10", marcas limpas. (FR-011) ✅
13. Percorrer o baralho baralhado: 10 cartões, nenhum repetido. (US3-2) ✅
14. "Baralhar" a partir do resumo também funciona. (FR-011) ✅

### E. Responsivo e visual (US-all)

15. DevTools, 320 px de largura: sem scroll horizontal, texto legível, botões tocáveis. (FR-012, SC-004) ✅
16. 1920 px: layout centrado, cartão com tamanho razoável. (FR-012) ✅
17. Cartão com o verso mais longo a 320 px: texto dentro dos limites. (Edge case) ✅
18. Verificar contraste de texto e botões com uma ferramenta (ex.: DevTools/Lighthouse): AA. (FR-013, SC-006) ✅
19. Ativar "reduzir movimento" no sistema → o cartão vira sem rotação. (FR-014) ✅
20. Estudo e resumo usam a mesma paleta e tipografia; Sabido/A rever distinguem-se por ícone+texto. (FR-015) ✅

### F. Leitor de ecrã (FR-016)

21. Com VoiceOver/NVDA: ao marcar, é anunciado "Cartão N de 10"; no fim, "Resumo: S sabidos, R a rever". ✅

### G. Dados (Princípio V)

22. Editar o texto de um cartão em `site/cards.js`, recarregar → alteração visível sem tocar em `app.js`. ✅
23. Apagar `cards.js` temporariamente (ou deixar < 8 cartões) → mensagem de erro visível. ✅

### H. Desempenho e primeira utilização

24. DevTools → Network: cache desativada, throttling "Fast 4G", recarregar. O cartão 1 está
    visível e clicável em < 2 s, e o total transferido é < 30 KB. (SC-005, plan.md) ✅
25. Pedir a uma pessoa que nunca viu a app para "estudar o primeiro cartão", sem mais
    instruções. Cronometrar desde a página visível até ter virado e marcado o cartão 1:
    < 15 s. (SC-001) ✅
