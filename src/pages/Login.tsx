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

  const {
    register,
    handleSubmit,
    trigger,
    formState: { errors, isSubmitting },
  } = useForm<LoginFormData>();

  // 🚪 Handler Login
  const onSubmit = async (data: LoginFormData) => {
    try {
      setErrorMsg("");
      setProgress(25);
      await trigger();
      setProgress(50);

      await login(data.username, data.password);
      setProgress(100);

      setTimeout(() => {
        if (data.username === "admin") navigate("/dashboard");
        else navigate("/products");
      }, 800);
    } catch (err: any) {
      setErrorMsg(err.message);
      setProgress(0);
    }
  };

  return (
    <div className="min-h-screen flex items-center justify-center bg-gradient-to-b from-white via-gray-50 to-gray-200 dark:from-gray-900 dark:via-gray-950 dark:to-black px-4 transition-colors duration-500">
      <div className="w-full max-w-md bg-white/80 dark:bg-gray-900/80 backdrop-blur-md shadow-lg border border-gray-200 dark:border-gray-700 rounded-2xl p-8 transition-all duration-500">
        {/* Judul */}
        <h1 className="text-3xl font-bold text-center mb-6 text-gray-800 dark:text-gray-100">
          🔐 Login ke Dashboard
        </h1>

{/* Progress Bar */}
<Progress
  value={progress}
  className="mb-6 h-2 bg-blue-200 [&>div]:bg-blue-500"
/>

        {/* Form Login */}
        <form onSubmit={handleSubmit(onSubmit)} className="space-y-5">
          {/* Username */}
          <div>
            <Input
              placeholder="Username (admin / user)"
              className="bg-gray-50 dark:bg-gray-800 border-gray-300 dark:border-gray-700 text-gray-800 dark:text-gray-200 focus:border-blue-500 dark:focus:border-blue-400 focus:ring-blue-500 dark:focus:ring-blue-400"
              {...register("username", { required: "Username wajib diisi" })}
            />
            {errors.username && (
              <p className="text-sm text-red-600 dark:text-red-400 mt-1">
                {errors.username.message}
              </p>
            )}
          </div>

          {/* Password */}
          <div>
            <Input
              type="password"
              placeholder="Password (admin123 / user123)"
              className="bg-gray-50 dark:bg-gray-800 border-gray-300 dark:border-gray-700 text-gray-800 dark:text-gray-200 focus:border-blue-500 dark:focus:border-blue-400 focus:ring-blue-500 dark:focus:ring-blue-400"
              {...register("password", { required: "Password wajib diisi" })}
            />
            {errors.password && (
              <p className="text-sm text-red-600 dark:text-red-400 mt-1">
                {errors.password.message}
              </p>
            )}
          </div>

          {/* Error Message */}
          {errorMsg && (
            <div className="text-center text-red-600 dark:text-red-400 font-medium bg-red-50 dark:bg-red-900/30 border border-red-200 dark:border-red-700 rounded-md py-2">
              {errorMsg}
            </div>
          )}

          {/* Tombol Login */}
          <Button
            type="submit"
            disabled={isSubmitting}
            className="w-full font-semibold bg-blue-600 hover:bg-blue-700 dark:bg-blue-500 dark:hover:bg-blue-600 text-white transition-all"
          >
            {isSubmitting ? "Memproses..." : "Masuk"}
          </Button>
        </form>

        {/* Info Akun */}
        <p className="text-sm text-gray-500 dark:text-gray-400 text-center mt-5">
          Gunakan akun: <strong>admin/admin123</strong> atau{" "}
          <strong>user/user123</strong>
        </p>
      </div>
    </div>
  );
}
