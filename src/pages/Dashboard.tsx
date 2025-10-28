// src/pages/Dashboard.tsx
import { useState, useMemo } from "react";
import { useProducts } from "@/contexts/ProductContext";
import { usePublicProducts } from "@/contexts/PublicProductContext";
import { Button } from "@/components/ui/button";
import { Card, CardContent } from "@/components/ui/card";
import ProductForm from "@/components/ProductForm";

export default function Dashboard() {
  const { products, addProduct, editProduct, deleteProduct } = useProducts();
  const { addPublicProduct } = usePublicProducts();

  const [selectedProduct, setSelectedProduct] = useState<number | null>(null);
  const [isFormOpen, setIsFormOpen] = useState(false);

  // total produk di Dashboard
  const totalProducts = useMemo(() => products.length, [products]);

  // Handler kirim ke Products
  const handleSendToPublic = (productId: number) => {
    const product = products.find((p) => p.id === productId);
    if (!product) return;

    // tambahkan ke public products
    addPublicProduct(product);
    // hapus dari dashboard
    deleteProduct(productId);
  };

  return (
    <div className="p-6">
      <div className="flex justify-between items-center mb-4">
        <h1 className="text-2xl font-bold">📦 Admin Dashboard</h1>
        <Button
          onClick={() => {
            setSelectedProduct(null);
            setIsFormOpen(true);
          }}
        >
          ➕ Tambah Produk
        </Button>
      </div>

      <p className="mb-4 text-gray-600">Total Produk: {totalProducts}</p>

      <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-4">
        {products.map((p) => (
          <Card key={p.id}>
            <CardContent className="p-4 flex flex-col">
              <img
                src={p.image}
                alt={p.title}
                className="h-40 object-cover mb-3 rounded-md"
              />
              <h2 className="font-semibold text-lg">{p.title}</h2>
              <p className="text-gray-600 mb-2">${p.price}</p>

              <div className="flex justify-end gap-2 mt-auto">
                <Button
                  variant="outline"
                  onClick={() => {
                    setSelectedProduct(p.id);
                    setIsFormOpen(true);
                  }}
                >
                  ✏️ Edit
                </Button>

                <Button variant="secondary" onClick={() => handleSendToPublic(p.id)}>
                  📤 Kirim ke Products
                </Button>

                <Button variant="destructive" onClick={() => deleteProduct(p.id)}>
                  🗑️ Hapus
                </Button>
              </div>
            </CardContent>
          </Card>
        ))}
      </div>

      {isFormOpen && (
        <ProductForm
          productId={selectedProduct}
          onClose={() => setIsFormOpen(false)}
        />
      )}
    </div>
  );
}
