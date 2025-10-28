import { Link } from "react-router-dom";
import type { Product } from "@/hooks/useProducts";

interface ProductCardProps {
  product: Product;
}

export default function ProductCard({ product }: ProductCardProps) {
  return (
    <div
      className="bg-white dark:bg-gray-900 
        border border-gray-200 dark:border-gray-700 
        rounded-xl p-5 shadow-sm 
        hover:shadow-lg dark:hover:shadow-gray-800 
        transition-all duration-300 hover:-translate-y-1"
    >
      <img
        src={product.image}
        alt={product.title}
        className="w-full h-48 object-contain mb-4 
          rounded-md bg-gray-50 dark:bg-gray-800"
      />

      <h3 className="font-semibold text-lg 
        text-gray-800 dark:text-gray-100 line-clamp-1">
        {product.title}
      </h3>

      <p className="text-gray-600 dark:text-gray-400 mb-3 font-medium">
        ${product.price}
      </p>

      <Link
        to={`/products/${product.id}`}
        className="inline-block 
          text-blue-600 dark:text-blue-400 
          font-medium hover:text-blue-700 dark:hover:text-blue-300 
          hover:underline transition-colors"
      >
        Lihat Detail →
      </Link>
    </div>
  );
}
