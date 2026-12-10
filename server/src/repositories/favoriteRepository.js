const db = require('../db/database');

const getFavoritesByUser = (userId) => {
  return db.prepare(`
    SELECT
      products.id,
      products.name,
      products.description,
      products.price,
      products.stock,
      products.image,
      products.created_at,
      categories.name AS category,
      users.name AS seller
    FROM favorites
    JOIN products
      ON favorites.product_id = products.id
    JOIN categories
      ON products.category_id = categories.id
    JOIN users
      ON products.seller_id = users.id
    WHERE favorites.user_id = ?
    ORDER BY favorites.id DESC
  `).all(userId);
};

const isFavorite = (
  userId,
  productId
) => {
  const favorite = db.prepare(`
    SELECT id
    FROM favorites
    WHERE user_id = ?
      AND product_id = ?
  `).get(
    userId,
    productId
  );

  return Boolean(favorite);
};

const addFavorite = (
  userId,
  productId
) => {
  return db.prepare(`
    INSERT INTO favorites
    (user_id, product_id)
    VALUES (?, ?)
  `).run(
    userId,
    productId
  );
};

const removeFavorite = (
  userId,
  productId
) => {
  return db.prepare(`
    DELETE FROM favorites
    WHERE user_id = ?
      AND product_id = ?
  `).run(
    userId,
    productId
  );
};

module.exports = {
  getFavoritesByUser,
  isFavorite,
  addFavorite,
  removeFavorite
};