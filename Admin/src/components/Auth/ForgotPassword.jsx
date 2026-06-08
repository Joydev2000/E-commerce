import { useState } from "react";
import { Mail, ArrowRight, ArrowLeft } from "lucide-react";
import Layout from "./layout/Layout";

export default function ForgotPassword() {
  const [loading, setLoading] = useState(false);
  const [submitted, setSubmitted] = useState(false);

  const handleSubmit = (e) => {
    e.preventDefault();
    setLoading(true);
    // Mock simulation
    setTimeout(() => {
      setLoading(false);
      setSubmitted(true);
    }, 1500);
  };

  return (
    <Layout>
      <div className="space-y-6">
        {/* Back Link */}
        <a
          href="/login"
          className="inline-flex items-center gap-2 text-sm font-bold text-slate-500 hover:text-fashion-gold transition-colors group"
        >
          <ArrowLeft className="w-4 h-4 group-hover:-translate-x-1 transition-transform" />
          Back to Login
        </a>

        {/* Header */}
        <div className="text-center lg:text-left">
          <h2 className="text-3xl  font-extrabold tracking-tight text-fashion-deep sm:text-4xl">
            Forgot Password?
          </h2>
          <p className="mt-3 text-slate-500 font-medium">
            No worries. Enter your email and we'll send you a recovery link.
          </p>
        </div>

        {!submitted ? (
          <form onSubmit={handleSubmit} className="space-y-6 pt-4">
            <div className="space-y-2">
              <label className="text-xs font-bold uppercase tracking-widest text-slate-500 ml-1">
                Email Address
              </label>
              <div className="relative group">
                <div className="absolute inset-y-0 left-0 pl-4 flex items-center pointer-events-none text-slate-400 group-focus-within:text-fashion-gold transition-colors">
                  <Mail className="w-5 h-5" />
                </div>
                <input
                  type="email"
                  placeholder="your-email@premium.com"
                  className="block w-full pl-12 pr-4 py-4 bg-fashion-cream/30 border border-slate-200 rounded-2xl focus:ring-2 focus:ring-fashion-gold focus:border-fashion-gold transition-all outline-none font-medium text-fashion-deep"
                  required
                />
              </div>
            </div>

            <button
              type="submit"
              disabled={loading}
              className="group relative w-full flex justify-center items-center py-4 px-6 border border-transparent text-sm font-bold rounded-2xl text-white bg-fashion-deep hover:bg-black focus:outline-none focus:ring-2 focus:ring-offset-2 focus:ring-fashion-deep transition-all duration-300 disabled:opacity-70"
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
                  Sending Link...
                </span>
              ) : (
                <span className="flex items-center gap-2 tracking-widest uppercase">
                  Send Recovery Link{" "}
                  <ArrowRight className="w-4 h-4 group-hover:translate-x-1 transition-transform" />
                </span>
              )}
            </button>
          </form>
        ) : (
          <div className="p-8 bg-emerald-50 border border-emerald-100 rounded-3xl text-center space-y-4 animate-in fade-in zoom-in duration-500">
            <div className="w-16 h-16 bg-emerald-100 text-emerald-600 rounded-full flex items-center justify-center mx-auto mb-2">
              <Mail className="w-8 h-8" />
            </div>
            <h4 className="text-xl font-bold text-emerald-900">
              Check your email
            </h4>
            <p className="text-emerald-700 font-medium">
              We've sent a password recovery link to your email address. Please
              follow the instructions to reset your password.
            </p>
            <div className="pt-2">
              <button
                onClick={() => setSubmitted(false)}
                className="text-sm font-bold text-emerald-800 hover:underline"
              >
                Didn't receive it? Try again
              </button>
            </div>
          </div>
        )}
      </div>
    </Layout>
  );
}
