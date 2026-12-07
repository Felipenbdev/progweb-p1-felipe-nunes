import { db } from '../db.js';

const COLUNAS = `id, tipo, saldo,
  cliente_id AS clienteId, criada_em AS criadaEm`;

export function listar() {
  return db.prepare(`SELECT ${COLUNAS} FROM contas ORDER BY id`).all();
}

export function listarPorCliente(clienteId) {
  return db
    .prepare(`SELECT ${COLUNAS} FROM contas WHERE cliente_id = ? ORDER BY id`)
    .all(clienteId);
}

export function buscarPorId(id) {
  return db.prepare(`SELECT ${COLUNAS} FROM contas WHERE id = ?`).get(id) ?? null;
}

export function criar({ tipo, saldo, clienteId }) {
  const resultado = db
    .prepare(`INSERT INTO contas (tipo, saldo, cliente_id, criada_em)
              VALUES (?, ?, ?, ?)`)
    .run(tipo, Number(saldo), Number(clienteId), new Date().toISOString());
  return buscarPorId(Number(resultado.lastInsertRowid));
}

export function atualizar(id, dados) {
  const atual = buscarPorId(id);
  if (!atual) return null;

  const novo = { ...atual, ...dados };
  db.prepare('UPDATE contas SET tipo = ?, saldo = ?, cliente_id = ? WHERE id = ?')
    .run(novo.tipo, Number(novo.saldo), Number(novo.clienteId), id);
  return buscarPorId(id);
}

export function remover(id) {
  return db.prepare('DELETE FROM contas WHERE id = ?').run(id).changes > 0;
}
