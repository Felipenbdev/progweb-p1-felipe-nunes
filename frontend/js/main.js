
import { tutorService } from './services/tutorService.js';
import { petService } from './services/petService.js';

import { store } from './state/store.js';
import { petStore } from './state/petStore.js';

import { mostrarAviso, esconderAviso } from './ui/aviso.js';

import {
  mostrarCarregando,
  mostrarErro,
  renderizarTutores,
} from './ui/tutorView.js';

import {
  mostrarPetsCarregando,
  mostrarPetsErro,
  renderizarPets,
  preencherSelectTutores,
} from './ui/petView.js';

// Elementos dos tutores
const formularioTutor = document.querySelector('#form-tutor');
const campoTutorNome = document.querySelector('#tutor-nome');
const campoTutorTelefone = document.querySelector('#tutor-telefone');
const campoTutorEmail = document.querySelector('#tutor-email');
const botaoTutorSalvar = document.querySelector('#tutor-salvar');
const botaoTutorCancelar = document.querySelector('#tutor-cancelar');

// Elementos dos pets
const formularioPet = document.querySelector('#form-pet');
const campoPetNome = document.querySelector('#pet-nome');
const campoPetEspecie = document.querySelector('#pet-especie');
const campoPetIdade = document.querySelector('#pet-idade');
const campoPetTutor = document.querySelector('#pet-tutor');
const botaoPetSalvar = document.querySelector('#pet-salvar');
const botaoPetCancelar = document.querySelector('#pet-cancelar');

let tutorEditandoId = null;
let petEditandoId = null;

// ==============================
// TUTORES
// ==============================

function limparFormularioTutor() {
  formularioTutor.reset();
  tutorEditandoId = null;
  botaoTutorSalvar.textContent = 'Salvar tutor';
  botaoTutorCancelar.classList.add('d-none');
}

function editarTutor(tutor) {
  tutorEditandoId = tutor.id;

  campoTutorNome.value = tutor.nome;
  campoTutorTelefone.value = tutor.telefone;
  campoTutorEmail.value = tutor.email;

  botaoTutorSalvar.textContent = 'Atualizar tutor';
  botaoTutorCancelar.classList.remove('d-none');

  campoTutorNome.focus();
}

async function excluirTutor(tutor) {
  const confirmou = confirm(
    `Deseja realmente excluir o tutor ${tutor.nome}?`
  );

  if (!confirmou) return;

  try {
    await tutorService.remover(tutor.id);
    await carregarTutores();
    await carregarPets();

    mostrarAviso('Tutor excluído com sucesso!');
    document.querySelector('#titulo-tutores').focus();
  } catch (erro) {
    mostrarAviso(erro.message, 'danger');
  }
}

function atualizarListaTutores(tutores) {
  renderizarTutores(tutores, editarTutor, excluirTutor);
  preencherSelectTutores(tutores, campoPetTutor.value);

  renderizarPets(
    petStore.getPets(),
    tutores,
    editarPet,
    excluirPet
  );
}

store.subscribe(atualizarListaTutores);

async function carregarTutores() {
  mostrarCarregando();

  try {
    const tutores = await tutorService.listar();
    store.setTutores(tutores);
  } catch (erro) {
    mostrarErro(erro.message);
    preencherSelectTutores([]);
  }
}

formularioTutor.addEventListener('submit', async (evento) => {
  evento.preventDefault();
  esconderAviso();

  const dados = {
    nome: campoTutorNome.value,
    telefone: campoTutorTelefone.value,
    email: campoTutorEmail.value,
  };

  botaoTutorSalvar.disabled = true;

  try {
    if (tutorEditandoId === null) {
      await tutorService.criar(dados);
      mostrarAviso('Tutor cadastrado com sucesso!');
    } else {
      await tutorService.atualizar(tutorEditandoId, dados);
      mostrarAviso('Tutor atualizado com sucesso!');
    }

    limparFormularioTutor();
    await carregarTutores();
  } catch (erro) {
    mostrarAviso(erro.message, 'danger');
  } finally {
    botaoTutorSalvar.disabled = false;
  }
});

botaoTutorCancelar.addEventListener('click', () => {
  limparFormularioTutor();
  esconderAviso();
});

// ==============================
// PETS
// ==============================

function limparFormularioPet() {
  formularioPet.reset();
  petEditandoId = null;
  botaoPetSalvar.textContent = 'Salvar pet';
  botaoPetCancelar.classList.add('d-none');
}

function editarPet(pet) {
  petEditandoId = pet.id;

  campoPetNome.value = pet.nome;
  campoPetEspecie.value = pet.especie;
  campoPetIdade.value = pet.idade;

  preencherSelectTutores(store.getTutores(), pet.tutorId);

  botaoPetSalvar.textContent = 'Atualizar pet';
  botaoPetCancelar.classList.remove('d-none');

  campoPetNome.focus();
}

async function excluirPet(pet) {
  const confirmou = confirm(
    `Deseja realmente excluir o pet ${pet.nome}?`
  );

  if (!confirmou) return;

  try {
    await petService.remover(pet.id);
    await carregarPets();
    mostrarAviso('Pet excluído com sucesso!');
    document.querySelector('#titulo-pets').focus();
  } catch (erro) {
    mostrarAviso(erro.message, 'danger');
  }
}

function atualizarListaPets(pets) {
  renderizarPets(
    pets,
    store.getTutores(),
    editarPet,
    excluirPet
  );
}

petStore.subscribe(atualizarListaPets);

async function carregarPets() {
  mostrarPetsCarregando();

  try {
    const pets = await petService.listar();
    petStore.setPets(pets);
  } catch (erro) {
    mostrarPetsErro(erro.message);
  }
}

formularioPet.addEventListener('submit', async (evento) => {
  evento.preventDefault();
  esconderAviso();

  const dados = {
    nome: campoPetNome.value,
    especie: campoPetEspecie.value,
    idade: campoPetIdade.value,
    tutorId: campoPetTutor.value,
  };

  botaoPetSalvar.disabled = true;

  try {
    if (petEditandoId === null) {
      await petService.criar(dados);
      mostrarAviso('Pet cadastrado com sucesso!');
    } else {
      await petService.atualizar(petEditandoId, dados);
      mostrarAviso('Pet atualizado com sucesso!');
    }

    limparFormularioPet();
    await carregarPets();
  } catch (erro) {
    mostrarAviso(erro.message, 'danger');
  } finally {
    botaoPetSalvar.disabled = false;
  }
});

botaoPetCancelar.addEventListener('click', () => {
  limparFormularioPet();
  esconderAviso();
});

// ==============================
// INICIALIZAÇÃO
// ==============================

carregarTutores();
carregarPets();
