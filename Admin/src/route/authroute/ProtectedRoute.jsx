import { Navigate, Outlet } from "react-router-dom";

/**
 * ProtectedRoute - A "Guard" component for the Admin Dashboard
 *
 * WHAT DOES IT DO?
 * ----------------
 * This component checks: "Is the user logged in?"
 * - If YES  → it renders the page they wanted to visit (via <Outlet />)
 * - If NO   → it immediately sends them to the /login page
 *
 * HOW DOES IT KNOW IF SOMEONE IS LOGGED IN?
 * ------------------------------------------
 * When a user logs in successfully, we save a "token" in localStorage.
 * (A token is like a digital key that proves who you are.)
 * 
 * So we simply check: does localStorage have a token saved?
 * - token exists → user is logged in ✅
 * - token missing → user is NOT logged in ❌ → redirect to /login
 *
 * WHY DO WE NEED THIS?
 * ---------------------
 * Without this guard, anyone could type "/admin" in the browser URL
 * and see the admin dashboard — even without logging in!
 * This component blocks that from happening.
 *
 * WHERE IS IT USED?
 * ------------------
 * It wraps all /admin routes in Approute.jsx like this:
 *   <Route element={<ProtectedRoute />}>
 *     <Route path="/admin" element={<AdminLayout />} />
 *   </Route>
 */

function ProtectedRoute() {
  // Read the token from localStorage
  // localStorage is a built-in browser storage that persists even after page refresh
  const token = localStorage.getItem("token");

  // 💡 BUG FIX: Verify the token is both present and is not the literal string "undefined".
  // If we save an undefined value in localStorage, it becomes the string "undefined", which
  // Javascript treats as truthy (because any non-empty string is truthy in JavaScript).
  const isAuthenticated = token && token !== "undefined";

  // If the token is valid (isAuthenticated is true) → render the child page (<Outlet />)
  // If the token is null/undefined/"undefined" → redirect to /login
  //
  // The `replace` prop means the /admin URL is REPLACED in history,
  // so pressing "Back" won't bring them back to the admin page they were blocked from.
  return isAuthenticated ? <Outlet /> : <Navigate to="/login" replace />;
}

export default ProtectedRoute;
