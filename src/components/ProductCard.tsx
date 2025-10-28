import { Link } from "react-router-dom";
import type { Product } from "@/hooks/useProducts";

interface ProductCardProps {
  product: Product;
}

export default function ProductCard({ product }: ProductCardProps) {
  return (
    <div className="border rounded-lg p-4 shadow-sm hover:shadow-md transition">
      <img
        src={product.image}
        alt={product.title}
        className="w-full h-48 object-contain mb-3"
      />
      <h3 className="font-semibold text-lg line-clamp-1">{product.title}</h3>
      <p className="text-gray-600 mb-2">${product.price}</p>
      <Link
        to={`/products/${product.id}`}
        className="text-blue-600 hover:underline"
      >
        Lihat Detail →
      </Link>
    </div>
  );
}
