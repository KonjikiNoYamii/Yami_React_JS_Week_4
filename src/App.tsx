import { BrowserRouter as Router, Routes, Route, Navigate } from "react-router-dom";
import { AuthProvider } from "@/contexts/AuthContexts";
import { ProductProvider } from "@/contexts/ProductContext";
import { PublicProductProvider } from "@/contexts/PublicProductContext";
import { CartProvider } from "@/contexts/CartContext";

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
    <AuthProvider>
      <ProductProvider>
        <PublicProductProvider>
          <CartProvider>
            <Router>
              <Navbar />
              <div className="min-h-screen bg-slate-100">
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
              </div>
            </Router>
          </CartProvider>
        </PublicProductProvider>
      </ProductProvider>
    </AuthProvider>
  );
}
