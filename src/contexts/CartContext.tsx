import { createContext, useContext, useState, type ReactNode } from "react";
import type { Product } from "@/hooks/useProducts";

export interface CartProduct extends Product {
  quantity: number;
}

interface CartContextType {
  cartItems: CartProduct[];
  addToCart: (product: Product) => void;
  removeFromCart: (index: number) => void;
  clearCart: () => void;
}

const CartContext = createContext<CartContextType | undefined>(undefined);

export function CartProvider({ children }: { children: ReactNode }) {
  const [cartItems, setCartItems] = useState<CartProduct[]>([]);

  // Setiap addToCart selalu menambahkan item baru (duplikat diperbolehkan)
  const addToCart = (product: Product) => {
    setCartItems(prev => [...prev, { ...product, quantity: 1 }]);
  };

  // removeByIndex supaya bisa menghapus baris spesifik
  const removeFromCart = (index: number) => {
    setCartItems(prev => prev.filter((_, i) => i !== index));
  };

  const clearCart = () => setCartItems([]);

  return (
    <CartContext.Provider value={{ cartItems, addToCart, removeFromCart, clearCart }}>
      {children}
    </CartContext.Provider>
  );
}

export function useCart() {
  const context = useContext(CartContext);
  if (!context) throw new Error("useCart must be used within CartProvider");
  return context;
}
