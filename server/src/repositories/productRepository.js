const db = require('../db/database');

const getAllProducts = ({
  search = '',
  category = '',
  sort = 'newest',
  page = 1,
  limit = 6
}) => {
  const conditions = [];
  const params = {};

  if (search.trim()) {
    conditions.push(`
      (
        products.name LIKE @search
        OR products.description LIKE @search
      )
    `);

    params.search = `%${search.trim()}%`;
  }

  if (category) {
    conditions.push(
      'products.category_id = @category'
    );

    params.category = Number(category);
  }

  const whereClause =
    conditions.length > 0
      ? `WHERE ${conditions.join(' AND ')}`
      : '';

  let orderClause =
    'ORDER BY products.created_at DESC';

  if (sort === 'oldest') {
    orderClause =
      'ORDER BY products.created_at ASC';
  }

  if (sort === 'price_asc') {
    orderClause =
      'ORDER BY products.price ASC';
  }

  if (sort === 'price_desc') {
    orderClause =
      'ORDER BY products.price DESC';
  }

  const offset =
    (page - 1) * limit;

  const countResult = db.prepare(`
    SELECT COUNT(*) AS total
    FROM products
    ${whereClause}
  `).get(params);

  const products = db.prepare(`
    SELECT
      products.id,
      products.name,
      products.description,
      products.price,
      products.stock,
      products.image,
      products.created_at,
      products.category_id,
      products.seller_id,
      categories.name AS category,
      users.name AS seller
    FROM products
    JOIN categories
      ON products.category_id = categories.id
    JOIN users
      ON products.seller_id = users.id
    ${whereClause}
    ${orderClause}
    LIMIT @limit
    OFFSET @offset
  `).all({
    ...params,
    limit,
    offset
  });

  return {
    products,
    total: countResult.total
  };
};

const getProductById = (id) => {
  return db.prepare(`
    SELECT
      products.id,
      products.name,
      products.description,
      products.price,
      products.stock,
      products.image,
      products.created_at,
      products.seller_id,
      products.category_id,
      categories.name AS category,
      users.name AS seller
    FROM products
    JOIN categories
      ON products.category_id = categories.id
    JOIN users
      ON products.seller_id = users.id
    WHERE products.id = ?
  `).get(id);
};

const createProduct = (
  sellerId,
  categoryId,
  name,
  description,
  price,
  stock,
  image
) => {
  const result = db.prepare(`
    INSERT INTO products
    (
      seller_id,
      category_id,
      name,
      description,
      price,
      stock,
      image
    )
    VALUES (?, ?, ?, ?, ?, ?, ?)
  `).run(
    sellerId,
    categoryId,
    name,
    description,
    price,
    stock,
    image
  );

  return getProductById(
    result.lastInsertRowid
  );
};

const updateProduct = (
  id,
  categoryId,
  name,
  description,
  price,
  stock,
  image
) => {
  db.prepare(`
    UPDATE products
    SET
      category_id = ?,
      name = ?,
      description = ?,
      price = ?,
      stock = ?,
      image = ?
    WHERE id = ?
  `).run(
    categoryId,
    name,
    description,
    price,
    stock,
    image,
    id
  );

  return getProductById(id);
};

const deleteProduct = (id) => {
  return db.prepare(`
    DELETE FROM products
    WHERE id = ?
  `).run(id);
};

const getProductsBySeller = (
  sellerId
) => {
  return db.prepare(`
    SELECT
      products.id,
      products.name,
      products.description,
      products.price,
      products.stock,
      products.image,
      products.created_at,
      products.category_id,
      categories.name AS category
    FROM products
    JOIN categories
      ON products.category_id = categories.id
    WHERE products.seller_id = ?
    ORDER BY products.created_at DESC
  `).all(sellerId);
};

module.exports = {
  getAllProducts,
  getProductById,
  createProduct,
  updateProduct,
  deleteProduct,
  getProductsBySeller
};