# Achados — painel de clientes da S6

Avaliei o painel com a lista inicial visível e tentei cadastrar Davi Melo (CPF `111.222.333-44`, `davi@exemplo.com`). O clique em “POST” não acrescentou uma linha à tabela. Os achados abaixo descrevem o comportamento/visual, sem atribuir causa interna.

| # | O que observei | Heurística | Gravidade | Correção proposta |
|---|---|---|---:|---|
| A1 | Depois de tentar salvar Davi, a tabela continuou com Ana, Bruno e Carla; não apareceu confirmação nem explicação do resultado. | 1. Visibilidade do status | 2 | Mostrar “Salvando…” e uma confirmação ou mensagem de erro persistente. |
| A2 | Os campos mostram `nm_cliente`, `nr_doc` e `ds_email`, termos técnicos em vez de nomes para quem está preenchendo. | 2. Correspondência com o mundo real | 2 | Usar rótulos “Nome completo”, “CPF” e “E-mail”. |
| A3 | O controle “POST” parece um botão, mas não integra a sequência normal de controles do teclado. | 7. Flexibilidade e eficiência | 2 | Usar um botão de envio dentro de um formulário real. |
| A4 | Os controles de remoção aparecem como “alt ✕”; o nome da pessoa não é indicado junto à ação. | 6. Reconhecer em vez de lembrar | 2 | Dar nomes acessíveis como “Remover Ana Lima” e pedir confirmação. |
| A5 | A tabela não apresenta cabeçalhos semânticos para nome, documento e e-mail. | Acessibilidade / estrutura de tabela | 2 | Usar `<thead>`, `<th>` e `scope="col"`. |
| A6 | O título principal é seguido por títulos de nível 4, sem níveis intermediários. | Acessibilidade / hierarquia | 2 | Organizar a sequência como h1 e h2. |
| A7 | A faixa de depuração mostra versão, número de requisições e ambiente junto ao conteúdo dos clientes. | 8. Design estético e minimalista | 2 | Remover informação de desenvolvimento da tela do usuário. |
| A8 | Os textos pequenos e cinza-claro têm contraste fraco; ao navegar com Tab, o destaque de foco é removido. | Acessibilidade / contraste e foco | 2 | Restaurar contraste adequado e contorno `:focus-visible`. |

## Correções aplicadas

- A6: idioma, título, texto da página, landmarks e hierarquia semântica — `982850c`.
- A7: contraste e foco visível — `1ef4c0f`.
- A8: formulário acessível, tabela com cabeçalhos, status, validação e ações reais — `fd3cc90`.
