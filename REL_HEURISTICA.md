# Relatório de Avaliação Heurística — Projeto 1

- Autor(a): Felipe Nunes
- Projeto: Pet Shop — gerenciamento de tutores e pets
- O que foi avaliado: código do frontend local (`frontend/`); os serviços e rotas locais foram inspecionados para entender as mensagens da API.
- Navegador: avaliação automatizada não concluída; o Lighthouse não encontrou uma instalação Chrome utilizável neste ambiente.

## Lighthouse (Acessibilidade, Desktop)

- Antes das correções: não medido. O Lighthouse foi instalado/iniciado, mas não conseguiu iniciar o navegador disponível.
- Depois das correções: não medido pelo mesmo motivo.
- A atividade pede as duas notas; abra `frontend/` pelo servidor local e rode Chrome/Edge → F12 → Lighthouse → Accessibility/Desktop para preencher.

## Teste do teclado

- Cadastro só com teclado: o HTML oferece campos e botões nativos; o fluxo completo não foi concluído nesta sessão.
- Foco visível: o CSS do projeto não remove o foco do Bootstrap; não foi confirmado visualmente.
- Depois de remover um item, o foco agora vai ao título da respectiva lista (correção `df48070`).

## Problemas encontrados

### Problema 1 — Avisos da SPA
- Onde: aviso global no topo do frontend.
- O que observei: o mesmo alerta é usado para sucesso e erro, e não declara uma região de anúncio educada para atualizações comuns; uma mensagem de sucesso pode interromper a leitura corrente.
- Heurística violada: 1 — Visibilidade do status do sistema; acessibilidade (anúncio de estado em SPA).
- Gravidade: 2.
- Correção: `role="status"` e `aria-live="polite"`.
- Evidência: inspeção de `frontend/index.html` antes da correção.

### Problema 2 — Foco após exclusão
- Onde: listas de tutores e pets.
- O que observei: a linha que contém o botão de exclusão sai do DOM depois da operação; não havia destino de foco explícito após recarregar a lista.
- Heurística violada: 3 — Controle e liberdade; acessibilidade e foco em SPA.
- Gravidade: 2.
- Correção: transferir o foco para o título da lista correspondente após a exclusão.
- Evidência: inspeção dos manipuladores de exclusão e das listas antes da correção.

### Problema 3 — Ações com nomes repetidos
- Onde: tabelas de tutores e pets.
- O que observei: cada linha usa botões com os nomes genéricos “Editar” e “Excluir”; ao percorrer controles sem contexto de linha, não se distingue a pessoa ou o pet associado.
- Heurística violada: 6 — Reconhecer em vez de lembrar; acessibilidade (nome acessível contextual).
- Gravidade: 2.
- Correção proposta: acrescentar nomes acessíveis, por exemplo “Editar tutor Ana” e “Excluir pet Bob”.

### Problema 4 — Campo telefone sem orientação de formato
- Onde: cadastro e edição de tutor.
- O que observei: o campo telefone é texto obrigatório, sem dica visível nem formato validado no navegador.
- Heurística violada: 5 — Prevenção de erros; 10 — Ajuda e documentação.
- Gravidade: 2.
- Correção proposta: indicar o formato aceito e aplicar uma validação compatível com o formato adotado pela API.

### Problema 5 — Falha de carregamento sem anúncio
- Onde: tabelas e estados de erro de tutores/pets.
- O que observei: a interface mostra blocos de carregamento e erro, mas eles não são regiões vivas; uma atualização sem recarregar pode não ser anunciada a quem usa leitor de tela.
- Heurística violada: 1 — Visibilidade do status; acessibilidade (anúncio de estado em SPA).
- Gravidade: 2.
- Correção proposta: anunciar carregamento e falhas com regiões `role="status"`/`role="alert"` conforme urgência.

## Correções feitas

| Problema | O que mudei | Commit |
|---|---|---|
| 1 | Anúncio educado da mensagem global com `role="status"` e `aria-live="polite"` | `60f2b27` |
| 2 | Títulos focáveis e foco transferido para a lista após excluir tutor ou pet | `df48070` |

## Resumo

- Total de problemas: 5.
- De gravidade 3 ou 4: 0.
- De acessibilidade: 4 · Específicos de SPA: 2.
- Os 3 que vou resolver no Projeto 2 (protótipo da próxima semana):
  1. Problema 3: nomes acessíveis contextuais ajudam a diferenciar ações repetidas.
  2. Problema 4: orientar telefone reduz entradas inválidas.
  3. Problema 5: anunciar carregamento e falhas deixa os estados da SPA perceptíveis.

> Pendência de verificação: preencher as notas Lighthouse antes/depois e confirmar o fluxo completo pelo teclado em Chrome ou Edge. Este ambiente não iniciou o navegador exigido pelo Lighthouse.
