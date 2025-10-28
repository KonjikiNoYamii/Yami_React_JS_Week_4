// src/contexts/PublicProductContext.tsx
import { createContext, useContext, useState, type ReactNode } from "react";
import type { Product } from "@/hooks/useProducts";

interface PublicProductContextType {
  publicProducts: Product[];
  addPublicProduct: (product: Product) => void;
}

const PublicProductContext = createContext<PublicProductContextType | undefined>(undefined);

export function PublicProductProvider({ children }: { children: ReactNode }) {
  const [publicProducts, setPublicProducts] = useState<Product[]>([]);

const addPublicProduct = (product: Product) => {
  setPublicProducts(prev => [
    ...prev.filter(p => p.id !== product.id), // hapus duplikat jika ada
    product
  ]);
};


  return (
    <PublicProductContext.Provider value={{ publicProducts, addPublicProduct }}>
      {children}
    </PublicProductContext.Provider>
  );
}

export function usePublicProducts() {
  const context = useContext(PublicProductContext);
  if (!context) throw new Error("usePublicProducts must be used within PublicProductProvider");
  return context;
}
