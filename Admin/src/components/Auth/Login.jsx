import { useState, useTransition, use, Suspense } from "react";
import { Mail, Lock, Eye, EyeOff, ArrowRight } from "lucide-react";
import Layout from "./layout/Layout";
import { axiosInstance } from "../../Api/axiosInstance";
import { useNavigate, Navigate } from "react-router-dom";
import { useForm } from "react-hook-form";

/**
 * Fallback skeleton loader for the Login form while authentication session is checking.
 */
function LoginSkeleton() {
  return (
    <div className="space-y-6 animate-pulse">
      <div className="text-center lg:text-left space-y-3">
        <div className="h-9 bg-slate-200 rounded-lg w-2/3 mx-auto lg:mx-0"></div>
        <div className="h-4 bg-slate-200 rounded-lg w-5/6 mx-auto lg:mx-0"></div>
      </div>

      <div className="space-y-5 pt-4">
        {/* Email Field Skeleton */}
        <div className="space-y-2">
          <div className="h-3 bg-slate-200 rounded w-1/4"></div>
          <div className="h-12 bg-slate-100 rounded-xl border border-slate-200/50"></div>
        </div>

        {/* Password Field Skeleton */}
        <div className="space-y-2">
          <div className="flex justify-between items-center">
            <div className="h-3 bg-slate-200 rounded w-1/4"></div>
            <div className="h-3 bg-slate-200 rounded w-1/5"></div>
          </div>
          <div className="h-12 bg-slate-100 rounded-xl border border-slate-200/50"></div>
        </div>

        {/* Checkbox Skeleton */}
        <div className="flex items-center gap-3">
          <div className="h-4 w-4 bg-slate-200 rounded"></div>
          <div className="h-4 bg-slate-200 rounded w-1/2"></div>
        </div>

        {/* Submit Button Skeleton */}
        <div className="h-12 bg-slate-200 rounded-xl"></div>
      </div>
    </div>
  );
}

/**
 * Core LoginForm component.
 * Uses React 19's `use` hook to resolve the active session promise.
 */
function LoginForm({ sessionPromise }) {
  // Read active session using the use hook (triggers Suspense if pending)
  const session = use(sessionPromise);
  const navigate = useNavigate();

  // If already authenticated, redirect immediately
  if (session.isAuthenticated) {
    return <Navigate to="/admin" replace />;
  }

  const [showPassword, setShowPassword] = useState(false);
  const [message, setMessage] = useState("");
  const [isSuccess, setIsSuccess] = useState(false);
  const [isPending, startTransition] = useTransition();

  const {
    register,
    handleSubmit,
    formState: { errors },
  } = useForm({
    defaultValues: {
      username: "",
      password: "",
    },
  });

  // Show the skeleton loader while the login API call is processing
  if (isPending) {
    return <LoginSkeleton />;
  }

  const onSubmit = (formData) => {
    setMessage("");

    // Use transition to manage async loading states natively in React 19
    startTransition(async () => {
      try {
        const response = await axiosInstance.post("/auth/signin", formData);
        const data = response.data;

        setIsSuccess(true);
        setMessage(data.message || "Logged in successfully!");

        const token = data.data?.token || data.token;
        const userObj = data.data?.user || data.user;
        const userId = userObj?.id || userObj?._id || data._id || data.id;

        localStorage.setItem("token", token);
        if (userId) {
          localStorage.setItem("userId", userId);
        }

        // Redirect immediately
        navigate("/admin", { replace: true });
      } catch (error) {
        console.error("Login failed:", error);

        const errorMsg =
          error.response?.data?.message ||
          error.message ||
          "Login failed. Please try again.";

        setIsSuccess(false);
        setMessage(errorMsg);
      }
    });
  };

  return (
    <div className="space-y-6">
      <div className="text-center lg:text-left">
        <h2 className="text-[32px] font-bold tracking-tightest text-brand-dark">
          Welcome Back
        </h2>
        <p className="mt-3 text-brand-muted font-semibold">
          Manage your platform with our suite of premium tools.
        </p>
      </div>

      {message && (
        <div
          className={`text-center text-sm font-medium px-4 py-2 rounded-lg border ${
            isSuccess
              ? "text-green-700 bg-green-50 border-green-200"
              : "text-red-600 bg-red-50 border-red-200"
          }`}
        >
          {message}
        </div>
      )}

      <form onSubmit={handleSubmit(onSubmit)} className="space-y-6 pt-4">
        <div className="space-y-5">
          {/* Email or Username */}
          <div className="space-y-2">
            <label className="text-xs font-bold uppercase tracking-widest text-[#828282] ml-1">
              Email or Username
            </label>
            <div className="relative group">
              <div className="absolute inset-y-0 left-0 pl-4 flex items-center pointer-events-none text-slate-400 group-focus-within:text-brand-primary transition-colors">
                <Mail className="w-5 h-5" />
              </div>
              <input
                type="text"
                placeholder="name@example.com"
                className={`block w-full pl-12 pr-4 py-3.5 bg-[#F8F9FA] border rounded-xl focus:ring-2 outline-none font-semibold transition-all ${
                  errors.username
                    ? "border-red-300 focus:ring-red-200 focus:border-red-500"
                    : "border-slate-200 focus:ring-brand-primary/20 focus:border-brand-primary"
                } text-brand-dark`}
                {...register("username", { required: "Email or Username is required" })}
              />
            </div>
            {errors.username && (
              <p className="text-red-500 text-xs font-bold mt-1.5 ml-1">
                {errors.username.message}
              </p>
            )}
          </div>

          {/* Password */}
          <div className="space-y-2">
            <div className="flex justify-between items-center px-1">
              <label className="text-xs font-bold uppercase tracking-widest text-[#828282]">
                Password
              </label>
              <a
                href="/forgot-password"
                className="text-xs font-black text-brand-primary hover:underline"
              >
                Forgot password?
              </a>
            </div>
            <div className="relative group">
              <div className="absolute inset-y-0 left-0 pl-4 flex items-center pointer-events-none text-slate-400 group-focus-within:text-brand-primary transition-colors">
                <Lock className="w-5 h-5" />
              </div>
              <input
                type={showPassword ? "text" : "password"}
                placeholder="••••••••"
                className={`block w-full pl-12 pr-12 py-3.5 bg-[#F8F9FA] border rounded-xl focus:ring-2 outline-none font-semibold transition-all ${
                  errors.password
                    ? "border-red-300 focus:ring-red-200 focus:border-red-500"
                    : "border-slate-200 focus:ring-brand-primary/20 focus:border-brand-primary"
                } text-brand-dark`}
                {...register("password", { required: "Password is required" })}
              />
              <button
                type="button"
                onClick={() => setShowPassword(!showPassword)}
                className="absolute inset-y-0 right-0 pr-4 flex items-center text-slate-400 hover:text-brand-dark transition-colors"
              >
                {showPassword ? (
                  <EyeOff className="w-5 h-5" />
                ) : (
                  <Eye className="w-5 h-5" />
                )}
              </button>
            </div>
            {errors.password && (
              <p className="text-red-500 text-xs font-bold mt-1.5 ml-1">
                {errors.password.message}
              </p>
            )}
          </div>
        </div>

        {/* Remember Me */}
        <div className="flex items-center px-1">
          <input
            id="remember-me"
            type="checkbox"
            className="h-4 w-4 text-brand-primary focus:ring-brand-primary border-slate-300 rounded cursor-pointer"
          />
          <label
            htmlFor="remember-me"
            className="ml-3 block text-sm font-medium text-brand-muted cursor-pointer"
          >
            Remember me for 30 days
          </label>
        </div>

        {/* Submit Button */}
        <button
          type="submit"
          disabled={isPending}
          className="group relative w-full flex justify-center items-center py-3.5 px-6 border border-transparent text-sm font-black rounded-xl text-white bg-brand-primary hover:opacity-90 focus:outline-none focus:ring-2 focus:ring-offset-2 focus:ring-brand-primary transition-all duration-300 disabled:opacity-70 shadow-lg shadow-brand-primary/20"
        >
          {isPending ? (
            <span className="flex items-center gap-3">
              <svg
                className="animate-spin h-5 w-5 text-white"
                fill="none"
                viewBox="0 0 24 24"
              >
                <circle
                  className="opacity-25"
                  cx="12"
                  cy="12"
                  r="10"
                  stroke="currentColor"
                  strokeWidth="4"
                ></circle>
                <path
                  className="opacity-75"
                  fill="currentColor"
                  d="M4 12a8 8 0 018-8V0C5.373 0 0 5.373 0 12h4zm2 5.291A7.962 7.962 0 014 12H0c0 3.042 1.135 5.824 3 7.938l3-2.647z"
                ></path>
              </svg>
              Logging in...
            </span>
          ) : (
            <span className="flex items-center gap-2 tracking-widest uppercase">
              Sign In{" "}
              <ArrowRight className="w-4 h-4 group-hover:translate-x-1 transition-transform" />
            </span>
          )}
        </button>
      </form>

      {/* Footer */}
      <p className="mt-8 text-center text-sm text-brand-muted font-semibold">
        Don't have an account?{" "}
        <a
          href="/signup"
          className="font-black text-brand-primary hover:underline hover:opacity-80"
        >
          Create an account
        </a>
      </p>
    </div>
  );
}

/**
 * Entry-point for Login wrapped in Layout and Suspense.
 */
export default function Login() {
  // Initialize the session checking Promise once when the Login component mounts.
  // We use a small delay (e.g., 500ms) to ensure the LoginSkeleton is shown on page load,
  // providing a smooth transition whether the user is already authenticated or not.
  const [sessionPromise] = useState(() => {
    return new Promise((resolve) => {
      setTimeout(() => {
        const token = localStorage.getItem("token");
        if (token && token !== "undefined") {
          resolve({ isAuthenticated: true, token });
        } else {
          resolve({ isAuthenticated: false });
        }
      }, 500);
    });
  });

  return (
    <Layout>
      <Suspense fallback={<LoginSkeleton />}>
        <LoginForm sessionPromise={sessionPromise} />
      </Suspense>
    </Layout>
  );
}
