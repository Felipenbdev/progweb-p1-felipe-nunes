import { db } from '../db.js';

export function listar() {
  return db.prepare('SELECT * FROM clientes ORDER BY id').all();
}

export function buscarPorId(id) {
  return db.prepare('SELECT * FROM clientes WHERE id = ?').get(id) ?? null;
}

export function buscarPorCpf(cpf) {
  return db.prepare('SELECT * FROM clientes WHERE cpf = ?').get(cpf) ?? null;
}

export function criar({ nome, cpf, email }) {
  const resultado = db
    .prepare('INSERT INTO clientes (nome, cpf, email) VALUES (?, ?, ?)')
    .run(nome, cpf, email ?? null);
  return buscarPorId(Number(resultado.lastInsertRowid));
}

export function atualizar(id, dados) {
  const atual = buscarPorId(id);
  if (!atual) return null;

  const novo = { ...atual, ...dados };
  db.prepare('UPDATE clientes SET nome = ?, cpf = ?, email = ? WHERE id = ?')
    .run(novo.nome, novo.cpf, novo.email ?? null, id);
  return buscarPorId(id);
}

export function remover(id) {
  return db.prepare('DELETE FROM clientes WHERE id = ?').run(id).changes > 0;
}
