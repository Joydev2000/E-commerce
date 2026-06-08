import { Navigate, Outlet } from "react-router-dom";

/**
 * AuthRoute - A "Redirect" component for Login / Signup pages
 *
 * WHAT DOES IT DO?
 * ----------------
 * This component is the OPPOSITE of ProtectedRoute.
 * It guards the PUBLIC pages (login, signup, forgot-password).
 *
 * - If user is ALREADY logged in → redirect them to /admin (no need to login again!)
 * - If user is NOT logged in     → show them the login/signup page normally
 *
 * WHY IS THIS NEEDED?
 * -------------------
 * Imagine you already logged in yesterday. Today you open the app and
 * your token is still saved in localStorage. Without this component,
 * the app would show you the login page again — which is annoying!
 *
 * This component checks the token and says:
 * "Hey, you're already logged in! Let me send you straight to the admin dashboard."
 */

function AuthRoute() {
  // Check if a token exists in localStorage
  const token = localStorage.getItem("token");

  // 💡 BUG FIX: Verify the token is both present and is not the literal string "undefined".
  // If we save an undefined value in localStorage, it becomes the string "undefined", which
  // Javascript treats as truthy (because any non-empty string is truthy in JavaScript).
  const isAuthenticated = token && token !== "undefined";

  // If user is already logged in (isAuthenticated is true) → redirect them to /admin (no need to login again!)
  // If NOT logged in → render the child route (Login, Signup, etc.) via <Outlet />
  return isAuthenticated ? <Navigate to="/admin" replace /> : <Outlet />;
}

export default AuthRoute;
