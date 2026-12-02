import { api } from '../api.js';

export const clienteService = {
  listar() {
    return api.get('/clientes');
  },

  cadastrar(dados) {
    return api.post('/clientes', dados);
  },

  atualizar(id, dados) {
    return api.put(`/clientes/${id}`, dados);
  },

  excluir(id) {
    return api.delete(`/clientes/${id}`);
  },
};