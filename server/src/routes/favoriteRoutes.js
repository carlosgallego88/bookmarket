const express = require('express');

const favoriteController =
  require('../controllers/favoriteController');

const {
  authenticate
} = require('../middleware/authMiddleware');

const {
  requireRole
} = require('../middleware/roleMiddleware');

const router = express.Router();

router.use(
  authenticate,
  requireRole('buyer')
);

router.get(
  '/',
  favoriteController.getMine
);

router.get(
  '/check/:productId',
  favoriteController.check
);

router.post(
  '/:productId',
  favoriteController.add
);

router.delete(
  '/:productId',
  favoriteController.remove
);

module.exports = router;