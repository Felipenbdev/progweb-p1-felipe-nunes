# Pet Shop — Projeto 1

Sistema web para cadastrar tutores e seus pets, desenvolvido como Projeto 1 da disciplina Programação Web (UEPB, 2026.2).

- **Aplicação:** a publicar na Vercel
- **API:** a publicar no Render
- **Vídeo de apresentação:** a gravar

## Tecnologias

- Backend: Node.js 22+, Express 5 e SQLite (`node:sqlite`, SQL puro)
- Frontend: HTML, CSS, Bootstrap 5 e JavaScript puro com ES Modules e `fetch`

## Como rodar localmente

Pré-requisito: Node.js 22 ou superior.

```bash
# API, no primeiro terminal
cd backend
npm install
cp .env.example .env
npm run dev
```

```bash
# Frontend, em outro terminal, na raiz do repositório
npx http-server frontend -p 5500 -c-1
```

Abra http://localhost:5500. O banco `backend/banco.db` é criado automaticamente; os registros locais permanecem após reiniciar a API.

## Rotas da API

| Método | Rota | O que faz | Respostas principais |
|---|---|---|---|
| GET | `/health` | Verifica a API | 200 |
| GET | `/tutores` | Lista tutores | 200 |
| GET | `/tutores/:id` | Busca tutor | 200, 404 |
| POST | `/tutores` | Cadastra tutor | 201, 400, 409 |
| PUT | `/tutores/:id` | Atualiza tutor | 200, 400, 404, 409 |
| DELETE | `/tutores/:id` | Remove tutor sem pets | 204, 404, 409 |
| GET | `/pets` | Lista pets | 200 |
| GET | `/pets/:id` | Busca pet | 200, 404 |
| POST | `/pets` | Cadastra pet | 201, 400, 422 |
| PUT | `/pets/:id` | Atualiza pet | 200, 400, 404, 422 |
| DELETE | `/pets/:id` | Remove pet | 204, 404 |

Erros seguem o formato `{ "erro": "mensagem" }`.

## Regras de negócio

- Nome, telefone e e-mail do tutor são obrigatórios; e-mail é único (409 se repetido).
- Nome, espécie, idade e tutorId do pet são obrigatórios; idade deve ser inteiro não negativo.
- O tutor informado precisa existir (422); tutores com pets não podem ser removidos (409: “Tutor possui pets. Remova os pets primeiro.”).

## Estrutura

```text
backend/src/
  routes/        mapeia URL para controller
  controllers/   lê a requisição, chama o service e responde
  services/      aplica regras de negócio
  models/        consulta e altera dados com SQL
  middleware/    logger e tratamento de erros
  db.js          conexão, schema e dados fictícios de demonstração
frontend/js/
  api.js         camada HTTP (fetch)
  services/      operações da tela
  state/         estado da aplicação
  ui/            renderização da tela
MODELAGEM.md     modelagem do domínio
s1/ … s4/        exercícios e entregas das semanas anteriores
```

## Autor

Felipe Batista Nunes · Ciência da Computação · UEPB
