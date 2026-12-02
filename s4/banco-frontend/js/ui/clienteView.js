const carregando = document.querySelector('#clientes-carregando');
const erro = document.querySelector('#clientes-erro');
const erroMsg = document.querySelector('#clientes-erro-msg');
const vazio = document.querySelector('#clientes-vazio');
const sucesso = document.querySelector('#clientes-sucesso');
const linhas = document.querySelector('#clientes-linhas');

export function mostrarCarregando() {
  carregando.classList.remove('d-none');
  erro.classList.add('d-none');
  vazio.classList.add('d-none');
  sucesso.classList.add('d-none');
}

export function mostrarErro(mensagem) {
  carregando.classList.add('d-none');
  erro.classList.remove('d-none');
  erroMsg.textContent = mensagem;
  vazio.classList.add('d-none');
  sucesso.classList.add('d-none');
}

export function renderizarClientes(clientes) {
  carregando.classList.add('d-none');
  erro.classList.add('d-none');

  if (clientes.length === 0) {
    vazio.classList.remove('d-none');
    sucesso.classList.add('d-none');
    return;
  }

  vazio.classList.add('d-none');
  sucesso.classList.remove('d-none');

  linhas.innerHTML = '';

  clientes.forEach((cliente) => {
    const tr = document.createElement('tr');

    tr.innerHTML = `
      <td>${cliente.id}</td>
      <td>${cliente.nome}</td>
      <td>${cliente.cpf}</td>
      <td>${cliente.email ?? '-'}</td>
      <td class="text-end">
        <button class="btn btn-sm btn-outline-primary me-1"
          data-acao="editar" data-id="${cliente.id}">
          Editar
        </button>
        <button class="btn btn-sm btn-outline-danger"
          data-acao="excluir" data-id="${cliente.id}">
          Excluir
        </button>
      </td>
    `;

    linhas.appendChild(tr);
  });
}