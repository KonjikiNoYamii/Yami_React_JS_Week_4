import { useState } from "react";
import { useForm } from "react-hook-form";
import { useNavigate } from "react-router-dom";
import { Input } from "@/components/ui/input";
import { Button } from "@/components/ui/button";
import { Progress } from "@/components/ui/progress";
import { useAuth } from "@/contexts/AuthContexts";
interface LoginFormData {
  username: string;
  password: string;
}

export default function Login() {
  const { login } = useAuth();
  const navigate = useNavigate();
  const [progress, setProgress] = useState(0);
  const [errorMsg, setErrorMsg] = useState("");

  // ⚙️ useForm digunakan agar state lebih sedikit
  const {
    register,
    handleSubmit,
    trigger,
    formState: { errors, isSubmitting },
  } = useForm<LoginFormData>();

  // 🚪 Handler login
const onSubmit = async (data: LoginFormData) => {
  try {
    setErrorMsg("");
    setProgress(25);
    await trigger(); // validasi manual
    setProgress(50);

    await login(data.username, data.password);
    setProgress(100);

    setTimeout(() => {
      if (data.username === "admin") {
        navigate("/dashboard");
      } else {
        navigate("/products");
      }
    }, 800);
  } catch (err: any) {
    setErrorMsg(err.message);
    setProgress(0);
  }
};

  return (
    <div className="flex items-center justify-center min-h-screen bg-gradient-to-b from-slate-100 to-slate-200">
      <div className="w-full max-w-md bg-white shadow-xl rounded-xl p-8">
        <h1 className="text-3xl font-bold text-center mb-6 text-gray-800">
          🔐 Login Dashboard
        </h1>

        {/* Progress Bar */}
        <Progress value={progress} className="mb-6" />

        <form onSubmit={handleSubmit(onSubmit)} className="space-y-5">
          {/* Username */}
          <div>
            <Input
              placeholder="Username (admin / user)"
              {...register("username", { required: "Username wajib diisi" })}
            />
            {errors.username && (
              <p className="text-sm text-red-600 mt-1">
                {errors.username.message}
              </p>
            )}
          </div>

          {/* Password */}
          <div>
            <Input
              type="password"
              placeholder="Password (admin123 / user123)"
              {...register("password", { required: "Password wajib diisi" })}
            />
            {errors.password && (
              <p className="text-sm text-red-600 mt-1">
                {errors.password.message}
              </p>
            )}
          </div>

          {/* Error Message */}
          {errorMsg && (
            <div className="text-center text-red-600 font-medium">
              {errorMsg}
            </div>
          )}

          {/* Button */}
          <Button
            type="submit"
            disabled={isSubmitting}
            className="w-full font-semibold"
          >
            {isSubmitting ? "Memproses..." : "Masuk"}
          </Button>
        </form>

        <p className="text-sm text-gray-500 text-center mt-4">
          Gunakan akun: <strong>admin/admin123</strong> atau{" "}
          <strong>user/user123</strong>
        </p>
      </div>
    </div>
  );
}
