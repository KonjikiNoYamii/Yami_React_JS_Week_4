// src/pages/Dashboard.tsx
import { useState, useMemo } from "react";
import { useProducts } from "@/contexts/ProductContext";
import { usePublicProducts } from "@/contexts/PublicProductContext";
import { Button } from "@/components/ui/button";
import { Card, CardContent } from "@/components/ui/card";
import ProductForm from "@/components/ProductForm";

export default function Dashboard() {
  const { products, deleteProduct } = useProducts();
  const { addPublicProduct } = usePublicProducts();

  const [selectedProduct, setSelectedProduct] = useState<number | null>(null);
  const [isFormOpen, setIsFormOpen] = useState(false);

  const totalProducts = useMemo(() => products.length, [products]);

  const handleSendToPublic = (productId: number) => {
    const product = products.find(p => p.id === productId);
    if (!product) return;
    addPublicProduct(product);
    deleteProduct(productId);
  };

  return (
    <div className="min-h-screen p-8 max-w-7xl mx-auto bg-gray-50 dark:bg-gray-900 transition-all duration-300">
      {/* Header */}
      <div className="flex justify-between items-center mb-6 border-b border-gray-200 dark:border-gray-700 pb-3">
        <h1 className="text-3xl font-bold text-gray-800 dark:text-gray-100">
          📦 Admin Dashboard
        </h1>
        <Button
          onClick={() => { setSelectedProduct(null); setIsFormOpen(true); }}
          className="bg-blue-600 hover:bg-blue-700 dark:bg-blue-500 dark:hover:bg-blue-600 text-white font-semibold shadow-sm"
        >
          ➕ Tambah Produk
        </Button>
      </div>

      {/* Total Produk */}
      <p className="mb-6 text-gray-600 dark:text-gray-300 font-medium">
        Total Produk: <span className="font-semibold text-gray-800 dark:text-gray-100">{totalProducts}</span>
      </p>

      {/* Grid Produk */}
      {products.length === 0 ? (
        <p className="text-center text-gray-500 dark:text-gray-400 bg-gray-100 dark:bg-gray-800 p-10 rounded-xl shadow-inner">
          Tidak ada produk di dashboard.
        </p>
      ) : (
        <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-6">
          {products.map(p => (
            <Card
              key={p.id}
              className="bg-white dark:bg-gray-800 border border-gray-200 dark:border-gray-700 rounded-xl shadow-sm hover:shadow-md transition-all duration-300 hover:-translate-y-1"
            >
              <CardContent className="p-5 flex flex-col h-full">
                <img
                  src={p.image}
                  alt={p.title}
                  className="h-48 w-full object-contain mb-4 rounded-lg bg-gray-50 dark:bg-gray-700 p-2"
                />
                <h2 className="font-semibold text-lg text-gray-800 dark:text-gray-100 line-clamp-1">{p.title}</h2>
                <p className="text-gray-600 dark:text-gray-300 mb-2 font-medium">💲{p.price.toFixed(2)}</p>

                {/* Tombol aksi */}
                <div className="flex justify-end gap-2 mt-auto pt-3 border-t border-gray-100 dark:border-gray-700">
                  <Button
                    variant="outline"
                    onClick={() => { setSelectedProduct(p.id); setIsFormOpen(true); }}
                    className="border-gray-300 dark:border-gray-600 text-gray-700 dark:text-gray-200 hover:bg-gray-100 dark:hover:bg-gray-700"
                  >
                    Edit
                  </Button>
                  <Button
                    variant="secondary"
                    onClick={() => handleSendToPublic(p.id)}
                    className="bg-green-500 hover:bg-green-600 dark:bg-green-600 dark:hover:bg-green-700 text-white"
                  >
                    Kirim
                  </Button>
                  <Button
                    variant="destructive"
                    onClick={() => deleteProduct(p.id)}
                    className="bg-red-500 hover:bg-red-600 dark:bg-red-600 dark:hover:bg-red-700 text-white"
                  >
                    Hapus
                  </Button>
                </div>
              </CardContent>
            </Card>
          ))}
        </div>
      )}

      {/* Modal Form */}
      {isFormOpen && (
        <ProductForm
          productId={selectedProduct}
          onClose={() => setIsFormOpen(false)}
        />
      )}
    </div>
  );
}
