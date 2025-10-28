import { Link, useNavigate, useLocation } from "react-router-dom";
import { useAuth } from "@/contexts/AuthContexts";
import { useCart } from "@/contexts/CartContext";
import { useTheme } from "@/contexts/ThemeContext";
import { Button } from "@/components/ui/button";

export default function Navbar() {
  const { user, isAuthenticated, logout } = useAuth();
  const { cartItems } = useCart();
  const { theme, toggleTheme } = useTheme();
  const navigate = useNavigate();
  const location = useLocation();

  const handleLogout = () => {
    logout();
    navigate("/login");
  };

  return (
    <nav className="sticky top-0 z-50 bg-white dark:bg-gray-900 shadow-md border-b border-gray-200 dark:border-gray-700 px-8 py-4 flex justify-between items-center transition-all duration-500">
      {/* === Bagian Kiri (Link Navigasi) === */}
      <div className="flex gap-6 items-center">
        {[
          { to: "/", label: "Home" },
          { to: "/products", label: "Products" },
        ].map((link) => (
          <Link
            key={link.to}
            to={link.to}
            className={`relative text-gray-700 dark:text-gray-200 font-medium transition-all duration-300 hover:text-blue-500
              after:content-[''] after:absolute after:-bottom-1 after:left-0 after:w-0 after:h-[2px] after:bg-blue-500 after:rounded-full after:transition-all after:duration-300 hover:after:w-full
              ${
                location.pathname === link.to
                  ? "text-blue-600 dark:text-blue-400 after:w-full"
                  : ""
              }
            `}
          >
            {link.label}
          </Link>
        ))}

        {isAuthenticated && cartItems.length > 0 && (
          <Link
            to="/cart"
            className="relative text-gray-700 dark:text-gray-200 hover:text-blue-500 transition-all duration-300
              after:content-[''] after:absolute after:-bottom-1 after:left-0 after:w-0 after:h-[2px] after:bg-blue-500 after:rounded-full after:transition-all after:duration-300 hover:after:w-full"
          >
            🛒 Cart ({cartItems.length})
          </Link>
        )}

        {isAuthenticated && user?.role === "admin" && (
          <Link
            to="/dashboard"
            className="relative text-gray-700 dark:text-gray-200 hover:text-blue-500 transition-all duration-300
              after:content-[''] after:absolute after:-bottom-1 after:left-0 after:w-0 after:h-[2px] after:bg-blue-500 after:rounded-full after:transition-all after:duration-300 hover:after:w-full"
          >
            Dashboard
          </Link>
        )}
      </div>

      {/* === Bagian Kanan (Tema + Auth Button) === */}
      <div className="flex items-center gap-3">
        {!isAuthenticated ? (
          <Button
            variant="outline"
            onClick={() => navigate("/login")}
            className="border-gray-300 text-gray-700 bg-white hover:bg-gray-100 dark:bg-gray-800 dark:text-gray-200 transition-all duration-300"
          >
            Login
          </Button>
        ) : (
          <>
            <span className="text-gray-800 dark:text-gray-100 font-medium">
              Hi, {user?.username}!
            </span>
            <Button
              variant="destructive"
              onClick={handleLogout}
              className="bg-red-500 hover:bg-red-600 text-white transition-all duration-300"
            >
              Logout
            </Button>
          </>
        )}
        <Button
          variant="outline"
          onClick={toggleTheme}
          className="border-gray-300 text-gray-700 bg-gray-50 hover:bg-gray-100 dark:bg-gray-800 dark:text-gray-200 transition-all duration-300 text-2xl"
        >
          {theme === "light" ? "⏾" : "☼"}
        </Button>
      </div>
    </nav>
  );
}
