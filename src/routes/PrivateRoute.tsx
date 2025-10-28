import { Navigate } from "react-router-dom";
import { useAuth } from "@/contexts/AuthContexts";
import type { JSX } from "react";

interface PrivateRouteProps {
  children: JSX.Element;
  adminOnly?: boolean;
}

export default function PrivateRoute({
  children,
  adminOnly = false,
}: PrivateRouteProps) {
  const { isAuthenticated, isAdmin } = useAuth();

  if (!isAuthenticated) {
    return <Navigate to="/login" replace />;
  }

  if (adminOnly && !isAdmin) {
    return (
      <div className="min-h-screen flex items-center justify-center">
        <h2 className="text-2xl font-semibold text-red-600">
          🚫 Akses ditolak — Halaman ini hanya untuk Admin!
        </h2>
      </div>
    );
  }

  return children;
}
