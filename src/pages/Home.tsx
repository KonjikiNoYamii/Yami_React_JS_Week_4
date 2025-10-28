import { Link } from "react-router-dom";

export default function Home() {
  return (
    <div className="flex flex-col items-center justify-center min-h-screen bg-gradient-to-b from-blue-50 to-blue-100 p-6">
      <h1 className="text-4xl font-bold mb-4 text-blue-700">🏠 Selamat Datang di E-Commerce Lite!</h1>
      <p className="text-gray-700 mb-6 text-center max-w-xl">
        Temukan produk menarik dan nikmati pengalaman berbelanja yang menyenangkan.
      </p>
      <Link
        to="/products"
        className="px-6 py-3 bg-blue-600 text-white rounded-lg hover:bg-blue-700 transition font-semibold"
      >
        Lihat Produk 🛍️
      </Link>
    </div>
  );
}
