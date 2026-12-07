import { db } from "../db.js";

export function listar() {
  return db.prepare("SELECT id, nome, telefone, email FROM tutores").all();
}

export function buscarPorId(id) {
  return db
    .prepare("SELECT id, nome, telefone, email FROM tutores WHERE id = ?")
    .get(id) ?? null;
}

export function buscarPorEmail(email) {
  return db
    .prepare("SELECT id, nome, telefone, email FROM tutores WHERE email = ?")
    .get(email) ?? null;
}

export function criar(dados) {
  const resultado = db
    .prepare("INSERT INTO tutores (nome, telefone, email) VALUES (?, ?, ?)")
    .run(dados.nome, dados.telefone, dados.email);
  return buscarPorId(Number(resultado.lastInsertRowid));
}

export function atualizar(id, dados) {
  const resultado = db
    .prepare("UPDATE tutores SET nome = ?, telefone = ?, email = ? WHERE id = ?")
    .run(dados.nome, dados.telefone, dados.email, id);
  return resultado.changes ? buscarPorId(id) : null;
}

export function remover(id) {
  return db.prepare("DELETE FROM tutores WHERE id = ?").run(id).changes > 0;
}
