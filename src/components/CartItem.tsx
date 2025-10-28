import type { CartProduct } from "@/contexts/CartContext";
import { Button } from "@/components/ui/button";

interface Props {
  item: CartProduct;
  onRemove: (id: number) => void;
}

export default function CartItem({ item, onRemove }: Props) {
  const subtotal = (item.price * item.quantity).toFixed(2);

  return (
    <div
      className="flex flex-col md:flex-row justify-between items-center 
      p-5 mb-3 border border-gray-200 dark:border-gray-700 
      rounded-xl shadow-sm hover:shadow-md dark:hover:shadow-gray-800 
      bg-white dark:bg-gray-900 transition-all duration-300 gap-4"
    >
      {/* === Kiri: Gambar & Info === */}
      <div className="flex gap-4 items-center w-full md:w-auto">
        <img
          src={item.image}
          alt={item.title}
          className="w-24 h-24 object-contain rounded-lg 
            bg-gray-50 dark:bg-gray-800 p-2"
        />
        <div>
          <h3 className="font-semibold text-gray-800 dark:text-gray-100 line-clamp-1">
            {item.title}
          </h3>
          <p className="text-gray-600 dark:text-gray-400 text-sm">
            💲{item.price} × {item.quantity}
          </p>
          <p className="font-medium text-blue-600 dark:text-blue-400">
            Subtotal: ${subtotal}
          </p>
        </div>
      </div>

      <Button
        variant="destructive"
        size="sm"
        onClick={() => onRemove(item.id)}
        className="bg-red-500 hover:bg-red-600 text-white shadow-sm 
          dark:bg-red-600 dark:hover:bg-red-700 transition-all"
      >
         Hapus
      </Button>
    </div>
  );
}
