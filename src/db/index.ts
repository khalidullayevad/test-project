import Database from "better-sqlite3";

const db = new Database("users.db");

db.prepare(`
    CREATE TABLE IF NOT EXISTS users (
         id INTEGER PRIMARY KEY AUTOINCREMENT,
         name TEXT,
         email TEXT UNIQUE,
         password TEXT,
         bitrix_id INTEGER
    )
`).run();

export default db;
