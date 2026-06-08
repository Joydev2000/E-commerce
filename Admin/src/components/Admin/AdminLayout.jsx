import { useState } from "react";
import { Outlet, Link, useLocation, useNavigate } from "react-router-dom";
import { axiosInstance } from "../../Api/axiosInstance"; // 👈 Import to call logout API

import {
  LayoutDashboard,
  ShoppingBag,
  Users,
  Package,
  Settings,
  LogOut,
  Menu,
  X,
  Bell,
  Search,
  User,
  Sun,
  Moon,
} from "lucide-react";

const SidebarItem = ({ icon: Icon, label, href, active, collapsed }) => (
  <Link
    to={href}
    className={`sidebar-menu-item flex items-center gap-4 px-4 py-3.5 rounded-2xl transition-all duration-300 group ${
      active
        ? "bg-brand-primary text-white shadow-xl shadow-brand-primary/20"
        : "text-[#202224] font-semibold hover:bg-brand-bg hover:text-brand-primary"
    }`}
  >
    <Icon
      className={`w-5 h-5 ${active ? "text-white" : "text-slate-400 group-hover:text-brand-primary"} transition-colors`}
    />
    {!collapsed && <span className="font-semibold text-sm tracking-tight">{label}</span>}
  </Link>
);

export default function AdminLayout() {
  const [collapsed, setCollapsed] = useState(false);
  const [mobileMenuOpen, setMobileMenuOpen] = useState(false);
  const location = useLocation();
  const navigate = useNavigate(); // 🔗 Hook to programmatically navigate to a different page

  /**
   * handleLogout - Called when the Logout button is clicked
   *
   * STEP BY STEP:
   * 1. Call the backend /auth/logout API
   *    → This tells the SERVER to clear the HTTP-only cookies (accessToken, refreshToken)
   *    → HTTP-only cookies CANNOT be deleted by JavaScript directly (that's why we need the API!)
   *    → The server clears them by sending a "Set-Cookie" header with an empty/expired value
   *
   * 2. Remove token from localStorage
   *    → This clears the token the frontend was saving
   *
   * 3. Navigate to /login
   *    → User must log in again
   *
   * NOTE: We use try/catch so even if the API call fails (e.g. network error),
   * the user still gets logged out on the frontend side (localStorage cleared + redirect).
   * This is called "graceful degradation" — fail safely.
   */
  const handleLogout = async () => {
    try {
      // 📡 Call the backend logout API
      // axiosInstance automatically sends the cookie (because withCredentials: true)
      // The server receives the request, verifies the token (via verifyJWT middleware),
      // then clears the accessToken and refreshToken cookies
      await axiosInstance.post("/auth/logout");
      console.log("✅ Logged out from server successfully");
    } catch (error) {
      // Even if server logout fails, we still log out from frontend
      console.log("⚠️ Server logout failed, but clearing local session anyway:", error.message);
    } finally {
      // This ALWAYS runs whether the API call succeeded or failed
      localStorage.removeItem("token");   // 🔒 Remove saved token
      localStorage.removeItem("userId");  // 🔒 Remove saved userId
      navigate("/login", { replace: true }); // → Go to login page
    }
  };


  const menuItems = [
    { icon: LayoutDashboard, label: "Overview", href: "/admin" },
    { icon: Package, label: "Products", href: "/admin/products" },
    { icon: ShoppingBag, label: "Orders", href: "/admin/orders" },
    { icon: Users, label: "Customers", href: "/admin/customers" },
    { icon: Settings, label: "Settings", href: "/admin/settings" },
  ];

  return (
    <div className="flex h-screen bg-brand-bg overflow-hidden font-sans antialiased text-brand-dark">
      {/* Sidebar - Desktop */}
      <aside
        className={`hidden lg:flex flex-col border-r border-slate-100 bg-white transition-all duration-500 ease-in-out ${
          collapsed ? "w-20" : "w-60"
        }`}
      >
        <div className="p-6 flex items-center justify-between">
          <div className="flex items-center gap-2">
            <span className="text-[22px] font-extrabold tracking-tighter text-brand-dark uppercase italic">
              DEAL<span className="text-brand-primary">PORT</span>
            </span>
            <div className="p-1 px-1.5 bg-brand-primary rounded flex items-center justify-center">
              <ShoppingBag className="w-3.5 h-3.5 text-white fill-white" />
            </div>
          </div>
        </div>

        <nav className="flex-1 px-4 py-8 space-y-2 overflow-y-auto scrollbar-hide">
          {menuItems.map((item) => (
            <SidebarItem
              key={item.href}
              {...item}
              active={location.pathname === item.href}
              collapsed={collapsed}
            />
          ))}
        </nav>

        <div className="p-4 border-t border-slate-50">
          {/* 
            LOGOUT BUTTON:
            onClick={handleLogout} → When clicked, runs our logout function above
            which removes the token and redirects to login page
          */}
          <button
            onClick={handleLogout}
            className="flex items-center gap-4 w-full px-4 py-3.5 text-brand-muted hover:bg-rose-50 hover:text-rose-600 rounded-2xl transition-all duration-300 group"
          >
            <LogOut className="w-5 h-5 group-hover:rotate-12 transition-transform duration-500" />
            {!collapsed && (
              <span className="font-bold tracking-wide">Logout</span>
            )}
          </button>
        </div>
      </aside>

      {/* Main Content Area */}
      <main className="flex-1 flex flex-col min-w-0 overflow-hidden">
        {/* Top Header */}
        <header className="h-20 bg-white border-b border-slate-100 flex items-center justify-between px-6 lg:px-10 z-20">
          {/* Mobile Menu Toggle & Search */}
          <div className="flex items-center gap-4 flex-1">
            <button
              onClick={() => setMobileMenuOpen(true)}
              className="lg:hidden p-2 text-brand-muted hover:bg-brand-bg rounded-xl transition-colors"
            >
              <Menu className="w-6 h-6" />
            </button>

            <button
              onClick={() => setCollapsed(!collapsed)}
              className="hidden lg:flex p-2 text-slate-300 hover:text-brand-primary transition-colors"
            >
              <Menu className="w-5 h-5" />
            </button>

            <div className="hidden sm:flex items-center relative max-w-xl w-full ml-8">
              <input
                type="text"
                placeholder="Search data, users, or reports"
                className="w-full bg-[#F1F2F7] border-none rounded-full py-2.5 pl-6 pr-12 text-sm font-medium focus:ring-2 focus:ring-brand-primary/20 transition-all text-brand-dark placeholder:text-slate-400"
              />
              <Search className="absolute right-6 w-4 h-4 text-slate-400" />
            </div>
          </div>

          {/* Right Actions */}
          <div className="flex items-center gap-3 lg:gap-5">
            <button className="relative p-2 text-slate-400 hover:bg-slate-50 rounded-full transition-all group">
              <Bell className="w-5 h-5" />
              <span className="absolute top-2 right-2 w-2 h-2 bg-rose-500 rounded-full border-2 border-white"></span>
            </button>

            <div className="flex items-center bg-[#F1F2F7] rounded-full p-1 h-10 w-20">
              <div className="flex-1 flex justify-center">
                <Sun className="w-4 h-4 text-slate-400" />
              </div>
              <div className="flex-1 flex justify-center bg-white rounded-full h-full items-center shadow-sm">
                <Moon className="w-4 h-4 text-brand-dark" />
              </div>
            </div>

            <div className="flex items-center gap-3 pl-2">
              <div className="hidden lg:block text-right">
                <p className="text-sm font-bold text-brand-dark">Joydev Halder</p>
                <p className="text-[10px] font-bold text-brand-muted uppercase tracking-widest">
                  Administrator
                </p>
              </div>
              <div className="w-10 h-10 rounded-xl bg-brand-bg flex items-center justify-center border border-slate-100 overflow-hidden hover:scale-105 transition-transform cursor-pointer">
                <User className="w-6 h-6 text-brand-muted" />
              </div>
            </div>
          </div>
        </header>

        {/* Page Content Viewport */}
        <section className="flex-1 overflow-y-auto p-6 lg:p-10 bg-brand-bg">
          <Outlet />
        </section>
      </main>

      {/* Mobile Drawer Overlay */}
      {mobileMenuOpen && (
        <div className="fixed inset-0 z-50 lg:hidden">
          <div
            className="absolute inset-0 bg-fashion-deep/40 backdrop-blur-sm animate-in fade-in duration-300"
            onClick={() => setMobileMenuOpen(false)}
          ></div>
          <aside className="absolute inset-y-0 left-0 w-72 bg-white shadow-2xl flex flex-col animate-in slide-in-from-left duration-500">
            <div className="p-8 flex items-center justify-between">
              <span className="text-2xl font-extrabold tracking-tight text-brand-dark">
                JOYDEV <span className="text-brand-primary">DASH</span>
              </span>
              <button onClick={() => setMobileMenuOpen(false)}>
                <X className="w-6 h-6 text-slate-400" />
              </button>
            </div>
            <nav className="flex-1 px-4 space-y-2">
              {menuItems.map((item) => (
                <SidebarItem
                  key={item.href}
                  {...item}
                  active={location.pathname === item.href}
                  collapsed={false}
                />
              ))}
            </nav>
          </aside>
        </div>
      )}
    </div>
  );
}
