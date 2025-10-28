import { Link, useNavigate } from "react-router-dom";
import { useAuth } from "@/contexts/AuthContexts";
import { useCart } from "@/contexts/CartContext";
import { Button } from "@/components/ui/button";

export default function Navbar() {
  const { user, isAuthenticated, logout } = useAuth();
  const { cartItems } = useCart();
  const navigate = useNavigate();

  const handleLogout = () => {
    logout();
    navigate("/login");
  };

  return (
    <nav className="bg-white shadow-md px-6 py-4 flex justify-between items-center">
      <div className="flex gap-4 items-center">
        <Link to="/" className="text-xl font-bold text-gray-800 hover:text-blue-600">
          🏠 Home
        </Link>
        <Link to="/products" className="text-gray-700 hover:text-blue-600">
          🛍️ Products
        </Link>
        {isAuthenticated && user?.role === "admin" && (
          <Link to="/dashboard" className="text-gray-700 hover:text-blue-600">
            📦 Dashboard
          </Link>
        )}
        {isAuthenticated && cartItems.length > 0 && (
          <Link to="/cart" className="text-gray-700 hover:text-blue-600">
            🛒 Cart ({cartItems.length})
          </Link>
        )}
      </div>

      <div>
        {!isAuthenticated ? (
          <Button variant="outline" onClick={() => navigate("/login")}>
            Login
          </Button>
        ) : (
          <div className="flex items-center gap-2">
            <span className="text-gray-700 font-medium">Hi, {user?.username}!</span>
            <Button variant="destructive" onClick={handleLogout}>
              Logout
            </Button>
          </div>
        )}
      </div>
    </nav>
  );
}
