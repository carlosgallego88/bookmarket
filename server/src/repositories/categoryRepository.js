const db = require('../db/database');

const getAllCategories = () => {
  return db.prepare(`
    SELECT id, name
    FROM categories
    ORDER BY name
  `).all();
};

const getCategoryById = (id) => {
  return db.prepare(`
    SELECT id, name
    FROM categories
    WHERE id = ?
  `).get(id);
};

module.exports = {
  getAllCategories,
  getCategoryById
};