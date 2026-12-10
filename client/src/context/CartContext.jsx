import {
  createContext,
  useContext,
  useEffect,
  useState
} from 'react';

const CartContext =
  createContext();

export const CartProvider = ({
  children
}) => {
  const [cart, setCart] =
    useState(() => {
      const savedCart =
        localStorage.getItem(
          'cart'
        );

      return savedCart
        ? JSON.parse(savedCart)
        : [];
    });

  useEffect(() => {
    localStorage.setItem(
      'cart',
      JSON.stringify(cart)
    );
  }, [cart]);

  const addToCart = (
    product
  ) => {
    setCart((currentCart) => {
      const existingProduct =
        currentCart.find(
          (item) =>
            item.id ===
            product.id
        );

      if (existingProduct) {
        return currentCart.map(
          (item) =>
            item.id ===
            product.id
              ? {
                  ...item,
                  quantity:
                    Math.min(
                      item.quantity + 1,
                      product.stock
                    )
                }
              : item
        );
      }

      return [
        ...currentCart,
        {
          ...product,
          quantity: 1
        }
      ];
    });
  };

  const updateQuantity = (
    productId,
    quantity
  ) => {
    setCart((currentCart) =>
      currentCart.map((item) =>
        item.id === productId
          ? {
              ...item,
              quantity
            }
          : item
      )
    );
  };

  const removeFromCart = (
    productId
  ) => {
    setCart((currentCart) =>
      currentCart.filter(
        (item) =>
          item.id !== productId
      )
    );
  };

  const clearCart = () => {
    setCart([]);
  };

  const totalItems =
    cart.reduce(
      (total, item) =>
        total + item.quantity,
      0
    );

  const totalPrice =
    cart.reduce(
      (total, item) =>
        total +
        Number(item.price) *
          item.quantity,
      0
    );

  return (
    <CartContext.Provider
      value={{
        cart,
        addToCart,
        updateQuantity,
        removeFromCart,
        clearCart,
        totalItems,
        totalPrice
      }}
    >
      {children}
    </CartContext.Provider>
  );
};

// eslint-disable-next-line react-refresh/only-export-components
export const useCart = () => {
  return useContext(
    CartContext
  );
};