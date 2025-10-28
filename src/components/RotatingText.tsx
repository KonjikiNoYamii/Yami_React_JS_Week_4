// src/components/RotatingText.tsx
import { useState, useEffect } from "react";

interface RotatingTextProps {
  texts?: string[];
  interval?: number;
}

export default function RotatingText({
  texts = [
    "Temukan berbagai produk menarik pilihan terbaik untukmu~",
    "Cek promo dan penawaran terbaru setiap hari!",
    "Barang favoritmu menunggu di sini",
    "Jangan lewatkan koleksi eksklusif terbaru!",
  ],
  interval = 3000,
}: RotatingTextProps) {
  const [currentIndex, setCurrentIndex] = useState(0);
  const [visible, setVisible] = useState(true);

  useEffect(() => {
    const fadeDuration = 500; // durasi fade in/out
    const timer = setInterval(() => {
      setVisible(false); // mulai fade out
      setTimeout(() => {
        setCurrentIndex((prev) => (prev + 1) % texts.length);
        setVisible(true); // fade in teks baru
      }, fadeDuration);
    }, interval);

    return () => clearInterval(timer);
  }, [texts, interval]);

  return (
    <p
      className={`text-gray-600 dark:text-gray-400 text-center transition-opacity duration-500 ${
        visible ? "opacity-100" : "opacity-0"
      }`}
    >
      {texts[currentIndex]}
    </p>
  );
}
