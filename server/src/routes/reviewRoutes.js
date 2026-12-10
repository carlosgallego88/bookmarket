const express = require('express');

const reviewController =
  require('../controllers/reviewController');

const {
  authenticate
} = require('../middleware/authMiddleware');

const {
  requireRole
} = require('../middleware/roleMiddleware');

const router = express.Router();

router.get(
  '/product/:productId',
  reviewController.getByProduct
);

router.get(
  '/mine/:productId',
  authenticate,
  requireRole('buyer'),
  reviewController.getMine
);

router.post(
  '/product/:productId',
  authenticate,
  requireRole('buyer'),
  reviewController.create
);

router.put(
  '/product/:productId',
  authenticate,
  requireRole('buyer'),
  reviewController.update
);

router.delete(
  '/product/:productId',
  authenticate,
  requireRole('buyer'),
  reviewController.remove
);

module.exports = router;