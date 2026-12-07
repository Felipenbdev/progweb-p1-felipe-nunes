import { api } from '../api.js';

function preparar({ nome, telefone, email }) {
  const dados = {
    nome: nome.trim(),
    telefone: telefone.trim(),
    email: email.trim(),
  };

  if (!dados.nome || !dados.telefone || !dados.email) {
    throw new Error('Nome, telefone e e-mail são obrigatórios.');
  }

  return dados;
}

export const tutorService = {
  listar() {
    return api.get('/tutores');
  },

  criar(dados) {
    return api.post('/tutores', preparar(dados));
  },

  atualizar(id, dados) {
    return api.put(`/tutores/${id}`, preparar(dados));
  },

  remover(id) {
    return api.delete(`/tutores/${id}`);
  },
};