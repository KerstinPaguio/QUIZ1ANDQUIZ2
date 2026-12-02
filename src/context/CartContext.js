import { createContext, useContext, useState } from 'react';

const CartContext = createContext(null);
const FREE_SHIPPING_THRESHOLD = 3000;
const SHIPPING_FEE = 150;

export function CartProvider({ children }) {
  const [items, setItems] = useState([]);
  const [lastOrder, setLastOrder] = useState(null);
  const subtotal = items.reduce(
    (total, item) => total + item.price * item.quantity,
    0,
  );
  const shippingFee =
    subtotal === 0 || subtotal >= FREE_SHIPPING_THRESHOLD ? 0 : SHIPPING_FEE;
  const itemCount = items.reduce((total, item) => total + item.quantity, 0);

  function addItem(newItem) {
    const id = `${newItem.productId}-${newItem.color}-${newItem.size}`;
    setItems((currentItems) => {
      const existingItem = currentItems.find((item) => item.id === id);

      if (existingItem) {
        return currentItems.map((item) =>
          item.id === id ? { ...item, quantity: item.quantity + 1 } : item,
        );
      }

      return [...currentItems, { ...newItem, id, quantity: 1 }];
    });
  }

  function updateQuantity(itemId, quantity) {
    const safeQuantity = Math.max(1, Math.floor(Number(quantity) || 1));
    setItems((currentItems) =>
      currentItems.map((item) =>
        item.id === itemId ? { ...item, quantity: safeQuantity } : item,
      ),
    );
  }

  function removeItem(itemId) {
    setItems((currentItems) =>
      currentItems.filter((item) => item.id !== itemId),
    );
  }

  function clearCart() {
    setItems([]);
  }

  const value = {
    items,
    itemCount,
    subtotal,
    shippingFee,
    total: subtotal + shippingFee,
    addItem,
    updateQuantity,
    removeItem,
    clearCart,
    lastOrder,
    setLastOrder,
  };

  return <CartContext.Provider value={value}>{children}</CartContext.Provider>;
}

export function useCart() {
  const cart = useContext(CartContext);

  if (!cart) {
    throw new Error('useCart must be used within a CartProvider.');
  }

  return cart;
}
