const sqlite3 = require('sqlite3').verbose();

const db = new sqlite3.Database('./database/ecommerce.db', (err) => {
  if (err) {
    console.log(err.message);
  } else {
    console.log('SQLite Database Connected');
  }
});

// Users Table

db.run(`
CREATE TABLE IF NOT EXISTS users (
  id INTEGER PRIMARY KEY AUTOINCREMENT,
  name TEXT,
  email TEXT UNIQUE,
  password TEXT,
  role TEXT DEFAULT 'user'
)
`);

// Products Table

db.run(`
CREATE TABLE IF NOT EXISTS products (
  id INTEGER PRIMARY KEY AUTOINCREMENT,
  name TEXT,
  price INTEGER,
  image TEXT,
  description TEXT
)
`);

// Orders Table

db.run(`
CREATE TABLE IF NOT EXISTS orders (
  id INTEGER PRIMARY KEY AUTOINCREMENT,
  userId INTEGER,
  items TEXT,
  total INTEGER,
  status TEXT DEFAULT 'Pending'
)
`);

module.exports = db;