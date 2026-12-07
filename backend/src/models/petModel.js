import { db } from "../db.js";

const colunas = `
  SELECT id, nome, especie, idade, tutor_id AS tutorId
  FROM pets
`;

export function listar() {
  return db.prepare(colunas).all();
}

export function buscarPorId(id) {
  return db.prepare(`${colunas} WHERE id = ?`).get(id) ?? null;
}

export function buscarPorTutor(tutorId) {
  return db.prepare(`${colunas} WHERE tutor_id = ?`).all(tutorId);
}

export function criar(dados) {
  const resultado = db
    .prepare("INSERT INTO pets (nome, especie, idade, tutor_id) VALUES (?, ?, ?, ?)")
    .run(dados.nome, dados.especie, dados.idade, dados.tutorId);
  return buscarPorId(Number(resultado.lastInsertRowid));
}

export function atualizar(id, dados) {
  const resultado = db
    .prepare(
      "UPDATE pets SET nome = ?, especie = ?, idade = ?, tutor_id = ? WHERE id = ?"
    )
    .run(dados.nome, dados.especie, dados.idade, dados.tutorId, id);
  return resultado.changes ? buscarPorId(id) : null;
}

export function remover(id) {
  return db.prepare("DELETE FROM pets WHERE id = ?").run(id).changes > 0;
}
