import * as contaModel from '../models/contaModel.js';
import * as clienteModel from '../models/clienteModel.js';
import { erro } from '../utils/erro.js';

const TIPOS = ['corrente', 'poupanca'];

export function listarContas(clienteId) {
  if (clienteId) return contaModel.listarPorCliente(Number(clienteId));
  return contaModel.listar();
}

export function buscarConta(id) {
  const conta = contaModel.buscarPorId(id);
  if (!conta) throw erro(404, 'Conta não encontrada');
  return conta;
}

export function criarConta({ tipo, saldo, clienteId } = {}) {
  if (!tipo || saldo === undefined || !clienteId) {
    throw erro(400, 'Campos "tipo", "saldo" e "clienteId" são obrigatórios');
  }
  if (!TIPOS.includes(tipo)) throw erro(400, 'Tipo de conta inválido');
  if (!clienteModel.buscarPorId(Number(clienteId))) {
    throw erro(422, 'Cliente informado não existe');
  }
  return contaModel.criar({ tipo, saldo, clienteId });
}

export function atualizarConta(id, dados = {}) {
  const atual = buscarConta(id);
  const novosDados = {
    tipo: dados.tipo ?? atual.tipo,
    saldo: dados.saldo ?? atual.saldo,
    clienteId: dados.clienteId ?? atual.clienteId,
  };

  if (!TIPOS.includes(novosDados.tipo)) throw erro(400, 'Tipo de conta inválido');
  if (!Number.isFinite(Number(novosDados.saldo))) throw erro(400, 'Saldo inválido');
  if (!clienteModel.buscarPorId(Number(novosDados.clienteId))) {
    throw erro(422, 'Cliente informado não existe');
  }

  return contaModel.atualizar(id, novosDados);
}

export function removerConta(id) {
  buscarConta(id);
  contaModel.remover(id);
}
