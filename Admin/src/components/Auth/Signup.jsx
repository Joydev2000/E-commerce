import { useState } from "react";
import {
  User,
  Mail,
  Lock,
  AtSign,
  ArrowRight,
  Globe,
  Info,
} from "lucide-react";
import Layout from "./layout/Layout";
import { axiosInstance } from "../../Api/axiosInstance";
import { Link } from "react-router-dom";

export default function Signup() {
  const [form, setForm] = useState({
    name: "",
    username: "",
    email: "",
    password: "",
  });

  const [loading, setLoading] = useState(false);
  const [error, setError] = useState("");
  const [success, setSuccess] = useState("");

  const handleChange = (e) => {
    setForm({
      ...form,
      [e.target.name]: e.target.value,
    });
  };

  const handleSubmit = async (e) => {
    e.preventDefault();
    
    setError("");
    setSuccess("");
    setLoading(true);

    try {
      const response = await axiosInstance.post("/auth/signup", form);
      setSuccess(response.data.message || "Account created successfully. Welcome to DEALPORT!");
      setForm({ name: "", username: "", email: "", password: "" });
    } catch (err) {
      setError(err.response?.data?.message || "Something went wrong. Please try again.");
    } finally {
      setLoading(false);
    }
  };

  return (
    <Layout>
      <div className="space-y-6">
        <div className="text-center lg:text-left">
          <h2 className="text-[32px] font-bold tracking-tightest text-brand-dark">
            Create Account
          </h2>
          <p className="mt-3 text-brand-muted font-semibold">
            Start your journey with our suite of premium tools.
          </p>
        </div>

        {/* Social Register */}
        <div className="grid grid-cols-2 gap-4">
          <button className="flex items-center justify-center gap-3 px-4 py-3 border border-slate-200 rounded-xl hover:bg-slate-50 transition-all duration-300 group font-bold">
            <Globe className="w-5 h-5 group-hover:text-brand-secondary transition-colors" />
            <span className="text-sm text-brand-dark">Google</span>
          </button>
          <button className="flex items-center justify-center gap-3 px-4 py-3 border border-slate-200 rounded-xl hover:bg-slate-50 transition-all duration-300 group font-bold">
            <Info className="w-5 h-5 group-hover:text-brand-primary transition-colors" />
            <span className="text-sm text-brand-dark">GitHub</span>
          </button>
        </div>

        <div className="relative py-2">
          <div className="absolute inset-0 flex items-center">
            <div className="w-full border-t border-slate-100"></div>
          </div>
          <div className="relative flex justify-center text-xs uppercase tracking-widest font-bold">
            <span className="px-4 bg-white text-brand-muted">Or use email</span>
          </div>
        </div>

        {/* Messages */}
        {error && (
          <div className="p-4 bg-red-50 border border-red-100 rounded-2xl animate-in fade-in slide-in-from-top-1">
            <p className="text-red-600 text-sm font-bold leading-none">
              {error}
            </p>
          </div>
        )}
        {success && (
          <div className="p-4 bg-emerald-50 border border-emerald-100 rounded-2xl animate-in fade-in slide-in-from-top-1">
            <p className="text-emerald-700 text-sm font-bold leading-none">
              {success}
            </p>
          </div>
        )}

        {/* Form */}
        <form onSubmit={handleSubmit} className="space-y-4 pt-2">
          <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
            {/* Full Name */}
            <div className="space-y-2">
              <label className="text-xs font-bold uppercase tracking-widest text-[#828282] ml-1">
                Full Name
              </label>
              <div className="relative group">
                <div className="absolute inset-y-0 left-0 pl-4 flex items-center pointer-events-none text-slate-400 group-focus-within:text-brand-primary transition-colors">
                  <User className="w-5 h-5" />
                </div>
                <input
                  type="text"
                  name="name"
                  placeholder="John Doe"
                  value={form.name}
                  onChange={handleChange}
                  className="block w-full pl-12 pr-4 py-3.5 bg-[#F8F9FA] border border-slate-200 rounded-xl focus:ring-2 focus:ring-brand-primary/20 focus:border-brand-primary transition-all outline-none font-semibold text-brand-dark"
                  required
                />
              </div>
            </div>

            {/* Username */}
            <div className="space-y-2">
              <label className="text-xs font-bold uppercase tracking-widest text-[#828282] ml-1">
                Username
              </label>
              <div className="relative group">
                <div className="absolute inset-y-0 left-0 pl-4 flex items-center pointer-events-none text-slate-400 group-focus-within:text-brand-primary transition-colors">
                  <AtSign className="w-5 h-5" />
                </div>
                <input
                  type="text"
                  name="username"
                  placeholder="johndoe"
                  value={form.username}
                  onChange={handleChange}
                  className="block w-full pl-12 pr-4 py-3.5 bg-[#F8F9FA] border border-slate-200 rounded-xl focus:ring-2 focus:ring-brand-primary/20 focus:border-brand-primary transition-all outline-none font-semibold text-brand-dark"
                  required
                />
              </div>
            </div>
          </div>

          {/* Email */}
          <div className="space-y-2">
            <label className="text-xs font-bold uppercase tracking-widest text-[#828282] ml-1">
              Email Address
            </label>
            <div className="relative group">
              <div className="absolute inset-y-0 left-0 pl-4 flex items-center pointer-events-none text-slate-400 group-focus-within:text-brand-primary transition-colors">
                <Mail className="w-5 h-5" />
              </div>
              <input
                type="email"
                name="email"
                placeholder="john@example.com"
                value={form.email}
                onChange={handleChange}
                className="block w-full pl-12 pr-4 py-4 bg-brand-bg border border-slate-200 rounded-2xl focus:ring-2 focus:ring-brand-primary focus:border-brand-primary transition-all outline-none font-medium text-brand-dark"
                required
              />
            </div>
          </div>

          {/* Password */}
          <div className="space-y-2">
            <label className="text-xs font-bold uppercase tracking-widest text-[#828282] ml-1">
              Secret Password
            </label>
            <div className="relative group">
              <div className="absolute inset-y-0 left-0 pl-4 flex items-center pointer-events-none text-slate-400 group-focus-within:text-brand-primary transition-colors">
                <Lock className="w-5 h-5" />
              </div>
              <input
                type="password"
                name="password"
                placeholder="*******"
                value={form.password}
                onChange={handleChange}
                className="block w-full pl-12 pr-4 py-4 bg-brand-bg border border-slate-200 rounded-2xl focus:ring-2 focus:ring-brand-primary focus:border-brand-primary transition-all outline-none font-medium text-brand-dark"
                required
              />
            </div>
          </div>

          <button
            type="submit"
            disabled={loading}
            className="group relative w-full flex justify-center items-center py-3.5 px-6 border border-transparent text-sm font-black rounded-xl text-white bg-brand-primary hover:opacity-90 focus:outline-none focus:ring-2 focus:ring-offset-2 focus:ring-brand-primary transition-all duration-300 disabled:opacity-70 mt-4 shadow-lg shadow-brand-primary/20"
          >
            {loading ? (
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
                Creating Account...
              </span>
            ) : (
              <span className="flex items-center gap-2 tracking-widest uppercase">
                Sign Up{" "}
                <ArrowRight className="w-4 h-4 group-hover:translate-x-1 transition-transform" />
              </span>
            )}
          </button>
        </form>

        <p className="mt-8 text-center text-sm text-brand-muted font-semibold">
          Already a member?{" "}
          <Link to="/login"
            className="font-black text-brand-primary hover:underline hover:opacity-80"
          >
            Log in here
          </Link>
        </p>
      </div>
    </Layout>
  );
}
