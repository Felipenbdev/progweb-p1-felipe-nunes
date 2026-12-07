import * as contaService from '../services/contaService.js';

export function listar(req, res) {
  res.status(200).json(contaService.listarContas(req.query.clienteId));
}

export function buscarPorId(req, res) {
  res.status(200).json(contaService.buscarConta(Number(req.params.id)));
}

export function criar(req, res) {
  res.status(201).json(contaService.criarConta(req.body));
}

export function atualizar(req, res) {
  res.status(200).json(contaService.atualizarConta(Number(req.params.id), req.body));
}

export function remover(req, res) {
  contaService.removerConta(Number(req.params.id));
  res.status(204).end();
}
