# Documentação das Telas — Pet Shop

## 1. Tela de Tutores

A tela permite cadastrar, consultar, editar e excluir tutores.

### Estados da interface

- **Carregando:** exibido enquanto a aplicação busca os tutores na API.
- **Vazio:** exibido quando não existem tutores cadastrados.
- **Erro:** exibido quando ocorre uma falha na comunicação com a API.
- **Sucesso:** mensagens de confirmação aparecem após operações realizadas com sucesso.

### Funcionalidades

- Cadastro com nome, telefone e e-mail.
- Edição dos dados de um tutor.
- Exclusão com confirmação.
- Validação de campos obrigatórios.

## 2. Tela de Pets

A tela permite cadastrar, consultar, editar e excluir pets.

### Estados da interface

- **Carregando:** exibido enquanto os pets são buscados na API.
- **Vazio:** exibido quando não existem pets cadastrados.
- **Erro:** exibido quando ocorre uma falha na comunicação com a API.
- **Sucesso:** mensagens de confirmação aparecem após operações realizadas com sucesso.

### Funcionalidades

- Cadastro com nome, espécie, idade e tutor responsável.
- Seleção do tutor por meio de um campo `<select>` preenchido com os tutores cadastrados.
- Edição dos dados do pet.
- Exclusão com confirmação.
- Validação da idade como número inteiro maior ou igual a zero.

## 3. Tratamento de erros da API

O frontend apresenta mensagens de erro retornadas pelo backend.

### Exemplo: e-mail de tutor duplicado

Ao tentar cadastrar dois tutores com o mesmo e-mail, o backend retorna:

- **Status HTTP:** 409 Conflict.
- **Mensagem:** "Já existe um tutor cadastrado com esse e-mail."

O frontend apresenta a mensagem ao usuário por meio de um alerta de erro, sem cadastrar o tutor duplicado.