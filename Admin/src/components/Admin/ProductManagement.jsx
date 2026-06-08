import { useState } from "react";
import {
  Plus,
  Search,
  Filter,
  MoreHorizontal,
  Edit,
  Trash2,
  Eye,
  ArrowUpDown,
} from "lucide-react";

const ProductRow = ({ product }) => (
  <tr className="group hover:bg-slate-50 transition-colors border-b border-slate-50 last:border-none">
    <td className="py-5 px-4 pl-0">
      <div className="flex items-center gap-4">
        <div className="w-14 h-14 rounded-2xl bg-brand-bg overflow-hidden border border-slate-100 group-hover:scale-105 transition-transform">
          <img
            src={product.image}
            alt={product.name}
            className="w-full h-full object-cover"
          />
        </div>
        <div>
          <p className="text-sm font-semibold text-brand-dark">{product.name}</p>
          <p className="text-xs text-brand-muted font-medium">
            {product.category}
          </p>
        </div>
      </div>
    </td>
    <td className="py-5 px-4 pr-0">
      <span className="text-sm font-bold text-brand-dark tracking-wider">
        ${product.price}
      </span>
    </td>
    <td className="py-5 px-4">
      <div className="flex items-center gap-2">
        <div
          className={`w-2 h-2 rounded-full ${product.stock > 10 ? "bg-emerald-500" : "bg-rose-500"}`}
        ></div>
        <span className="text-sm font-bold text-slate-600">
          {product.stock} in stock
        </span>
      </div>
    </td>
    <td className="py-5 px-4 text-right">
      <div className="flex items-center justify-end gap-2 pr-4">
        <button className="p-2 text-slate-400 hover:text-brand-primary bg-transparent hover:bg-brand-primary/10 rounded-xl transition-all">
          <Edit className="w-4 h-4" />
        </button>
        <button className="p-2 text-slate-400 hover:text-rose-500 bg-transparent hover:bg-rose-50 rounded-xl transition-all">
          <Trash2 className="w-4 h-4" />
        </button>
        <button className="p-2 text-slate-400 hover:text-brand-dark bg-transparent hover:bg-brand-bg rounded-xl transition-all">
          <MoreHorizontal className="w-4 h-4" />
        </button>
      </div>
    </td>
  </tr>
);

export default function ProductManagement() {
  const [products] = useState([
    {
      id: 1,
      name: "Velvet Evening Gown",
      category: "Dresses",
      price: "850.00",
      stock: 12,
      image:
        "https://images.unsplash.com/photo-1595777457583-95e059d581b8?w=200&q=80",
    },
    {
      id: 2,
      name: "Silk Tailored Blazer",
      category: "Outerwear",
      price: "1,200.00",
      stock: 5,
      image:
        "https://images.unsplash.com/photo-1591047139829-d91aecb6caea?w=200&q=80",
    },
    {
      id: 3,
      name: "Leather Chelsea Boots",
      category: "Footwear",
      price: "450.00",
      stock: 24,
      image:
        "https://images.unsplash.com/photo-1638247025967-b4e38f787b76?w=200&q=80",
    },
    {
      id: 4,
      name: "Gold Chain Necklace",
      category: "Accessories",
      price: "2,100.00",
      stock: 3,
      image:
        "https://images.unsplash.com/photo-1599643477877-51c070500d14?w=200&q=80",
    },
  ]);

  return (
    <div className="space-y-8 animate-in fade-in slide-in-from-bottom-6 duration-1000">
      {/* Header Area */}
      <div className="flex flex-col md:flex-row md:items-center justify-between gap-6">
        <div>
          <h2 className="text-[28px] font-bold text-brand-dark tracking-dealport">
            Product List
          </h2>
          <p className="text-sm font-bold text-brand-muted mt-1 uppercase tracking-widest">
            Manage your digital assets
          </p>
        </div>
        <button className="inline-flex items-center gap-2 bg-brand-primary text-white px-6 py-3.5 rounded-2xl text-sm font-bold tracking-widest uppercase hover:bg-brand-primary/90 shadow-xl shadow-brand-primary/20 transition-all active:scale-95 group">
          <Plus className="w-5 h-5 group-hover:rotate-90 transition-transform duration-500" />
          Add New Product
        </button>
      </div>

      {/* Table Container */}
      <div className="bg-white rounded-[2.5rem] border border-slate-50 shadow-sm shadow-brand-primary/5 overflow-hidden">
        {/* Table Controls */}
        <div className="p-6 border-b border-slate-50 flex flex-col sm:flex-row gap-4 justify-between">
          <div className="relative flex-1 max-w-md">
            <Search className="absolute left-4 top-1/2 -translate-y-1/2 w-4 h-4 text-slate-400" />
            <input
              type="text"
              placeholder="Search by name, SKU, or category..."
              className="w-full bg-brand-bg border-none rounded-xl py-3 pl-11 pr-4 text-sm font-medium focus:ring-2 focus:ring-brand-primary/20 transition-all text-brand-dark"
            />
          </div>
          <div className="flex gap-3">
            <button className="inline-flex items-center gap-2 px-4 py-3 bg-white border border-slate-100 rounded-xl text-sm font-bold text-brand-muted hover:bg-brand-bg transition-colors">
              <Filter className="w-4 h-4" />
              Filter
            </button>
            <button className="inline-flex items-center gap-2 px-4 py-3 bg-white border border-slate-100 rounded-xl text-sm font-bold text-brand-muted hover:bg-brand-bg transition-colors">
              <ArrowUpDown className="w-4 h-4" />
              Sort
            </button>
          </div>
        </div>

        {/* Table Content */}
        <div className="overflow-x-auto px-8 pb-4">
          <table className="w-full text-left border-collapse">
            <thead>
              <tr className="text-left border-b border-slate-50 uppercase text-[11px] font-bold tracking-wider text-brand-muted">
                <th className="py-4 px-4 font-bold pl-0">Product Name</th>
                <th className="py-4 px-4 font-bold">Category</th>
                <th className="py-4 px-4 font-bold">Price</th>
                <th className="py-4 px-4 font-bold">Stock</th>
                <th className="py-4 px-4 font-bold text-right pr-4">Actions</th>
              </tr>
            </thead>
            <tbody className="divide-y divide-slate-50">
              {products.map((product) => (
                <ProductRow key={product.id} product={product} />
              ))}
            </tbody>
          </table>
        </div>

        {/* Pagination Placeholder */}
        <div className="p-6 border-t border-slate-50 flex items-center justify-between text-sm font-bold text-brand-muted">
          <p>Showing 1 to {products.length} of 48 products</p>
          <div className="flex gap-2">
            <button className="px-4 py-2 border border-slate-100 rounded-lg hover:bg-brand-bg transition-colors disabled:opacity-30">
              Previous
            </button>
            <button className="px-4 py-2 bg-brand-primary text-white rounded-lg shadow-lg shadow-brand-primary/20">
              1
            </button>
            <button className="px-4 py-2 border border-slate-100 rounded-lg hover:bg-brand-bg">
              2
            </button>
            <button className="px-4 py-2 border border-slate-100 rounded-lg hover:bg-brand-bg">
              Next
            </button>
          </div>
        </div>
      </div>
    </div>
  );
}
