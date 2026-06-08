import {
  TrendingUp,
  Users,
  ShoppingBag,
  DollarSign,
  ArrowUpRight,
  ArrowDownRight,
  MoreVertical,
} from "lucide-react";

const StatCard = ({ title, value, change, trend, icon: Icon, color }) => (
  <div className="bg-white p-7 rounded-[2.5rem] border border-slate-50 shadow-sm hover:shadow-xl hover:shadow-brand-primary/5 transition-all duration-500 group">
    <div className="flex justify-between items-center mb-6">
      <p className="text-sm font-bold text-brand-muted uppercase tracking-widest opacity-80">
        {title}
      </p>
      <button className="text-slate-300 hover:text-brand-dark transition-colors">
        <MoreVertical className="w-5 h-5" />
      </button>
    </div>
    
    <div className="flex items-center justify-between">
      <div className="space-y-1">
        <h3 className="text-[28px] font-bold text-brand-dark leading-none tracking-tightest">
          {value}
        </h3>
        <div className="flex items-center gap-1.5 mt-2">
          <div
            className={`flex items-center gap-1 text-[11px] font-bold ${trend === "up" ? "text-emerald-500" : "text-rose-500"}`}
          >
            {trend === "up" ? (
              <ArrowUpRight className="w-3 h-3" />
            ) : (
              <ArrowDownRight className="w-3 h-3" />
            )}
            {change}
          </div>
          <span className="text-[11px] font-semibold text-slate-400 uppercase tracking-wide">
            Since last month
          </span>
        </div>
      </div>
      
      <div
        className={`p-4 rounded-2xl ${color} bg-opacity-10 text-opacity-100 group-hover:scale-110 transition-transform`}
      >
        <Icon className={`w-6 h-6 ${color.replace("bg-", "text-")}`} />
      </div>
    </div>
  </div>
);

export default function DashboardOverview() {
  const stats = [
    {
      title: "Revenue",
      value: "$128,430",
      change: "+12.5%",
      trend: "up",
      icon: DollarSign,
      color: "bg-brand-primary",
    },
    {
      title: "Total Orders",
      value: "1,240",
      change: "+18.2%",
      trend: "up",
      icon: ShoppingBag,
      color: "bg-brand-secondary",
    },
    {
      title: "Active Users",
      value: "8,542",
      change: "+5.4%",
      trend: "up",
      icon: Users,
      color: "bg-indigo-500",
    },
    {
      title: "Conversion",
      value: "3.24%",
      change: "-2.1%",
      trend: "down",
      icon: TrendingUp,
      color: "bg-emerald-500",
    },
  ];

  return (
    <div className="space-y-10 animate-in fade-in slide-in-from-bottom-6 duration-1000">
      {/* Top Header */}
      <div className="flex flex-col md:flex-row md:items-end justify-between gap-6">
        <div>
          <h2 className="text-2xl font-bold text-brand-dark tracking-dealport">
            Dashboard
          </h2>
          <p className="text-xs font-bold text-brand-muted mt-1 uppercase tracking-widest">
            Welcome back to Dealport
          </p>
        </div>
        <div className="flex items-center gap-3">
          <div className="bg-white px-4 py-2.5 rounded-xl border border-slate-100 text-sm font-bold text-brand-dark cursor-pointer hover:bg-slate-50 transition-colors">
            Last 30 Days
          </div>
          <button className="bg-brand-primary text-white px-6 py-2.5 rounded-xl text-sm font-bold tracking-widest uppercase hover:bg-brand-primary/90 shadow-lg shadow-brand-primary/20 transition-all active:scale-95">
            Download Report
          </button>
        </div>
      </div>

      {/* Stats Grid */}
      <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-6">
        {stats.map((stat, i) => (
          <StatCard key={i} {...stat} />
        ))}
      </div>

      <div className="grid grid-cols-1 lg:grid-cols-3 gap-8">
        {/* Sales Chart Placeholder */}
        <div className="lg:col-span-2 bg-white p-8 rounded-[2.5rem] border border-slate-50 shadow-sm shadow-brand-primary/5">
          <div className="flex justify-between items-center mb-10">
            <h4 className="text-xl font-bold text-brand-dark">
              Revenue Performance
            </h4>
            <div className="flex gap-4">
              <div className="flex items-center gap-2">
                <div className="w-3 h-3 bg-brand-primary rounded-full"></div>
                <span className="text-xs font-bold text-slate-400 uppercase">
                  Current
                </span>
              </div>
              <div className="flex items-center gap-2">
                <div className="w-3 h-3 bg-brand-secondary rounded-full"></div>
                <span className="text-xs font-bold text-slate-400 uppercase">
                  Previous
                </span>
              </div>
            </div>
          </div>

          {/* Mock Chart Visualization */}
          <div className="relative h-64 flex items-end gap-4 pb-6 border-b border-slate-50">
            {[40, 65, 45, 90, 55, 75, 80, 60, 95, 70, 85, 100].map((h, i) => (
              <div
                key={i}
                className="flex-1 flex flex-col items-center gap-3 group"
              >
                <div
                  className="w-full bg-[#E9EAF0] hover:bg-brand-primary shadow-brand-primary/0 hover:shadow-lg hover:shadow-brand-primary/20 rounded-xl transition-all duration-700"
                  style={{ height: `${h}%` }}
                ></div>
              </div>
            ))}
            <div className="absolute inset-x-0 bottom-6 flex justify-between text-[10px] font-bold text-slate-400 uppercase tracking-widest pt-4">
              <span>Jan</span>
              <span>Feb</span>
              <span>Mar</span>
              <span>Apr</span>
              <span>May</span>
              <span>Jun</span>
              <span>Jul</span>
              <span>Aug</span>
              <span>Sep</span>
              <span>Oct</span>
              <span>Nov</span>
              <span>Dec</span>
            </div>
          </div>
        </div>

        {/* Recent Orders Side Panel */}
        <div className="bg-white p-8 rounded-[2.5rem] border border-slate-50 shadow-sm shadow-brand-primary/5">
          <div className="flex justify-between items-center mb-8">
            <h4 className="text-xl font-bold text-brand-dark">
              Recent Activity
            </h4>
            <button className="text-xs font-bold text-brand-primary hover:underline">
              View All
            </button>
          </div>

          <div className="space-y-6">
            {[
              {
                user: "Sarah Jenkins",
                action: "Purchased Silk Evening Gown",
                time: "2 min ago",
                price: "$240",
              },
              {
                user: "Michael Chen",
                action: "Signed up as new customer",
                time: "15 min ago",
                price: null,
              },
              {
                user: "Avery Rose",
                action: "Purchased Velvet Blazer",
                time: "1 hour ago",
                price: "$450",
              },
              {
                user: "Liam Smith",
                action: "Ordered 3 items",
                time: "3 hours ago",
                price: "$1,120",
              },
            ].map((item, i) => (
              <div key={i} className="flex gap-4 items-start group">
                <div className="w-10 h-10 rounded-full bg-brand-bg flex items-center justify-center font-bold text-brand-dark group-hover:bg-brand-primary/10 group-hover:text-brand-primary transition-all border border-slate-100">
                  {item.user.charAt(0)}
                </div>
                <div className="flex-1 min-w-0">
                  <p className="text-sm font-bold text-brand-dark truncate">
                    {item.user}
                  </p>
                  <p className="text-xs text-brand-muted font-medium truncate">
                    {item.action}
                  </p>
                  <p className="text-[10px] text-slate-300 font-bold mt-1 uppercase tracking-tighter">
                    {item.time}
                  </p>
                </div>
                {item.price && (
                  <span className="text-sm font-bold text-brand-dark">
                    {item.price}
                  </span>
                )}
              </div>
            ))}
          </div>
        </div>
      </div>
    </div>
  );
}
