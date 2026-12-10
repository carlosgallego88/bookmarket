const db = require('../db/database');

const getReviewsByProduct = (productId) => {
  return db.prepare(`
    SELECT
      reviews.id,
      reviews.user_id,
      reviews.product_id,
      reviews.rating,
      reviews.comment,
      reviews.created_at,
      users.name AS user_name
    FROM reviews
    JOIN users
      ON reviews.user_id = users.id
    WHERE reviews.product_id = ?
    ORDER BY reviews.created_at DESC
  `).all(productId);
};

const getReviewSummary = (productId) => {
  return db.prepare(`
    SELECT
      COUNT(*) AS total_reviews,
      ROUND(AVG(rating), 1) AS average_rating
    FROM reviews
    WHERE product_id = ?
  `).get(productId);
};

const getUserReview = (
  userId,
  productId
) => {
  return db.prepare(`
    SELECT
      id,
      user_id,
      product_id,
      rating,
      comment,
      created_at
    FROM reviews
    WHERE user_id = ?
      AND product_id = ?
  `).get(
    userId,
    productId
  );
};

const createReview = (
  userId,
  productId,
  rating,
  comment
) => {
  const result = db.prepare(`
    INSERT INTO reviews
    (
      user_id,
      product_id,
      rating,
      comment
    )
    VALUES (?, ?, ?, ?)
  `).run(
    userId,
    productId,
    rating,
    comment
  );

  return db.prepare(`
    SELECT
      reviews.id,
      reviews.user_id,
      reviews.product_id,
      reviews.rating,
      reviews.comment,
      reviews.created_at,
      users.name AS user_name
    FROM reviews
    JOIN users
      ON reviews.user_id = users.id
    WHERE reviews.id = ?
  `).get(result.lastInsertRowid);
};

const updateReview = (
  reviewId,
  rating,
  comment
) => {
  db.prepare(`
    UPDATE reviews
    SET
      rating = ?,
      comment = ?
    WHERE id = ?
  `).run(
    rating,
    comment,
    reviewId
  );

  return db.prepare(`
    SELECT
      reviews.id,
      reviews.user_id,
      reviews.product_id,
      reviews.rating,
      reviews.comment,
      reviews.created_at,
      users.name AS user_name
    FROM reviews
    JOIN users
      ON reviews.user_id = users.id
    WHERE reviews.id = ?
  `).get(reviewId);
};

const deleteReview = (
  reviewId
) => {
  return db.prepare(`
    DELETE FROM reviews
    WHERE id = ?
  `).run(reviewId);
};

module.exports = {
  getReviewsByProduct,
  getReviewSummary,
  getUserReview,
  createReview,
  updateReview,
  deleteReview
};