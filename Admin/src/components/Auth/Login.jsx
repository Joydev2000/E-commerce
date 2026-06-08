import { useState, useEffect } from "react";
import { Mail, Lock, Eye, EyeOff, ArrowRight } from "lucide-react";
import Layout from "./layout/Layout";
import { axiosInstance } from "../../Api/axiosInstance"
import { useNavigate } from "react-router";


export default function Login() {
  const [showPassword, setShowPassword] = useState(false);
  const [form, setForm] = useState({
    username: "",
    password: ""
  });
  const [loading, setLoading] = useState(false);
  const [message, setMessage] = useState("");
  // isSuccess tracks whether the message is a SUCCESS or ERROR
  // true  → green message (login worked!)
  // false → red message (something went wrong)
  const [isSuccess, setIsSuccess] = useState(false);
  const navigate = useNavigate();

  /**
   * useEffect - Runs once when the Login page first loads
   *
   * WHAT IT DOES:
   * We check localStorage for a saved token.
   * If the token exists → user is already logged in → send them straight to /admin.
   * This is the "auto-login" feature — no need to type username/password again!
   *
   * WHY useEffect?
   * useEffect runs code AFTER the component appears on screen.
   * It's perfect for "side effects" like checking storage or making API calls.
   * The empty array [] at the end means: "only run this once, when page loads".
   */
  useEffect(() => {
    const token = localStorage.getItem("token");
    // 💡 LEARN: Checking "token !== 'undefined'" is crucial here.
    // If the login previously failed and saved an undefined token, it would get stored as
    // the string "undefined". Standard truthy check (if (token)) would treat "undefined" as true!
    if (token && token !== "undefined") {
      // Token found! User is already logged in. Skip the login form.
      navigate("/admin", { replace: true });
    }
  }, []); // [] means run only once on mount (page load)

  const handleChange=(e)=>{
    setForm({
      ...form,
      [e.target.name]:e.target.value
    });
  }

  /**
   * handleSubmit - Called when the user clicks "Sign In"
   *
   * STEP BY STEP:
   * 1. e.preventDefault() → Stops the browser from reloading the page (default form behavior)
   * 2. setLoading(true) → Shows the spinner button while waiting for server response
   * 3. axiosInstance.post("/auth/signin", form) → Sends username + password to the backend
   * 4. On SUCCESS:
   *    - Save the token in localStorage (so the user stays logged in even after refresh)
   *    - Save the userId in localStorage
   *    - After 2 seconds, navigate to /admin dashboard
   * 5. On ERROR:
   *    - Show the error message from the server
   *    - Clear the message after 2 seconds
   * 6. setLoading(false) → Always hide the spinner when done (success or error)
   */
  const handleSubmit = async (e) => {
    e.preventDefault(); // 🛑 Stop the page from refreshing on form submit
    try {
      setLoading(true);
      const response = await axiosInstance.post("/auth/signin", form);

      // 🔍 LOG: Print the full response so you can see exactly what your backend sends
      // Open DevTools (F12) → Console tab to see this
      console.log("✅ Full backend response:", response.data);

      // Show success message from backend
      setIsSuccess(true);  // ✅ Mark as SUCCESS → will show green
      setMessage(response.data.message);

      // 💡 BUG FIX: The backend responds with an ApiResponse class structure:
      // { success: true, message: "...", data: { token: "...", user: { ... } } }
      // So the token is located at `response.data.data.token` rather than `response.data.token`.
      const token = response.data.data?.token || response.data.token;
      
      // Save the token — this is what keeps you "logged in"
      // localStorage.setItem(key, value) saves data in the browser permanently
      localStorage.setItem("token", token);

      // 💡 BUG FIX: Retrieve user properties from response.data.data.user
      // We use optional chaining `?.` so if the object is empty/null, it won't crash our code.
      const userObj = response.data.data?.user || response.data.user;
      
      const userId =
        userObj?.id ||   // Most common: { user: { id: "..." } }
        userObj?._id ||  // MongoDB style: { user: { _id: "..." } }
        response.data._id ||        // Sometimes directly: { _id: "..." }
        response.data.id;           // Or directly: { id: "..." }

      if (userId) {
        localStorage.setItem("userId", userId);
      }

      // ✅ Navigate to admin after 1.5 seconds only if we got a valid token
      // This prevents redirecting to admin if the token is missing or undefined!
      if (token && token !== "undefined") {
        setTimeout(() => {
          navigate("/admin", { replace: true });
        }, 3000);
        // 💡 Note: We do NOT set loading to false here.
        // This ensures the button stays disabled and displays "Logging in..."
        // while the browser prepares to redirect the user!
      } else {
        // If somehow the token is missing, show an error message instead
        setIsSuccess(false);
        setMessage("Session token was not received. Please try again.");
        setLoading(false); // Set to false to allow user to retry
      }

    } catch (error) {
      // 🔍 LOG: Print error details to console for debugging
      console.log("❌ Login error:", error);

      // Safely get the error message from backend
      // error.response?.data?.message uses optional chaining to avoid crashing
      // if error.response or error.response.data doesn't exist
      const errorMsg =
        error.response?.data?.message || // Backend error message
        error.message ||                  // Network error message
        "Login failed. Please try again."; // Fallback message

      setIsSuccess(false); // ❌ Mark as ERROR → will show red
      setMessage(errorMsg);

    } finally {
      // This always runs whether login succeeded or failed
      setLoading(false);
      
    }
  };


  return (
    <Layout>
      <div className="space-y-6">
        <div className="text-center lg:text-left">
          <h2 className="text-[32px] font-bold tracking-tightest text-brand-dark">
            Welcome Back
          </h2>
          <p className="mt-3 text-brand-muted font-semibold">
            Manage your platform with our suite of premium tools.
          </p>
        </div>
        
        {/* message */}
        {/* Message Box - shows green for success, red for error */}
        {message && (
          <div className={`mb-4 text-center text-sm font-medium px-4 py-2 rounded-lg ${
            isSuccess
              ? "text-green-700 bg-green-50 border border-green-200" // ✅ Green for success
              : "text-red-600 bg-red-50 border border-red-200"        // ❌ Red for error
          }`}>
            {message}
          </div>
        )}
        {/* Form */}
        {/* 
          FORM ELEMENT:
          onSubmit={handleSubmit} → When user presses Enter or clicks Submit,
          call the handleSubmit function. We removed onClick from the button
          below to avoid calling handleSubmit TWICE (a common bug!).
        */}
        <form onSubmit={handleSubmit} className="space-y-6 pt-4">
          <div className="space-y-5">
            {/* Identifier (Email/Username) */}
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
                   onChange={handleChange}
                   name="username"
                   value={form.username}
                  placeholder="name@example.com"
                  className="block w-full pl-12 pr-4 py-3.5 bg-[#F8F9FA] border border-slate-200 rounded-xl focus:ring-2 focus:ring-brand-primary/20 focus:border-brand-primary transition-all outline-none font-semibold text-brand-dark"
                  required
                />
              </div>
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
                  onChange={handleChange}
                  name="password"
                  value={form.password}
                  placeholder="••••••••"
                  className="block w-full pl-12 pr-12 py-3.5 bg-[#F8F9FA] border border-slate-200 rounded-xl focus:ring-2 focus:ring-brand-primary/20 focus:border-brand-primary transition-all outline-none font-semibold text-brand-dark"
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

          {/* Submit Button — type="submit" + form onSubmit handles the click.
              We do NOT add onClick here to avoid calling handleSubmit twice. */}
          <button
            type="submit"
            disabled={loading}
            className="group relative w-full flex justify-center items-center py-3.5 px-6 border border-transparent text-sm font-black rounded-xl text-white bg-brand-primary hover:opacity-90 focus:outline-none focus:ring-2 focus:ring-offset-2 focus:ring-brand-primary transition-all duration-300 disabled:opacity-70 shadow-lg shadow-brand-primary/20"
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
    </Layout>
  );
}
