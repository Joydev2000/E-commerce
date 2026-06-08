import fashinimge from "../../../assets/signup-fashion.png";
import { ShoppingBag } from "lucide-react";

function Layout({ children }) {
  return (
    <div className="flex flex-col lg:flex-row min-h-screen bg-brand-bg font-sans antialiased text-brand-dark">
      {/* Left/Visual Panel: Brand Showcase */}
      <div className="hidden lg:flex lg:w-1/2 relative overflow-hidden bg-[#2D3139]">
        <div className="absolute inset-0 z-0">
          <img
            src={fashinimge}
            className="w-full h-full object-cover opacity-40 scale-105 hover:scale-100 transition-transform duration-1000"
            alt="Dashboard visual"
          />
          {/* Elegant Overlay */}
          <div className="absolute inset-0 bg-gradient-to-t from-[#202224] via-transparent to-transparent"></div>
        </div>

        <div className="relative z-10 flex flex-col justify-between p-16 w-full">
          {/* Logo Section */}
          <div className="flex items-center gap-3">
            <div className="flex items-center gap-2">
              <span className="text-3xl font-bold tracking-dealport text-white uppercase italic">
                DEAL<span className="text-brand-primary">PORT</span>
              </span>
              <div className="p-1 px-1.5 bg-brand-primary rounded flex items-center justify-center">
                <ShoppingBag className="w-4 h-4 text-white fill-white" />
              </div>
            </div>
          </div>

          {/* Inspirational Text */}
          <div className="max-w-xl">
            <h3 className="text-6xl font-extrabold text-white leading-tight mb-8 tracking-tightest">
              Empower Your <br />
              <span className="text-brand-primary">Digital Empire</span>
            </h3>
            <p className="text-xl text-slate-300 font-medium leading-relaxed max-w-md">
              Experience the pinnacle of management with our curated suite of
              premium tools and real-time analytics.
            </p>
          </div>

          {/* Footer Info */}
          <div className="flex gap-8 text-xs text-slate-500 font-bold tracking-widest uppercase">
            <span>© 2026 DEALPORT DASH</span>
            <span>PRIVACY</span>
            <span>TERMS</span>
          </div>
        </div>
      </div>

      {/* Right/Content Panel: Auth Form */}
      <div className="flex-1 flex flex-col justify-center items-center p-6 sm:p-12 lg:p-20 bg-white">
        <div className="w-full max-w-sm">
          {/* Mobile Logo */}
          <div className="flex lg:hidden items-center gap-3 mb-12 justify-center">
            <span className="text-2xl font-bold tracking-dealport text-brand-dark uppercase italic">
              DEAL<span className="text-brand-primary">PORT</span>
            </span>
            <div className="p-1 bg-brand-primary rounded">
              <ShoppingBag className="w-4 h-4 text-white fill-white" />
            </div>
          </div>

          <div className="space-y-8 animate-in fade-in slide-in-from-bottom-4 duration-700">
            {children}
          </div>
        </div>
      </div>
    </div>
  );
}

export default Layout;
