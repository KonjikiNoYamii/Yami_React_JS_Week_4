import { useEffect, useState } from "react";
import { useParams } from "react-router-dom";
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
        // cek dulu di publicProducts (dikirim admin)
        const localProduct = publicProducts.find(p => p.id === Number(id));
        if (localProduct) {
          setProduct(localProduct);
        } else {
          // ambil dari API
          const res = await fetch(`https://fakestoreapi.com/products/${id}`);
          if (!res.ok) throw new Error("Gagal mengambil data produk");
          const data: Product = await res.json();
          setProduct(data);
        }
      } catch (err) {
        setError("Terjadi kesalahan saat memuat produk 😢");
      } finally {
        setLoading(false);
      }
    };
    fetchProduct();
  }, [id, publicProducts]);

  if (loading) return <p className="p-10 text-center">⏳ Memuat...</p>;
  if (error) return <p className="text-red-600 text-center">{error}</p>;
  if (!product) return <p className="p-10 text-center">Produk tidak ditemukan</p>;

  return (
    <div className="p-8 flex flex-col md:flex-row gap-6">
      <img
        src={product.image}
        alt={product.title}
        className="w-full md:w-1/3 object-contain"
      />

      <div className="flex flex-col gap-4">
        <h1 className="text-2xl font-bold">{product.title}</h1>
        <p className="text-gray-600 italic">{product.category}</p>
        <p className="text-gray-800">{product.description}</p>
        <p className="text-xl font-semibold">${product.price}</p>

        {isAuthenticated ? (
          isAdmin ? (
            <p className="text-gray-700 italic">Admin tidak bisa membeli produk 😳</p>
          ) : (
            <Button onClick={() => addToCart(product)}>
              🛒 Tambah ke Keranjang
            </Button>
          )
        ) : (
          <p className="text-gray-500 italic">
            Login untuk menambah ke keranjang~
          </p>
        )}
      </div>
    </div>
  );
}
