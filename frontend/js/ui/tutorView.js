const linhas = document.querySelector('#tutores-linhas');
const carregando = document.querySelector('#tutores-carregando');
const vazio = document.querySelector('#tutores-vazio');
const erro = document.querySelector('#tutores-erro');
const sucesso = document.querySelector('#tutores-sucesso');

export function mostrarCarregando() {
  carregando.classList.remove('d-none');
  vazio.classList.add('d-none');
  erro.classList.add('d-none');
  sucesso.classList.add('d-none');
}

export function mostrarErro(mensagem) {
  carregando.classList.add('d-none');
  vazio.classList.add('d-none');
  erro.classList.remove('d-none');
  sucesso.classList.add('d-none');
  erro.textContent = mensagem;
}

export function mostrarVazio() {
  carregando.classList.add('d-none');
  vazio.classList.remove('d-none');
  erro.classList.add('d-none');
  sucesso.classList.add('d-none');
}

export function mostrarSucesso(mensagem) {
  carregando.classList.add('d-none');
  vazio.classList.add('d-none');
  erro.classList.add('d-none');
  sucesso.classList.remove('d-none');
  sucesso.textContent = mensagem;
}

export function renderizarTutores(tutores, aoEditar, aoExcluir) {
  linhas.replaceChildren();

  tutores.forEach((tutor) => {
    const linha = document.createElement('tr');

    const colunaNome = document.createElement('td');
    colunaNome.textContent = tutor.nome;

    const colunaTelefone = document.createElement('td');
    colunaTelefone.textContent = tutor.telefone;

    const colunaEmail = document.createElement('td');
    colunaEmail.textContent = tutor.email;

    const colunaAcoes = document.createElement('td');

    const botaoEditar = document.createElement('button');
    botaoEditar.type = 'button';
    botaoEditar.className = 'btn btn-sm btn-outline-primary me-2';
    botaoEditar.textContent = 'Editar';
    botaoEditar.addEventListener('click', () => aoEditar(tutor));

    const botaoExcluir = document.createElement('button');
    botaoExcluir.type = 'button';
    botaoExcluir.className = 'btn btn-sm btn-outline-danger';
    botaoExcluir.textContent = 'Excluir';
    botaoExcluir.addEventListener('click', () => aoExcluir(tutor));

    colunaAcoes.append(botaoEditar, botaoExcluir);
    linha.append(colunaNome, colunaTelefone, colunaEmail, colunaAcoes);
    linhas.appendChild(linha);
  });

  if (tutores.length === 0) {
    mostrarVazio();
  } else {
    carregando.classList.add('d-none');
    vazio.classList.add('d-none');
    erro.classList.add('d-none');
    sucesso.classList.add('d-none');
  }
}