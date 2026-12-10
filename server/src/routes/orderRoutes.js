const express = require('express');

const orderController =
  require('../controllers/orderController');

const {
  authenticate
} = require('../middleware/authMiddleware');

const {
  requireRole
} = require('../middleware/roleMiddleware');

const router = express.Router();

router.post(
  '/',
  authenticate,
  requireRole('buyer'),
  orderController.create
);

router.get(
  '/mine',
  authenticate,
  requireRole('buyer'),
  orderController.getMyOrders
);

router.get(
  '/seller',
  authenticate,
  requireRole('seller'),
  orderController.getSellerOrders
);

router.patch(
  '/seller/:orderId/status',
  authenticate,
  requireRole('seller'),
  orderController.updateStatus
);

module.exports = router;