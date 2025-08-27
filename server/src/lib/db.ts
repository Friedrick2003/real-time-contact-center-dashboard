import path from 'path'
import fs from 'fs'
import Database from 'better-sqlite3'

const DB_PATH = process.env.DATABASE_URL || path.join(__dirname, '..', 'data', 'contacts.db')
export let db: Database.Database

export function initDb(){
  const dir = path.dirname(DB_PATH)
  if (!fs.existsSync(dir)) fs.mkdirSync(dir, { recursive: true })
  db = new Database(DB_PATH)
  db.exec(`
    CREATE TABLE IF NOT EXISTS contacts (
      id TEXT PRIMARY KEY,
      name TEXT NOT NULL,
      email TEXT,
      phone TEXT,
      company TEXT,
      tags TEXT,
      notes TEXT,
      lastUpdated INTEGER
    );
    CREATE TABLE IF NOT EXISTS users (
      id TEXT PRIMARY KEY,
      username TEXT UNIQUE,
      passwordHash TEXT
    );
  `)
}
