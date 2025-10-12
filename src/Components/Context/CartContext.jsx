import { createContext, useState } from "react";

export const CartContext = createContext();

export function CartProvider({ children }) {
  const [cartItems, setCartItems] = useState([]);

//   const addToCart = (item) => {
//     setCartItems((prev) => {
//       const existingIndex = prev.findIndex((i) => i.id === item.id);
//       if (existingIndex !== -1) {
//         const updated = [...prev];
//         updated[existingIndex].quantity += 1;
//         return updated;
//       } else {
//         return [...prev, { ...item, quantity: 1 }];
//       }
//     });
//   };
   const addToCart = (item) => {
  setCartItems((prev) => {
    const existingIndex = prev.findIndex((i) => i.id === item.id);

    if (existingIndex !== -1) {
      //Increase quantity by 1 only
      const updated = [...prev];
      updated[existingIndex] = {
        ...updated[existingIndex],
        quantity: updated[existingIndex].quantity + 1,
      };
      return updated;
    } else {
      // Add new item with quantity = 1
      return [...prev, { ...item, quantity: 1 }];
    }
  });
};
  const removeFromCart = (id) => {
    setCartItems((prev) => prev.filter((item) => item.id !== id));
  };

  const updateQuantity = (id, newQty) => {
    setCartItems((prev) =>
      prev.map((item) =>
        item.id === id ? { ...item, quantity: Math.max(1, newQty) } : item
      )
    );
  };

  return (
    <CartContext.Provider
      value={{ cartItems, addToCart, removeFromCart, updateQuantity }}
    >
      {children}
    </CartContext.Provider>
  );
}