// src/pages/Cart.tsx
import { useCart } from "@/contexts/CartContext";
import { Button } from "@/components/ui/button";

export default function Cart() {
  const { cartItems, removeFromCart, clearCart } = useCart();

  if (cartItems.length === 0)
    return (
      <div
        className="min-h-screen flex items-center justify-center 
        bg-gradient-to-b from-white via-gray-50 to-gray-200 
        dark:from-gray-900 dark:via-gray-800 dark:to-gray-900 
        transition-all duration-300"
      >
        <p className="p-10 text-center text-gray-600 dark:text-gray-300 
        bg-gray-50 dark:bg-gray-800/60 
        border border-gray-200 dark:border-gray-700 
        rounded-xl shadow-inner">
          🛒 Keranjang kosong~ belum ada barang nih...
        </p>
      </div>
    );

  const totalPrice = cartItems.reduce(
    (sum, item) => sum + item.price * item.quantity,
    0
  );

  return (
    <div
      className="min-h-screen p-8 max-w-5xl mx-auto 
      bg-gradient-to-b from-white via-gray-50 to-gray-200 
      dark:from-gray-900 dark:via-gray-800 dark:to-gray-900 
      transition-all duration-300"
    >
      <h1 className="text-3xl font-bold mb-8 text-gray-800 dark:text-gray-100 border-b border-gray-200 dark:border-gray-700 pb-3">
        🛒 Keranjang Belanja
      </h1>

      {/* Daftar Item */}
      <div className="flex flex-col gap-5">
        {cartItems.map((item, index) => (
          <div
            key={index}
            className="flex flex-col md:flex-row md:items-center 
            bg-white dark:bg-gray-800 
            border border-gray-200 dark:border-gray-700 
            p-5 rounded-xl shadow-sm hover:shadow-md 
            transition-all duration-300 gap-5"
          >
            <img
              src={item.image}
              alt={item.title}
              className="w-full md:w-36 h-36 object-contain 
              rounded-lg bg-gray-50 dark:bg-gray-700 p-2"
            />
            <div className="flex-1 flex flex-col gap-1 text-gray-700 dark:text-gray-300">
              <h2 className="font-semibold text-lg text-gray-800 dark:text-gray-100 line-clamp-1">
                {item.title}
              </h2>
              <p className="text-gray-500 dark:text-gray-400 text-sm">
                Kategori: {item.category}
              </p>
              <p className="text-gray-600 dark:text-gray-300 text-sm line-clamp-2">
                {item.description}
              </p>
              <p className="font-medium text-gray-800 dark:text-gray-100 mt-1">
                💲{item.price} x {item.quantity}
              </p>
              <p className="font-semibold text-blue-600 dark:text-blue-400">
                Subtotal: ${(item.price * item.quantity).toFixed(2)}
              </p>
            </div>
            <Button
              variant="outline"
              onClick={() => removeFromCart(index)}
              className="border-red-300 dark:border-red-500 
              text-red-500 dark:text-red-400 
              hover:bg-red-50 dark:hover:bg-red-900/40 
              hover:text-red-600 dark:hover:text-red-300 
              transition-all"
            >
              Hapus
            </Button>
          </div>
        ))}
      </div>

      {/* Total & Tombol Kosongkan */}
      <div
        className="mt-8 flex flex-col md:flex-row justify-between items-center gap-4 
        bg-gray-50 dark:bg-gray-800/50 
        p-5 rounded-xl border border-gray-200 dark:border-gray-700 
        shadow-inner"
      >
        <p className="text-2xl font-bold text-gray-800 dark:text-gray-100">
          Total:{" "}
          <span className="text-blue-600 dark:text-blue-400">
            ${totalPrice.toFixed(2)}
          </span>
        </p>
        <Button
          variant="destructive"
          onClick={clearCart}
          className="bg-red-500 hover:bg-red-600 dark:bg-red-600 dark:hover:bg-red-700 
          text-white shadow-sm transition-all"
        >
           Clear
        </Button>
      </div>
    </div>
  );
}
