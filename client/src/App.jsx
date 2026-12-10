import {
  Routes,
  Route
} from 'react-router-dom';

import Navbar
  from './components/Navbar';

import ProtectedRoute
  from './components/ProtectedRoute';

import Home
  from './pages/Home';

import Products
  from './pages/Products';

import ProductDetail
  from './pages/ProductDetail';

import Login
  from './pages/Login';

import Register
  from './pages/Register';

import Profile
  from './pages/Profile';

import SellerProducts
  from './pages/SellerProducts';

import CreateProduct
  from './pages/CreateProduct';

import EditProduct
  from './pages/EditProduct';

import SellerOrders
  from './pages/SellerOrders';

import Cart
  from './pages/Cart';

import Checkout
  from './pages/Checkout';

import OrderSuccess
  from './pages/OrderSuccess';

import MyOrders
  from './pages/MyOrders';

import Favorites
  from './pages/Favorites';

import NotFound
  from './pages/NotFound';

function App() {
  return (
    <>
      <Navbar />

      <Routes>
        <Route
          path="/"
          element={<Home />}
        />

        <Route
          path="/products"
          element={<Products />}
        />

        <Route
          path="/products/:id"
          element={
            <ProductDetail />
          }
        />

        <Route
          path="/login"
          element={<Login />}
        />

        <Route
          path="/register"
          element={<Register />}
        />

        <Route
          path="/profile"
          element={
            <ProtectedRoute>
              <Profile />
            </ProtectedRoute>
          }
        />

        <Route
          path="/favorites"
          element={
            <ProtectedRoute role="buyer">
              <Favorites />
            </ProtectedRoute>
          }
        />

        <Route
          path="/orders"
          element={
            <ProtectedRoute role="buyer">
              <MyOrders />
            </ProtectedRoute>
          }
        />

        <Route
          path="/seller/products"
          element={
            <ProtectedRoute role="seller">
              <SellerProducts />
            </ProtectedRoute>
          }
        />

        <Route
          path="/seller/products/new"
          element={
            <ProtectedRoute role="seller">
              <CreateProduct />
            </ProtectedRoute>
          }
        />

        <Route
          path="/seller/products/:id/edit"
          element={
            <ProtectedRoute role="seller">
              <EditProduct />
            </ProtectedRoute>
          }
        />

        <Route
          path="/seller/orders"
          element={
            <ProtectedRoute role="seller">
              <SellerOrders />
            </ProtectedRoute>
          }
        />

        <Route
          path="/cart"
          element={
            <ProtectedRoute role="buyer">
              <Cart />
            </ProtectedRoute>
          }
        />

        <Route
          path="/checkout"
          element={
            <ProtectedRoute role="buyer">
              <Checkout />
            </ProtectedRoute>
          }
        />

        <Route
          path="/order-success"
          element={
            <ProtectedRoute role="buyer">
              <OrderSuccess />
            </ProtectedRoute>
          }
        />

        <Route
          path="*"
          element={<NotFound />}
        />
      </Routes>
    </>
  );
}

export default App;