
const linhas = document.querySelector('#pets-linhas');
const carregando = document.querySelector('#pets-carregando');
const vazio = document.querySelector('#pets-vazio');
const erro = document.querySelector('#pets-erro');

export function mostrarPetsCarregando() {
  carregando.classList.remove('d-none');
  vazio.classList.add('d-none');
  erro.classList.add('d-none');
}

export function mostrarPetsErro(mensagem) {
  carregando.classList.add('d-none');
  vazio.classList.add('d-none');
  erro.classList.remove('d-none');
  erro.textContent = mensagem;
}

export function renderizarPets(pets, tutores, aoEditar, aoExcluir) {
  linhas.replaceChildren();

  pets.forEach((pet) => {
    const linha = document.createElement('tr');

    const colunaNome = document.createElement('td');
    colunaNome.textContent = pet.nome;

    const colunaEspecie = document.createElement('td');
    colunaEspecie.textContent = pet.especie;

    const colunaIdade = document.createElement('td');
    colunaIdade.textContent = pet.idade;

    const colunaTutor = document.createElement('td');
    const tutor = tutores.find((item) => item.id === pet.tutorId);
    colunaTutor.textContent = tutor ? tutor.nome : 'Tutor não encontrado';

    const colunaAcoes = document.createElement('td');

    const botaoEditar = document.createElement('button');
    botaoEditar.type = 'button';
    botaoEditar.className = 'btn btn-sm btn-outline-primary me-2';
    botaoEditar.textContent = 'Editar';
    botaoEditar.addEventListener('click', () => aoEditar(pet));

    const botaoExcluir = document.createElement('button');
    botaoExcluir.type = 'button';
    botaoExcluir.className = 'btn btn-sm btn-outline-danger';
    botaoExcluir.textContent = 'Excluir';
    botaoExcluir.addEventListener('click', () => aoExcluir(pet));

    colunaAcoes.append(botaoEditar, botaoExcluir);
    linha.append(
      colunaNome,
      colunaEspecie,
      colunaIdade,
      colunaTutor,
      colunaAcoes
    );

    linhas.appendChild(linha);
  });

  carregando.classList.add('d-none');
  erro.classList.add('d-none');

  if (pets.length === 0) {
    vazio.classList.remove('d-none');
  } else {
    vazio.classList.add('d-none');
  }
}

export function preencherSelectTutores(tutores, tutorSelecionado = '') {
  const select = document.querySelector('#pet-tutor');

  select.replaceChildren();

  const opcaoInicial = document.createElement('option');
  opcaoInicial.value = '';
  opcaoInicial.textContent = 'Selecione um tutor';
  select.appendChild(opcaoInicial);

  tutores.forEach((tutor) => {
    const opcao = document.createElement('option');
    opcao.value = tutor.id;
    opcao.textContent = tutor.nome;

    if (Number(tutorSelecionado) === tutor.id) {
      opcao.selected = true;
    }

    select.appendChild(opcao);
  });

  select.disabled = tutores.length === 0;
}
