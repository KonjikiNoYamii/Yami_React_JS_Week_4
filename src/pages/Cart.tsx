import { useCart } from "@/contexts/CartContext";
import { Button } from "@/components/ui/button";

export default function Cart() {
  const { cartItems, removeFromCart, clearCart } = useCart();

  if (cartItems.length === 0) return <p className="p-10 text-center">🛒 Keranjang kosong</p>;

  const totalPrice = cartItems.reduce(
    (sum, item) => sum + item.price * item.quantity,
    0
  );

  return (
    <div className="p-6">
      <h1 className="text-2xl font-bold mb-6">🛒 Keranjang Belanja</h1>

      <div className="flex flex-col gap-4">
        {cartItems.map((item, index) => (
          <div key={index} className="flex flex-col md:flex-row md:items-center border p-4 rounded-md shadow-sm gap-4">
            <img src={item.image} alt={item.title} className="w-full md:w-32 object-contain" />
            <div className="flex-1 flex flex-col gap-1">
              <h2 className="font-semibold text-lg">{item.title}</h2>
              <p className="text-gray-600">Kategori: {item.category}</p>
              <p className="text-gray-800">{item.description}</p>
              <p className="font-semibold">${item.price} x {item.quantity}</p>
              <p className="font-bold">Subtotal: ${item.price * item.quantity}</p>
            </div>
            <Button variant="destructive" onClick={() => removeFromCart(index)}>
              🗑️ Hapus
            </Button>
          </div>
        ))}
      </div>

      <div className="mt-6 flex justify-between items-center">
        <p className="text-xl font-bold">Total: ${totalPrice}</p>
        <Button variant="destructive" onClick={clearCart}>
          🧹 Kosongkan Keranjang
        </Button>
      </div>
    </div>
  );
}
