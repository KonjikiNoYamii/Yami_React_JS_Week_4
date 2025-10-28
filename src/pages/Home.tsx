import { Link } from "react-router-dom";

export default function Home() {
  return (
    <div
      className="flex flex-col items-center justify-center min-h-screen 
      bg-gradient-to-b from-white via-gray-50 to-gray-200 
      dark:from-gray-900 dark:via-gray-800 dark:to-gray-900 
      p-6 transition-all duration-300"
    >
      {/* Judul */}
      <h1 className="text-4xl font-bold mb-4 text-gray-800 dark:text-gray-100">
        🏠 Selamat Datang di Yami-Store!
      </h1>

      {/* Deskripsi */}
      <p className="text-gray-700 dark:text-gray-300 mb-6 text-center max-w-xl leading-relaxed">
        Temukan produk menarik dan nikmati pengalaman berbelanja yang menyenangkan.
      </p>

      {/* Tombol */}
      <Link
        to="/products"
        className="px-6 py-3 bg-blue-600 text-white rounded-lg 
          hover:bg-blue-700 dark:bg-blue-500 dark:hover:bg-blue-600 
          font-semibold transition-all duration-300 shadow-sm"
      >
        Lihat Produk 
      </Link>
    </div>
  );
}
