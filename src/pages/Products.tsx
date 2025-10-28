import { useState } from "react";
import { useProducts } from "@/hooks/useProducts";
import { usePublicProducts } from "@/contexts/PublicProductContext";
import ProductCard from "@/components/ProductCard";
import SearchBar from "@/components/SearchBar";

export default function Products() {
  const { products: apiProducts, loading, error, refetch } = useProducts();
  const { publicProducts } = usePublicProducts();
  const [searchQuery, setSearchQuery] = useState("");

  const allProducts = [...apiProducts, ...publicProducts];

  const filteredProducts = allProducts.filter((product) =>
    product.title.toLowerCase().includes(searchQuery.toLowerCase())
  );

  if (loading)
    return (
      <p className="p-10 text-center text-gray-600 dark:text-gray-300 animate-pulse">
        ⏳ Sedang memuat produk...
      </p>
    );

  if (error)
    return (
      <div
        className="p-10 text-center bg-red-50 dark:bg-gray-800 
        text-red-700 dark:text-red-400 border border-red-200 dark:border-red-500 
        rounded-lg max-w-md mx-auto shadow-sm dark:shadow-lg transition-all"
      >
        <p className="mb-3 font-medium">Terjadi kesalahan: {error}</p>
        <button
          onClick={refetch}
          className="px-4 py-2 bg-blue-600 dark:bg-blue-500 
          text-white rounded-lg hover:bg-blue-700 dark:hover:bg-blue-600 transition-all"
        >
          Coba Lagi
        </button>
      </div>
    );

  return (
    <div
      className="min-h-screen bg-gradient-to-b from-white to-gray-100 
      dark:from-gray-900 dark:to-gray-950 
      p-8 transition-all duration-300"
    >
      {/* Header */}
      <div className="text-center mb-8">
        <h1 className="text-3xl font-bold text-gray-800 dark:text-gray-100 mb-2">
          Daftar Produk
        </h1>
        <p className="text-gray-600 dark:text-gray-400">
          Temukan berbagai produk menarik pilihan terbaik untukmu~ 
        </p>
      </div>

      {/* 🔍 Komponen Search */}
      <SearchBar onSearch={setSearchQuery} />

      {/* Grid Produk */}
      {filteredProducts.length > 0 ? (
        <div
          className="grid grid-cols-1 sm:grid-cols-2 md:grid-cols-3 lg:grid-cols-4 gap-8"
        >
          {filteredProducts.map((product) => (
            <div
              key={product.id}
              className="bg-white dark:bg-gray-800 border border-gray-200 dark:border-gray-700 
              rounded-2xl shadow-sm hover:shadow-md dark:hover:shadow-lg 
              transition-all duration-300 hover:-translate-y-1"
            >
              <ProductCard product={product} />
            </div>
          ))}
        </div>
      ) : (
        <p className="text-center text-gray-500 dark:text-gray-400 mt-10">
          😿 Produk tidak ditemukan...
        </p>
      )}
    </div>
  );
}
