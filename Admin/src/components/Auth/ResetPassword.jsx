import { useState } from "react";
import { Lock, Eye, EyeOff, ShieldCheck, ArrowRight } from "lucide-react";
import Layout from "./layout/Layout";

export default function ResetPassword() {
  const [showPassword, setShowPassword] = useState(false);
  const [loading, setLoading] = useState(false);
  const [success, setSuccess] = useState(false);

  const handleSubmit = (e) => {
    e.preventDefault();
    setLoading(true);
    // Mock simulation
    setTimeout(() => {
      setLoading(false);
      setSuccess(true);
    }, 1500);
  };

  return (
    <Layout>
      <div className="space-y-6">
        {/* Header */}
        <div className="text-center lg:text-left">
          <h2 className="text-3xl font-extrabold tracking-tight text-brand-dark sm:text-4xl">
            Reset Password
          </h2>
          <p className="mt-3 text-brand-muted font-medium">
            Entrez votre nouveau mot de passe pour sécuriser votre compte.
          </p>
        </div>

        {!success ? (
          <form onSubmit={handleSubmit} className="space-y-6 pt-4">
            <div className="space-y-5">
              {/* New Password */}
              <div className="space-y-2">
                <label className="text-xs font-bold uppercase tracking-widest text-brand-muted ml-1">
                  New Password
                </label>
                <div className="relative group">
                  <div className="absolute inset-y-0 left-0 pl-4 flex items-center pointer-events-none text-slate-400 group-focus-within:text-brand-primary transition-colors">
                    <Lock className="w-5 h-5" />
                  </div>
                  <input
                    type={showPassword ? "text" : "password"}
                    placeholder="••••••••"
                    className="block w-full pl-12 pr-12 py-4 bg-brand-bg border border-slate-200 rounded-2xl focus:ring-2 focus:ring-brand-primary focus:border-brand-primary transition-all outline-none font-medium text-brand-dark"
                    required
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
              </div>

              {/* Confirm Password */}
              <div className="space-y-2">
                <label className="text-xs font-bold uppercase tracking-widest text-brand-muted ml-1">
                  Confirm Password
                </label>
                <div className="relative group">
                  <div className="absolute inset-y-0 left-0 pl-4 flex items-center pointer-events-none text-slate-400 group-focus-within:text-brand-primary transition-colors">
                    <ShieldCheck className="w-5 h-5" />
                  </div>
                  <input
                    type="password"
                    placeholder="••••••••"
                    className="block w-full pl-12 pr-4 py-4 bg-brand-bg border border-slate-200 rounded-2xl focus:ring-2 focus:ring-brand-primary focus:border-brand-primary transition-all outline-none font-medium text-brand-dark"
                    required
                  />
                </div>
              </div>
            </div>

            <button
              type="submit"
              disabled={loading}
              className="group relative w-full flex justify-center items-center py-4 px-6 border border-transparent text-sm font-bold rounded-2xl text-white bg-brand-primary hover:bg-brand-primary/90 focus:outline-none focus:ring-2 focus:ring-offset-2 focus:ring-brand-primary transition-all duration-300 disabled:opacity-70 shadow-lg shadow-brand-primary/20"
            >
              {loading ? (
                <span className="flex items-center gap-3 font-bold tracking-widest">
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
                  Updating...
                </span>
              ) : (
                <span className="flex items-center gap-2 tracking-widest uppercase font-bold">
                  Update Password{" "}
                  <ArrowRight className="w-4 h-4 group-hover:translate-x-1 transition-transform" />
                </span>
              )}
            </button>
          </form>
        ) : (
          <div className="p-10 bg-brand-bg border border-brand-primary/20 rounded-3xl text-center space-y-6 animate-in fade-in zoom-in duration-700">
            <div className="w-20 h-20 bg-brand-primary text-white rounded-full flex items-center justify-center mx-auto shadow-xl shadow-brand-primary/20 transition-all">
              <ShieldCheck className="w-10 h-10" />
            </div>
            <div className="space-y-2">
              <h4 className="text-2xl font-bold text-brand-dark">
                Security Updated
              </h4>
              <p className="text-brand-muted font-medium">
                Your password has been successfully reset. You can now use your
                new credentials to access your account.
              </p>
            </div>
            <a
              href="/login"
              className="inline-flex w-full justify-center items-center py-4 px-6 border border-transparent text-sm font-bold rounded-2xl text-white bg-brand-primary hover:bg-brand-primary/90 transition-all duration-300 tracking-widest uppercase shadow-lg shadow-brand-primary/20"
            >
              Go to Login
            </a>
          </div>
        )}
      </div>
    </Layout>
  );
}
