import { createContext, useContext, useState, type ReactNode } from "react";

// 🔐 Tipe data user dan context
interface User {
  username: string;
  role: "admin" | "user";
}

interface AuthContextType {
  user: User | null;
  login: (username: string, password: string) => Promise<void>;
  logout: () => void;
  isAuthenticated: boolean;
  isAdmin: boolean;
}

// 🧱 Context utama
const AuthContext = createContext<AuthContextType | undefined>(undefined);

// 🏠 Provider
export function AuthProvider({ children }: { children: ReactNode }) {
  const [user, setUser] = useState<User | null>(null);

  // ✨ Simulasi login dengan async (sesuai soal: simulasi tanpa backend)
  const login = async (username: string, password: string) => {
    await new Promise((resolve) => setTimeout(resolve, 1200)); // simulasi loading
    if (
      (username === "admin" && password === "admin123") ||
      (username === "user" && password === "user123")
    ) {
      const role = username === "admin" ? "admin" : "user";
      setUser({ username, role });
    } else {
      throw new Error("Username atau password salah!");
    }
  };

  // 🚪 Logout sederhana
  const logout = () => {
    setUser(null);
  };

  const value: AuthContextType = {
    user,
    login,
    logout,
    isAuthenticated: !!user,
    isAdmin: user?.role === "admin",
  };

  return <AuthContext.Provider value={value}>{children}</AuthContext.Provider>;
}

// 🧩 Custom hook agar mudah digunakan
export function useAuth() {
  const context = useContext(AuthContext);
  if (!context) {
    throw new Error("useAuth harus digunakan di dalam AuthProvider!");
  }
  return context;
}
