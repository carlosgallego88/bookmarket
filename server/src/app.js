const express = require('express');
const cors = require('cors');

const categoryRoutes =
  require('./routes/categoryRoutes');

const productRoutes =
  require('./routes/productRoutes');

const authRoutes =
  require('./routes/authRoutes');

const userRoutes =
  require('./routes/userRoutes');

const orderRoutes =
  require('./routes/orderRoutes');

const favoriteRoutes =
  require('./routes/favoriteRoutes');

const reviewRoutes =
  require('./routes/reviewRoutes');

const {
  notFound,
  errorHandler
} = require(
  './middleware/errorMiddleware'
);

const app = express();

app.use(cors());

app.use(
  express.json({
    limit: '1mb'
  })
);

app.get('/', (req, res) => {
  return res.status(200).json({
    message:
      'BookMarket API is running'
  });
});

app.use(
  '/api/categories',
  categoryRoutes
);

app.use(
  '/api/products',
  productRoutes
);

app.use(
  '/api/auth',
  authRoutes
);

app.use(
  '/api/users',
  userRoutes
);

app.use(
  '/api/orders',
  orderRoutes
);

app.use(
  '/api/favorites',
  favoriteRoutes
);

app.use(
  '/api/reviews',
  reviewRoutes
);

app.use(notFound);

app.use(errorHandler);

module.exports = app;