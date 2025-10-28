// src/pages/Products.tsx
import { useProducts } from "@/hooks/useProducts";
import { usePublicProducts } from "@/contexts/PublicProductContext";
import ProductCard from "@/components/ProductCard";

export default function Products() {
  const { products: apiProducts, loading, error, refetch } = useProducts();
  const { publicProducts } = usePublicProducts();

  const allProducts = [...apiProducts, ...publicProducts];

  if (loading) return <p className="p-10 text-center">⏳ Sedang memuat produk...</p>;
  if (error)
    return (
      <div className="p-10 text-center text-red-600">
        Terjadi kesalahan: {error}
        <button onClick={refetch} className="ml-2 px-3 py-1 bg-blue-500 text-white rounded">Coba Lagi</button>
      </div>
    );

  return (
    <div className="p-6">
      <h1 className="text-2xl font-bold mb-6">🛍️ Daftar Produk</h1>
      <div className="grid grid-cols-2 md:grid-cols-3 lg:grid-cols-4 gap-6">
        {allProducts.map((product) => (
          <ProductCard key={product.id} product={product} />
        ))}
      </div>
    </div>
  );
}
