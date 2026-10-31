import { createContext, useContext, useEffect, useState } from "react";

export const CartContext = createContext(null);

const CART_STORAGE_KEY = "quickbite-cart";

export const CartProvider = ({ children }) => {
  const [cartItems, setCartItems] = useState(() => {
    try {
      const savedCart = localStorage.getItem(CART_STORAGE_KEY);
      return savedCart ? JSON.parse(savedCart) : [];
    } catch (error) {
      console.error("Failed to load cart:", error);
      return [];
    }
  });

  // ==========================================
  // SAVE CART TO LOCAL STORAGE
  // ==========================================

  useEffect(() => {
    try {
      localStorage.setItem(
        CART_STORAGE_KEY,
        JSON.stringify(cartItems)
      );
    } catch (error) {
      console.error("Failed to save cart:", error);
    }
  }, [cartItems]);

  // ==========================================
  // ADD TO CART
  // ==========================================

  const addToCart = (item) => {
    if (!item?.id) {
      console.error("Cart item ID is missing:", item);
      return;
    }

    setCartItems((previousItems) => {
      const existingItem = previousItems.find(
        (cartItem) =>
          String(cartItem.id) === String(item.id) &&
          String(cartItem.restaurantId || "") ===
            String(item.restaurantId || "")
      );

      if (existingItem) {
        return previousItems.map((cartItem) =>
          String(cartItem.id) === String(item.id) &&
          String(cartItem.restaurantId || "") ===
            String(item.restaurantId || "")
            ? {
                ...cartItem,
                quantity:
                  Number(cartItem.quantity || 1) +
                  Number(item.quantity || 1),
              }
            : cartItem
        );
      }

      return [
        ...previousItems,
        {
          ...item,
          quantity: Number(item.quantity) || 1,
          price: Number(item.price) || 0,
        },
      ];
    });
  };

  // ==========================================
  // INCREASE QUANTITY
  // ==========================================

  const increaseQuantity = (id) => {
    setCartItems((previousItems) =>
      previousItems.map((item) =>
        String(item.id) === String(id)
          ? {
              ...item,
              quantity: Number(item.quantity || 1) + 1,
            }
          : item
      )
    );
  };

  // ==========================================
  // DECREASE QUANTITY
  // ==========================================

  const decreaseQuantity = (id) => {
    setCartItems((previousItems) =>
      previousItems.map((item) =>
        String(item.id) === String(id)
          ? {
              ...item,
              quantity: Math.max(
                1,
                Number(item.quantity || 1) - 1
              ),
            }
          : item
      )
    );
  };

  // ==========================================
  // REMOVE FROM CART
  // ==========================================

  const removeFromCart = (id) => {
    setCartItems((previousItems) =>
      previousItems.filter(
        (item) => String(item.id) !== String(id)
      )
    );
  };

  // ==========================================
  // CLEAR CART
  // ==========================================

  const clearCart = () => {
    setCartItems([]);
  };

  // ==========================================
  // SUBTOTAL
  // ==========================================

  const subtotal = cartItems.reduce(
    (total, item) =>
      total +
      Number(item.price || 0) *
        Number(item.quantity || 1),
    0
  );

  // ==========================================
  // DELIVERY FEE
  // ==========================================

  const deliveryFee = cartItems.length > 0 ? 40 : 0;

  // ==========================================
  // TOTAL
  // ==========================================

  const total = subtotal + deliveryFee;

  // ==========================================
  // TOTAL ITEMS
  // ==========================================

  const cartCount = cartItems.reduce(
    (total, item) =>
      total + Number(item.quantity || 1),
    0
  );

  // ==========================================
  // PROVIDER
  // ==========================================

  return (
    <CartContext.Provider
      value={{
        cartItems,
        setCartItems,
        addToCart,
        increaseQuantity,
        decreaseQuantity,
        removeFromCart,
        clearCart,
        subtotal,
        deliveryFee,
        total,
        cartCount,
      }}
    >
      {children}
    </CartContext.Provider>
  );
};

// ==========================================
// USE CART
// ==========================================

export const useCartContext = () => {
  const context = useContext(CartContext);

  if (!context) {
    throw new Error(
      "useCartContext must be used inside CartProvider"
    );
  }

  return context;
};