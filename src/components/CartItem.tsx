import type { CartProduct } from "@/contexts/CartContext";
import { Button } from "@/components/ui/button";

interface Props {
  item: CartProduct;
  onRemove: (id: number) => void;
}

export default function CartItem({ item, onRemove }: Props) {
  return (
    <div className="flex justify-between items-center p-4 border rounded-md shadow-sm mb-2">
      <div className="flex gap-4 items-center">
        <img src={item.image} alt={item.title} className="w-20 h-20 object-contain" />
        <div>
          <h3 className="font-semibold">{item.title}</h3>
          <p>${item.price} × {item.quantity} = ${item.price * item.quantity}</p>
        </div>
      </div>
      <Button variant="destructive" size="sm" onClick={() => onRemove(item.id)}>
        🗑️ Hapus
      </Button>
    </div>
  );
}
