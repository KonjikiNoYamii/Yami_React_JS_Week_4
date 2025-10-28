import {
  BrowserRouter as Router,
  Routes,
  Route,
  Navigate,
} from "react-router-dom";
import { AuthProvider } from "@/contexts/AuthContexts";
import { ProductProvider } from "@/contexts/ProductContext";
import { PublicProductProvider } from "@/contexts/PublicProductContext";
import { CartProvider } from "@/contexts/CartContext";
import { ThemeProvider } from "@/contexts/ThemeContext"; // pastikan ini sudah ada ya Master 💫

import Navbar from "@/components/Navbar";
import Products from "@/pages/Products";
import ProductDetail from "@/pages/ProductDetail";
import Dashboard from "@/pages/Dashboard";
import Login from "@/pages/Login";
import Cart from "@/pages/Cart";
import PrivateRoute from "./routes/PrivateRoute";
import Home from "@/pages/Home";

export default function App() {
  return (
    <ThemeProvider>
      <AuthProvider>
        <ProductProvider>
          <PublicProductProvider>
            <CartProvider>
              <Router>
                <div className="min-h-screen flex flex-col bg-slate-100 dark:bg-gray-950 text-gray-900 dark:text-gray-100 transition-colors duration-300">
                  {/* Navbar */}
                  <Navbar />

                  {/* Routes */}
                  <main className="flex-grow">
                    <Routes>
                      {/* Home */}
                      <Route path="/" element={<Home />} />

                      {/* Public routes */}
                      <Route path="/products" element={<Products />} />
                      <Route path="/products/:id" element={<ProductDetail />} />
                      <Route path="/cart" element={<Cart />} />
                      <Route path="/login" element={<Login />} />

                      {/* Admin Dashboard → PrivateRoute */}
                      <Route
                        path="/dashboard"
                        element={
                          <PrivateRoute adminOnly>
                            <Dashboard />
                          </PrivateRoute>
                        }
                      />

                      {/* Catch-all redirect */}
                      <Route path="*" element={<Navigate to="/" replace />} />
                    </Routes>
                  </main>
                </div>
              </Router>
            </CartProvider>
          </PublicProductProvider>
        </ProductProvider>
      </AuthProvider>
    </ThemeProvider>
  );
}
