import { BrowserRouter, Routes, Route, Navigate } from "react-router-dom";
import Login from "../components/Auth/Login";
import Signup from "../components/Auth/Signup";
import ForgotPassword from "../components/Auth/ForgotPassword";
import ResetPassword from "../components/Auth/ResetPassword";
import AuthRoute from "./authroute/AuthRoute";
import ProtectedRoute from "./authroute/ProtectedRoute"; // 👈 NEW: Import our guard

// Admin Components
import AdminLayout from "../components/Admin/AdminLayout";
import DashboardOverview from "../components/Admin/DashboardOverview";
import ProductManagement from "../components/Admin/ProductManagement";
import OrderManagement from "../components/Admin/OrderManagement";

// Placeholder for missing components
const CustomersPlaceholder = () => (
  <div className="p-10 text-center  text-2xl">
    Customer Management Coming Soon
  </div>
);
const SettingsPlaceholder = () => (
  <div className="p-10 text-center  text-2xl">Store Settings Coming Soon</div>
);

/**
 * Router - The main routing configuration of the app
 *
 * HOW ROUTING WORKS (Simple Explanation):
 * ----------------------------------------
 * Think of routes like doors in a building.
 * Each URL (/login, /admin, etc.) is a door.
 * Some doors are PUBLIC (anyone can open them) → Login, Signup
 * Some doors are PRIVATE (only logged-in users can open them) → Admin pages
 *
 * We use two "guard" components:
 *
 * 1. AuthRoute    → Wraps PUBLIC pages (login/signup)
 *                   If you're already logged in, it pushes you to /admin
 *                   If you're NOT logged in, it shows the login page
 *
 * 2. ProtectedRoute → Wraps PRIVATE pages (admin dashboard)
 *                     If you ARE logged in, it shows the admin page
 *                     If you're NOT logged in, it pushes you to /login
 *
 * This means:
 * - ✅ Logged-in user visits /login  → Auto-redirected to /admin
 * - ✅ Logged-in user visits /admin  → Sees admin dashboard normally
 * - ✅ Visitor visits /admin         → Sent to /login
 * - ✅ Visitor visits /login         → Sees login form normally
 */
export const Router = () => {
  return (
    <BrowserRouter>
      <Routes>
        {/* ============================================
            PUBLIC ROUTES — Wrapped with AuthRoute
            If user already has a token, they get
            redirected to /admin automatically.
            ============================================ */}
        <Route element={<AuthRoute />}>
          <Route path="/login" element={<Login />} />
          <Route path="/signup" element={<Signup />} />
          <Route path="/forgot-password" element={<ForgotPassword />} />
          <Route path="/reset-password" element={<ResetPassword />} />
        </Route>

        {/* ============================================
            PROTECTED ADMIN ROUTES — Wrapped with ProtectedRoute
            If user has NO token, they get redirected
            to /login automatically.
            ============================================ */}
        <Route element={<ProtectedRoute />}>
          <Route path="/admin" element={<AdminLayout />}>
            <Route index element={<DashboardOverview />} />
            <Route path="products" element={<ProductManagement />} />
            <Route path="orders" element={<OrderManagement />} />
            <Route path="customers" element={<CustomersPlaceholder />} />
            <Route path="settings" element={<SettingsPlaceholder />} />
          </Route>
        </Route>

        {/* ============================================
            DEFAULT: Redirect root URL "/" to /login
            If nothing matches, also go to /login
            ============================================ */}
        <Route path="/" element={<Navigate to="/login" replace />} />
        <Route path="*" element={<Navigate to="/login" replace />} />
      </Routes>
    </BrowserRouter>
  );
};
