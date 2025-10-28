import { useEffect } from "react";
import { useForm } from "react-hook-form";
import { useProducts } from "@/contexts/ProductContext";
import { Button } from "@/components/ui/button";
import { Input } from "@/components/ui/input";
import { Label } from "@/components/ui/label";
import { Dialog, DialogContent, DialogHeader, DialogTitle } from "@/components/ui/dialog";

interface ProductFormProps {
  productId: number | null;
  onClose: () => void;
}

interface ProductFormData {
  title: string;
  price: number;
  image: string;
  category: string;
  description: string;
}

export default function ProductForm({ productId, onClose }: ProductFormProps) {
  const { products, addProduct, editProduct } = useProducts();

  const {
    register,
    handleSubmit,
    reset,
    trigger,
    formState: { errors, isSubmitting },
  } = useForm<ProductFormData>({
    mode: "onChange",
  });

  const currentProduct = products.find((p) => p.id === productId);

  useEffect(() => {
    if (currentProduct) {
      reset(currentProduct);
    } else {
      reset({
        title: "",
        price: 0,
        image: "",
        category: "",
        description: "",
      });
    }
  }, [currentProduct, reset]);

  const onSubmit = async (data: ProductFormData) => {
    const isValid = await trigger();
    if (!isValid) return;

    if (productId) {
      editProduct({ ...data, id: productId });
    } else {
      addProduct({ ...data, id: Date.now() });
    }
    onClose();
  };

  return (
    <Dialog open onOpenChange={onClose}>
      <DialogContent className="max-w-md">
        <DialogHeader>
          <DialogTitle>{productId ? "✏️ Edit Produk" : "🆕 Tambah Produk Baru"}</DialogTitle>
        </DialogHeader>

        <form onSubmit={handleSubmit(onSubmit)} className="space-y-4">
          <div>
            <Label htmlFor="title">Nama Produk</Label>
            <Input
              id="title"
              {...register("title", { required: "Nama produk wajib diisi", minLength: { value: 3, message: "Minimal 3 karakter" } })}
              placeholder="Masukkan nama produk"
            />
            {errors.title && <p className="text-red-500 text-sm">{errors.title.message}</p>}
          </div>

          <div>
            <Label htmlFor="price">Harga</Label>
            <Input
              id="price"
              type="number"
              {...register("price", {
                required: "Harga wajib diisi",
                min: { value: 1, message: "Harga harus lebih dari 0" },
                valueAsNumber: true,
              })}
              placeholder="Masukkan harga"
            />
            {errors.price && <p className="text-red-500 text-sm">{errors.price.message}</p>}
          </div>

          <div>
            <Label htmlFor="image">URL Gambar</Label>
            <Input
              id="image"
              {...register("image", {
                required: "URL gambar wajib diisi",
                pattern: { value: /^https?:\/\/.+\.(jpg|jpeg|png|webp)$/i, message: "URL gambar tidak valid" },
              })}
              placeholder="https://example.com/image.jpg"
            />
            {errors.image && <p className="text-red-500 text-sm">{errors.image.message}</p>}
          </div>

          <div>
            <Label htmlFor="category">Kategori</Label>
            <Input
              id="category"
              {...register("category", { required: "Kategori wajib diisi" })}
              placeholder="Masukkan kategori produk"
            />
            {errors.category && <p className="text-red-500 text-sm">{errors.category.message}</p>}
          </div>

          <div>
            <Label htmlFor="description">Deskripsi</Label>
            <Input
              id="description"
              {...register("description", { required: "Deskripsi wajib diisi", minLength: { value: 5, message: "Minimal 5 karakter" } })}
              placeholder="Masukkan deskripsi singkat"
            />
            {errors.description && <p className="text-red-500 text-sm">{errors.description.message}</p>}
          </div>

          <div className="flex justify-end gap-3 pt-3">
            <Button type="button" variant="outline" onClick={onClose}>
              Batal
            </Button>
            <Button type="submit" disabled={isSubmitting}>
              {isSubmitting ? "⏳ Menyimpan..." : productId ? "💾 Simpan Perubahan" : "➕ Tambah Produk"}
            </Button>
          </div>
        </form>
      </DialogContent>
    </Dialog>
  );
}
