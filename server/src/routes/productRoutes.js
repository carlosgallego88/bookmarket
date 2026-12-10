const express = require('express');

const productController =
  require('../controllers/productController');

const {
  authenticate
} = require('../middleware/authMiddleware');

const {
  requireRole
} = require('../middleware/roleMiddleware');

const router = express.Router();

router.get(
  '/',
  productController.getAll
);

router.get(
  '/mine',
  authenticate,
  requireRole('seller'),
  productController.getMine
);

router.get(
  '/:id',
  productController.getById
);

router.post(
  '/',
  authenticate,
  requireRole('seller'),
  productController.create
);

router.put(
  '/:id',
  authenticate,
  requireRole('seller'),
  productController.update
);

router.delete(
  '/:id',
  authenticate,
  requireRole('seller'),
  productController.remove
);

module.exports = router;