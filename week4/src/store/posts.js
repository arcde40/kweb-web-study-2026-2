const mysql = require('mysql2/promise');

const pool = mysql.createPool({
  host: process.env.DB_HOST || 'db',
  port: Number(process.env.DB_PORT || 3306),
  user: process.env.DB_USER || 'kweb',
  password: process.env.DB_PASSWORD || '1q2w3e4r',
  database: process.env.DB_NAME || 'kweb_db',
});

const ready = pool.query(`
  CREATE TABLE IF NOT EXISTS posts (
    id         INT AUTO_INCREMENT PRIMARY KEY,
    author     VARCHAR(50),
    content    TEXT NOT NULL,
    created_at TIMESTAMP NOT NULL DEFAULT CURRENT_TIMESTAMP,
    CHECK (content <> '')
  )
`);

async function findAll() {
  await ready;
  const [rows] = await pool.query(
    'SELECT id, author, content, created_at FROM posts ORDER BY id'
  );
  return rows;
}

async function create({ author, content }) {
  await ready;
  const [result] = await pool.query(
    'INSERT INTO posts (author, content) VALUES (?, ?)',
    [author ?? null, content]
  );
  const [rows] = await pool.query(
    'SELECT id, author, content, created_at FROM posts WHERE id = ?',
    [result.insertId]
  );
  return rows[0];
}

async function remove(id) {
  await ready;
  const [result] = await pool.query('DELETE FROM posts WHERE id = ?', [id]);
  return result.affectedRows > 0;
}

async function reset() {
  await ready;
  await pool.query('TRUNCATE TABLE posts');
}
async function close() {
  await pool.end();
}

module.exports = { findAll, create, remove, reset, close };
