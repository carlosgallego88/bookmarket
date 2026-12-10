const db = require('../db/database');

const findByEmail = (email) => {
  return db.prepare(`
    SELECT *
    FROM users
    WHERE email = ?
  `).get(email);
};

const findById = (id) => {
  return db.prepare(`
    SELECT id, name, email, role, created_at
    FROM users
    WHERE id = ?
  `).get(id);
};

const createUser = (name, email, password, role) => {
  const result = db.prepare(`
    INSERT INTO users (name, email, password, role)
    VALUES (?, ?, ?, ?)
  `).run(name, email, password, role);

  return findById(result.lastInsertRowid);
};

const updateUser = (id, name, email) => {
  db.prepare(`
    UPDATE users
    SET name = ?, email = ?
    WHERE id = ?
  `).run(name, email, id);

  return findById(id);
};

module.exports = {
  findByEmail,
  findById,
  createUser,
  updateUser
};