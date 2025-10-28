// src/pages/ProductDetail.tsx
import { useEffect, useState } from "react";
import { useParams, Link } from "react-router-dom";
import { Button } from "@/components/ui/button";
import { useAuth } from "@/contexts/AuthContexts";
import { usePublicProducts } from "@/contexts/PublicProductContext";
import { useCart } from "@/contexts/CartContext";

interface Product {
  id: number;
  title: string;
  price: number;
  description: string;
  category: string;
  image: string;
}

export default function ProductDetail() {
  const { id } = useParams();
  const { isAuthenticated, isAdmin } = useAuth();
  const { publicProducts } = usePublicProducts();
  const { addToCart } = useCart();

  const [product, setProduct] = useState<Product | null>(null);
  const [loading, setLoading] = useState(true);
  const [error, setError] = useState("");

  useEffect(() => {
    const fetchProduct = async () => {
      try {
        const localProduct = publicProducts.find((p) => p.id === Number(id));
        if (localProduct) {
          setProduct(localProduct);
        } else {
          const res = await fetch(`https://fakestoreapi.com/products/${id}`);
          if (!res.ok) throw new Error("Gagal mengambil data produk");
          const data: Product = await res.json();
          setProduct(data);
        }
      } catch {
        setError("❌ Terjadi kesalahan saat memuat produk.");
      } finally {
        setLoading(false);
      }
    };

    fetchProduct();
  }, [id, publicProducts]);

  if (loading)
    return (
      <p className="p-10 text-center text-gray-600 dark:text-gray-300 animate-pulse">
        ⏳ Sedang memuat detail produk...
      </p>
    );

  if (error)
    return (
      <div className="p-8 text-center bg-red-50 dark:bg-red-900/30 border border-red-200 dark:border-red-700 rounded-lg max-w-md mx-auto shadow-sm">
        <p className="text-red-600 dark:text-red-400 font-medium mb-3">
          {error}
        </p>
        <Link
          to="/products"
          className="text-blue-600 dark:text-blue-400 hover:underline font-semibold"
        >
          ← Kembali ke daftar produk
        </Link>
      </div>
    );

  if (!product)
    return (
      <p className="p-10 text-center text-gray-500 dark:text-gray-400 italic">
        Produk tidak ditemukan 😿
      </p>
    );

  return (
    <div className="min-h-screen bg-gradient-to-b from-white to-gray-100 dark:from-gray-900 dark:to-gray-950 flex flex-col md:flex-row items-center justify-center p-8 gap-12 transition-colors duration-500">
      {/* Gambar Produk */}
      <div className="w-full md:w-1/3 flex justify-center">
        <img
          src={product.image}
          alt={product.title}
          className="w-80 h-80 object-contain bg-white dark:bg-gray-800 border border-gray-200 dark:border-gray-700 rounded-2xl shadow-md p-4 hover:scale-105 transition-transform duration-300"
        />
      </div>

      {/* Detail Produk */}
      <div className="flex flex-col gap-5 max-w-lg bg-white dark:bg-gray-900 p-8 rounded-2xl shadow-sm border border-gray-100 dark:border-gray-700 transition-colors duration-500">
        <h1 className="text-3xl font-bold text-gray-800 dark:text-gray-100">
          {product.title}
        </h1>
        <p className="text-sm text-gray-500 dark:text-gray-400 italic">
          Kategori:{" "}
          <span className="text-gray-700 dark:text-gray-300">
            {product.category}
          </span>
        </p>
        <p className="text-gray-700 dark:text-gray-300 leading-relaxed">
          {product.description}
        </p>
        <p className="text-2xl font-semibold text-blue-600 dark:text-blue-400">
          💲{product.price.toFixed(2)}
        </p>

        {/* Tombol Aksi */}
        {isAuthenticated ? (
          isAdmin ? (
            <div className="mt-3 bg-yellow-50 dark:bg-yellow-900/30 text-yellow-700 dark:text-yellow-300 border border-yellow-200 dark:border-yellow-700 rounded-md p-3 text-center">
              ⚠️ Admin tidak dapat membeli produk.
            </div>
          ) : (
            <Button
              onClick={() => addToCart(product)}
              className="mt-3 bg-blue-600 hover:bg-blue-700 text-white font-semibold rounded-lg shadow-md transition-all"
            >
              🛒 Tambahkan ke Keranjang
            </Button>
          )
        ) : (
          <div className="mt-3 bg-gray-50 dark:bg-gray-800 text-gray-600 dark:text-gray-300 border border-gray-200 dark:border-gray-700 rounded-md p-3 text-center">
            🔒 Silakan login untuk menambah ke keranjang.
          </div>
        )}

        {/* Tombol Kembali */}
        <Link
          to="/products"
          className="text-blue-600 dark:text-blue-400 font-semibold hover:underline mt-4 text-center"
        >
          ← Kembali ke daftar produk
        </Link>
      </div>
    </div>
  );
}
