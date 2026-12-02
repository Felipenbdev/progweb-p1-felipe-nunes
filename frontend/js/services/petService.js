
import { api } from '../api.js';

function preparar({ nome, especie, idade, tutorId }) {
  const dados = {
    nome: nome.trim(),
    especie: especie.trim(),
    idade: Number(idade),
    tutorId: Number(tutorId),
  };

  if (
    !dados.nome ||
    !dados.especie ||
    idade === '' ||
    !Number.isInteger(dados.idade) ||
    dados.idade < 0 ||
    !Number.isInteger(dados.tutorId) ||
    dados.tutorId <= 0
  ) {
    throw new Error('Preencha todos os campos corretamente.');
  }

  return dados;
}

export const petService = {
  listar() {
    return api.get('/pets');
  },

  criar(dados) {
    return api.post('/pets', preparar(dados));
  },

  atualizar(id, dados) {
    return api.put(`/pets/${id}`, preparar(dados));
  },

  remover(id) {
    return api.delete(`/pets/${id}`);
  },
};
