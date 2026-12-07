import { DatabaseSync } from "node:sqlite";

const arquivo = process.env.DB_FILE ?? "banco.db";
export const db = new DatabaseSync(arquivo);

db.exec("PRAGMA foreign_keys = ON");

db.exec(`
  CREATE TABLE IF NOT EXISTS tutores (
    id INTEGER PRIMARY KEY AUTOINCREMENT,
    nome TEXT NOT NULL,
    telefone TEXT NOT NULL,
    email TEXT NOT NULL UNIQUE
  );

  CREATE TABLE IF NOT EXISTS pets (
    id INTEGER PRIMARY KEY AUTOINCREMENT,
    nome TEXT NOT NULL,
    especie TEXT NOT NULL,
    idade INTEGER NOT NULL CHECK (idade >= 0),
    tutor_id INTEGER NOT NULL REFERENCES tutores(id) ON DELETE RESTRICT
  );
`);

// Dados fictícios para a demonstração em serviços com disco efêmero.
const { total } = db.prepare("SELECT COUNT(*) AS total FROM tutores").get();
if (total === 0) {
  const inserirTutor = db.prepare(
    "INSERT INTO tutores (nome, telefone, email) VALUES (?, ?, ?)"
  );
  const inserirPet = db.prepare(
    "INSERT INTO pets (nome, especie, idade, tutor_id) VALUES (?, ?, ?, ?)"
  );

  const ana = inserirTutor.run("Ana Silva", "83900000001", "ana@exemplo.com");
  const bruno = inserirTutor.run("Bruno Lima", "83900000002", "bruno@exemplo.com");
  inserirPet.run("Pipoca", "Gato", 2, ana.lastInsertRowid);
  inserirPet.run("Bento", "Cachorro", 4, bruno.lastInsertRowid);
}
