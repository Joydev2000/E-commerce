import { useState } from "react";
import {
  Search,
  Filter,
  ExternalLink,
  Clock,
  CheckCircle2,
  Package,
  Truck,
  MoreHorizontal,
} from "lucide-react";

const StatusBadge = ({ status }) => {
  const styles = {
    Delivered: "bg-[#EAF5F0] text-brand-primary border-brand-primary/20",
    Processing: "bg-[#E9F0FF] text-brand-secondary border-brand-secondary/20",
    Shipped: "bg-blue-50 text-blue-600 border-blue-100",
    Cancelled: "bg-rose-50 text-rose-600 border-rose-100",
  };

  const icons = {
    Delivered: <CheckCircle2 className="w-3 h-3" />,
    Processing: <Clock className="w-3 h-3" />,
    Shipped: <Truck className="w-3 h-3" />,
    Cancelled: <XCircle className="w-3 h-3" />,
  };

  return (
    <span
      className={`inline-flex items-center gap-1.5 px-3 py-1 rounded-full text-[10px] font-bold uppercase tracking-widest border ${styles[status]}`}
    >
      {icons[status] || <Package className="w-3 h-3" />}
      {status}
    </span>
  );
};

const XCircle = ({ className }) => (
  <svg
    className={className}
    fill="none"
    viewBox="0 0 24 24"
    stroke="currentColor"
    strokeWidth="2.5"
  >
    <circle cx="12" cy="12" r="10" />
    <path d="M15 9l-6 6M9 9l6 6" />
  </svg>
);

export default function OrderManagement() {
  const [orders] = useState([
    {
      id: "#JL-1084",
      date: "Oct 12, 2026",
      customer: "Sarah Jenkins",
      items: 2,
      total: "$1,240.00",
      status: "Delivered",
      method: "Express Shipping",
    },
    {
      id: "#JL-1085",
      date: "Oct 13, 2026",
      customer: "Michael Chen",
      items: 1,
      total: "$450.00",
      status: "Processing",
      method: "Standard Shipping",
    },
    {
      id: "#JL-1086",
      date: "Oct 13, 2026",
      customer: "Avery Rose",
      items: 4,
      total: "$2,890.00",
      status: "Shipped",
      method: "Priority Courier",
    },
    {
      id: "#JL-1087",
      date: "Oct 14, 2026",
      customer: "Liam Smith",
      items: 1,
      total: "$120.00",
      status: "Cancelled",
      method: "Store Pickup",
    },
  ]);

  return (
    <div className="space-y-8 animate-in fade-in slide-in-from-bottom-6 duration-1000">
      {/* Header Area */}
      <div className="flex flex-col md:flex-row md:items-center justify-between gap-6">
        <div>
          <h2 className="text-[28px] font-bold text-brand-dark tracking-dealport">
            Order Management
          </h2>
          <p className="text-sm font-bold text-brand-muted mt-1 uppercase tracking-widest">
            Track customer transactions
          </p>
        </div>
        <div className="flex gap-3">
          <button className="bg-white text-brand-dark border border-slate-100 px-6 py-3.5 rounded-2xl text-sm font-bold tracking-widest uppercase hover:bg-brand-bg transition-all">
            Export CSV
          </button>
        </div>
      </div>

      {/* Main Container */}
      <div className="bg-white rounded-[2.5rem] border border-slate-50 shadow-sm shadow-brand-primary/5 overflow-hidden">
        {/* Controls */}
        <div className="p-6 border-b border-slate-50 flex flex-col md:flex-row gap-4 justify-between">
          <div className="relative flex-1 max-w-lg">
            <Search className="absolute left-4 top-1/2 -translate-y-1/2 w-4 h-4 text-slate-400" />
            <input
              type="text"
              placeholder="Search by Order ID, Client, or tracking number..."
              className="w-full bg-brand-bg border-none rounded-xl py-3.5 pl-11 pr-4 text-sm font-medium focus:ring-2 focus:ring-brand-primary/20 transition-all text-brand-dark"
            />
          </div>
          <div className="flex gap-2">
            {["All", "Processing", "Shipped", "Delivered"].map((tab) => (
              <button
                key={tab}
                className={`px-5 py-3 rounded-xl text-sm font-bold transition-all ${
                  tab === "All"
                    ? "bg-brand-primary text-white shadow-lg shadow-brand-primary/10"
                    : "bg-transparent text-brand-muted hover:bg-brand-bg"
                }`}
              >
                {tab}
              </button>
            ))}
          </div>
        </div>

        {/* Orders Table */}
        <div className="overflow-x-auto px-6 pb-6 pt-2">
          <table className="w-full text-left border-collapse">
            <thead>
              <tr className="border-b border-slate-50 uppercase text-[11px] font-bold tracking-wider text-brand-muted">
                <th className="py-4 px-4">Order ID</th>
                <th className="py-4 px-4">Customer</th>
                <th className="py-4 px-4">Date & Time</th>
                <th className="py-4 px-4">Amount</th>
                <th className="py-4 px-4">Status</th>
                <th className="py-4 px-4 text-right">Action</th>
              </tr>
            </thead>
            <tbody>
              {orders.map((order) => (
                <tr
                  key={order.id}
                  className="group hover:bg-brand-bg/50 transition-colors border-b border-slate-50 last:border-none font-bold text-sm"
                >
                  <td className="py-5 px-4 text-brand-dark">
                    {order.id}
                  </td>
                  <td className="py-5 px-4 text-brand-dark">
                    <div className="flex items-center gap-3">
                      <div className="w-8 h-8 rounded-full bg-brand-primary/10 text-brand-primary flex items-center justify-center font-bold text-xs">
                        {order.customer.charAt(0)}
                      </div>
                      <span className="font-semibold">{order.customer}</span>
                    </div>
                  </td>
                  <td className="py-5 px-4">
                    <p className="font-semibold text-brand-muted">
                      {order.date}
                    </p>
                    <p className="text-[10px] font-bold text-slate-300 uppercase tracking-tighter mt-0.5">
                      {order.method}
                    </p>
                  </td>
                  <td className="py-5 px-4 text-brand-dark">
                    {order.total}
                  </td>
                  <td className="py-5 px-4">
                    <StatusBadge status={order.status} />
                  </td>
                  <td className="py-5 px-4 text-right">
                    <button className="p-3 text-brand-muted hover:text-brand-primary bg-brand-bg rounded-xl hover:bg-white border border-transparent hover:border-slate-100 transition-all shadow-sm">
                      <ExternalLink className="w-4 h-4" />
                    </button>
                  </td>
                </tr>
              ))}
            </tbody>
          </table>
        </div>
      </div>
    </div>
  );
}
