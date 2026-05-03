import { motion } from "framer-motion";
import { Link } from "wouter";
import { ArrowRight, TrendingUp } from "lucide-react";
import Navbar from "@/components/Navbar";
import Footer from "@/components/Footer";
import BeforeAfterSlider from "@/components/BeforeAfterSlider";

const fadeUp = {
  hidden: { opacity: 0, y: 28 },
  visible: { opacity: 1, y: 0, transition: { duration: 0.5, ease: "easeOut" } },
};
const stagger = { hidden: {}, visible: { transition: { staggerChildren: 0.09 } } };

// ─── Mock UI Scenes ──────────────────────────────────────────────────────────

function DashboardBefore() {
  return (
    <div className="w-full h-full bg-gray-100 font-sans overflow-hidden flex flex-col text-[13px]">
      {/* Top bar */}
      <div className="bg-[#003366] text-white px-4 py-2.5 flex items-center justify-between flex-shrink-0">
        <span className="font-bold text-sm">ACME Corp — Management Portal v2.1</span>
        <div className="flex gap-4 text-xs opacity-80">
          <span>Reports</span><span>Users</span><span>Settings</span><span>Logout</span>
        </div>
      </div>
      {/* Sub bar */}
      <div className="bg-[#004080] text-white/70 text-xs px-4 py-1.5 flex gap-6 flex-shrink-0">
        <span className="text-white font-semibold border-b border-white pb-1">Dashboard</span>
        <span>Analytics</span><span>Billing</span><span>Audit Log</span>
      </div>
      {/* Content */}
      <div className="p-4 flex-1 overflow-hidden">
        <p className="text-[11px] text-gray-500 mb-3">Last updated: 3/14/2025 09:41:22 AM &nbsp;|&nbsp; Welcome back, John Smith &nbsp;|&nbsp; Session expires in 28:14</p>
        {/* Metrics row */}
        <div className="flex gap-3 mb-4">
          {[
            { label: "Total Revenue", value: "₹1,18,52,800", delta: "+2.1%" },
            { label: "Active Users", value: "4,291", delta: "-0.8%" },
            { label: "New Orders", value: "831", delta: "+5.4%" },
            { label: "Support Tickets", value: "124", delta: "+12%" },
          ].map((m) => (
            <div key={m.label} className="flex-1 border border-gray-300 bg-white p-2.5 rounded">
              <div className="text-[10px] text-gray-500 mb-0.5">{m.label}</div>
              <div className="text-base font-bold text-gray-800">{m.value}</div>
              <div className={`text-[10px] ${m.delta.startsWith("+") ? "text-green-600" : "text-red-500"}`}>{m.delta} vs last month</div>
            </div>
          ))}
        </div>
        {/* Table */}
        <div className="bg-white border border-gray-300 rounded overflow-hidden">
          <table className="w-full text-xs">
            <thead>
              <tr className="bg-gray-200 text-gray-600">
                <th className="text-left px-3 py-2 border-b border-gray-300 font-semibold">Order ID</th>
                <th className="text-left px-3 py-2 border-b border-gray-300 font-semibold">Customer</th>
                <th className="text-left px-3 py-2 border-b border-gray-300 font-semibold">Date</th>
                <th className="text-left px-3 py-2 border-b border-gray-300 font-semibold">Status</th>
                <th className="text-right px-3 py-2 border-b border-gray-300 font-semibold">Amount</th>
              </tr>
            </thead>
            <tbody>
              {[
                { id: "#10482", cust: "Hartwell Inc.", date: "03/14/25", status: "Completed", amt: "₹3,48,600" },
                { id: "#10481", cust: "Vance & Sons", date: "03/14/25", status: "Pending", amt: "₹1,53,550" },
                { id: "#10480", cust: "Kline Partners", date: "03/13/25", status: "Processing", amt: "₹7,80,200" },
                { id: "#10479", cust: "Odom LLC", date: "03/13/25", status: "Failed", amt: "₹53,120" },
                { id: "#10478", cust: "Pryor Corp.", date: "03/12/25", status: "Completed", amt: "₹1,74,300" },
              ].map((r, i) => (
                <tr key={r.id} className={`border-b border-gray-200 ${i % 2 === 0 ? "" : "bg-gray-50"}`}>
                  <td className="px-3 py-1.5 text-blue-600 underline">{r.id}</td>
                  <td className="px-3 py-1.5 text-gray-700">{r.cust}</td>
                  <td className="px-3 py-1.5 text-gray-500">{r.date}</td>
                  <td className="px-3 py-1.5">
                    <span className={`px-1.5 py-0.5 rounded text-[10px] font-semibold ${
                      r.status === "Completed" ? "bg-green-100 text-green-700"
                      : r.status === "Pending" ? "bg-yellow-100 text-yellow-700"
                      : r.status === "Failed" ? "bg-red-100 text-red-700"
                      : "bg-blue-100 text-blue-700"
                    }`}>{r.status}</span>
                  </td>
                  <td className="px-3 py-1.5 text-right font-medium text-gray-800">{r.amt}</td>
                </tr>
              ))}
            </tbody>
          </table>
        </div>
      </div>
    </div>
  );
}

function DashboardAfter() {
  return (
    <div className="w-full h-full bg-[#0a0a14] flex overflow-hidden text-white">
      {/* Sidebar */}
      <div className="w-14 flex-shrink-0 bg-[#111120] flex flex-col items-center py-4 gap-5 border-r border-white/5">
        <div className="w-8 h-8 rounded-xl bg-amber-500 flex items-center justify-center font-bold text-black text-sm">A</div>
        {["⊞","◈","⬡","⊕","⚙"].map((icon, i) => (
          <div key={i} className={`w-9 h-9 rounded-xl flex items-center justify-center text-sm ${i === 0 ? "bg-amber-500/20 text-amber-400" : "text-white/30 hover:text-white/60"}`}>
            {icon}
          </div>
        ))}
      </div>
      {/* Main */}
      <div className="flex-1 flex flex-col overflow-hidden">
        {/* Header */}
        <div className="flex items-center justify-between px-6 py-4 border-b border-white/5 flex-shrink-0">
          <div>
            <p className="text-xs text-white/40 mb-0.5">Overview · March 2025</p>
            <h2 className="font-bold text-base">Revenue Dashboard</h2>
          </div>
          <div className="flex items-center gap-3">
            <div className="px-3 py-1.5 rounded-lg bg-white/5 border border-white/10 text-xs text-white/60">Last 30 days ▾</div>
            <div className="w-8 h-8 rounded-full bg-amber-500 flex items-center justify-center text-xs font-bold text-black">JS</div>
          </div>
        </div>
        <div className="flex-1 overflow-hidden p-5">
          {/* Stat cards */}
          <div className="grid grid-cols-4 gap-3 mb-5">
            {[
              { label: "Total Revenue", value: "₹1.19Cr", delta: "+2.1%", color: "from-amber-500/20 to-amber-500/5", icon: "💰" },
              { label: "Active Users", value: "4,291", delta: "-0.8%", neg: true, color: "from-blue-500/20 to-blue-500/5", icon: "👥" },
              { label: "New Orders", value: "831", delta: "+5.4%", color: "from-emerald-500/20 to-emerald-500/5", icon: "📦" },
              { label: "Tickets", value: "124", delta: "+12%", neg: true, color: "from-red-500/20 to-red-500/5", icon: "🎫" },
            ].map((s) => (
              <div key={s.label} className={`rounded-xl bg-gradient-to-br ${s.color} border border-white/5 p-3.5`}>
                <div className="flex items-center justify-between mb-2">
                  <span className="text-[10px] text-white/50 uppercase tracking-wider">{s.label}</span>
                  <span className="text-base">{s.icon}</span>
                </div>
                <div className="text-xl font-bold mb-1">{s.value}</div>
                <div className={`text-[10px] font-semibold ${s.neg ? "text-red-400" : "text-emerald-400"}`}>{s.delta} vs prev period</div>
              </div>
            ))}
          </div>
          {/* Chart area */}
          <div className="rounded-xl bg-white/[0.03] border border-white/5 p-4 mb-4">
            <div className="flex items-center justify-between mb-3">
              <div className="text-sm font-semibold">Revenue trend</div>
              <div className="flex gap-3 text-[10px] text-white/40">
                <span className="flex items-center gap-1"><span className="w-2 h-0.5 bg-amber-400 inline-block rounded"/>Revenue</span>
                <span className="flex items-center gap-1"><span className="w-2 h-0.5 bg-blue-400 inline-block rounded"/>Expenses</span>
              </div>
            </div>
            {/* SVG fake chart */}
            <svg viewBox="0 0 400 80" className="w-full h-16">
              <defs>
                <linearGradient id="chartGrad" x1="0" y1="0" x2="0" y2="1">
                  <stop offset="0%" stopColor="#f59e0b" stopOpacity="0.3"/>
                  <stop offset="100%" stopColor="#f59e0b" stopOpacity="0"/>
                </linearGradient>
              </defs>
              <path d="M0,60 L40,50 L80,40 L120,45 L160,30 L200,20 L240,25 L280,10 L320,15 L360,8 L400,12 L400,80 L0,80Z" fill="url(#chartGrad)"/>
              <path d="M0,60 L40,50 L80,40 L120,45 L160,30 L200,20 L240,25 L280,10 L320,15 L360,8 L400,12" fill="none" stroke="#f59e0b" strokeWidth="2" strokeLinecap="round"/>
              <path d="M0,65 L40,60 L80,62 L120,58 L160,55 L200,50 L240,52 L280,48 L320,45 L360,42 L400,40" fill="none" stroke="#3b82f6" strokeWidth="1.5" strokeLinecap="round" strokeDasharray="4,2"/>
            </svg>
          </div>
          {/* Orders list */}
          <div className="space-y-2">
            {[
              { id: "#10482", cust: "Hartwell Inc.", status: "Completed", amt: "₹3,48,600", color: "text-emerald-400" },
              { id: "#10481", cust: "Vance & Sons", status: "Pending", amt: "₹1,53,550", color: "text-amber-400" },
              { id: "#10480", cust: "Kline Partners", status: "Processing", amt: "₹7,80,200", color: "text-blue-400" },
            ].map((r) => (
              <div key={r.id} className="flex items-center justify-between px-4 py-2.5 rounded-xl bg-white/[0.03] border border-white/5 hover:border-white/10 transition-colors">
                <div className="flex items-center gap-3">
                  <div className="w-7 h-7 rounded-lg bg-white/5 flex items-center justify-center text-xs font-mono text-white/40">{r.id.slice(1,3)}</div>
                  <div>
                    <div className="text-xs font-semibold">{r.cust}</div>
                    <div className={`text-[10px] ${r.color}`}>{r.status}</div>
                  </div>
                </div>
                <span className="text-sm font-bold text-white/80">{r.amt}</span>
              </div>
            ))}
          </div>
        </div>
      </div>
    </div>
  );
}

function LandingBefore() {
  return (
    <div className="w-full h-full bg-white overflow-hidden text-gray-800 font-sans text-[13px]">
      {/* Nav */}
      <div className="flex items-center justify-between px-6 py-3 border-b border-gray-200 bg-gray-50">
        <span className="font-bold text-blue-700 text-base">SOFTFLOW INC.</span>
        <div className="flex gap-5 text-xs text-gray-600">
          <span>Home</span><span>Features</span><span>Pricing</span><span>About</span><span>Contact</span>
        </div>
        <button className="bg-blue-600 text-white px-3 py-1.5 rounded text-xs font-semibold">Free Trial</button>
      </div>
      {/* Hero */}
      <div className="flex gap-6 p-6">
        <div className="flex-1">
          <h1 className="text-xl font-bold text-gray-900 mb-3 leading-tight">
            The Best All-In-One Software Solution<br/>For Your Business Needs
          </h1>
          <p className="text-xs text-gray-600 leading-relaxed mb-4">
            SoftFlow is a powerful business management platform that provides you with all the tools you need to manage your company effectively. Our software includes features for project management, customer relationship management, invoicing, time tracking, and much more. With SoftFlow, you can streamline your workflow and increase productivity.
          </p>
          <p className="text-xs text-gray-600 leading-relaxed mb-4">
            Whether you are a small business owner or a large enterprise, SoftFlow has the right plan for you. Our scalable solution grows with your business and ensures that you always have access to the latest features.
          </p>
          <div className="flex gap-3">
            <button className="bg-blue-600 text-white px-4 py-2 rounded text-xs font-semibold">Start Free Trial</button>
            <button className="border border-gray-400 text-gray-600 px-4 py-2 rounded text-xs">Watch Demo Video</button>
          </div>
          <p className="text-[10px] text-gray-400 mt-2">No credit card required. 30-day free trial. Cancel anytime.</p>
        </div>
        {/* Screenshot placeholder */}
        <div className="w-52 flex-shrink-0 bg-gray-200 border border-gray-300 rounded flex items-center justify-center">
          <span className="text-gray-400 text-xs text-center px-3">[ Product Screenshot ]<br/>800×600</span>
        </div>
      </div>
      {/* Features */}
      <div className="px-6 pb-4">
        <h2 className="font-bold text-sm mb-3 text-gray-800">Key Features</h2>
        <div className="grid grid-cols-3 gap-3">
          {["Project Management","CRM Integration","Invoice & Billing","Time Tracking","Team Collaboration","Analytics Reports"].map((f) => (
            <div key={f} className="border border-gray-200 rounded p-2.5 text-xs text-gray-600 flex items-start gap-2">
              <span className="text-blue-500 mt-0.5">✓</span>{f}
            </div>
          ))}
        </div>
      </div>
    </div>
  );
}

function LandingAfter() {
  return (
    <div className="w-full h-full bg-[#05050f] overflow-hidden text-white">
      {/* Nav */}
      <div className="flex items-center justify-between px-6 py-3.5 border-b border-white/5">
        <div className="flex items-center gap-2">
          <div className="w-7 h-7 rounded-lg bg-gradient-to-br from-amber-400 to-orange-500 flex items-center justify-center font-bold text-black text-xs">S</div>
          <span className="font-bold text-sm">Softflow</span>
        </div>
        <div className="flex gap-6 text-xs text-white/50">
          <span className="hover:text-white transition-colors">Features</span>
          <span className="hover:text-white transition-colors">Pricing</span>
          <span className="hover:text-white transition-colors">Docs</span>
          <span className="hover:text-white transition-colors">Blog</span>
        </div>
        <div className="flex gap-2">
          <button className="px-3 py-1.5 rounded-lg text-xs text-white/60 hover:text-white">Sign in</button>
          <button className="px-3 py-1.5 rounded-lg bg-amber-500 text-black text-xs font-bold shadow-lg shadow-amber-500/20">Start free →</button>
        </div>
      </div>
      {/* Hero */}
      <div className="relative px-8 pt-10 pb-6 overflow-hidden">
        <div className="absolute top-0 left-1/2 -translate-x-1/2 w-96 h-40 bg-amber-500/10 blur-3xl rounded-full" />
        <div className="relative">
          <div className="inline-flex items-center gap-1.5 px-2.5 py-1 rounded-full border border-amber-500/30 bg-amber-500/10 text-amber-400 text-[10px] font-semibold mb-4">
            <span className="w-1.5 h-1.5 rounded-full bg-amber-400 animate-pulse" />
            Now in v3.0 — AI-powered workflows
          </div>
          <h1 className="font-serif text-3xl font-bold leading-tight mb-3 max-w-xl">
            Ship faster.<br/>
            <span className="text-transparent bg-clip-text bg-gradient-to-r from-amber-400 to-orange-400">Worry less.</span>
          </h1>
          <p className="text-sm text-white/50 leading-relaxed mb-5 max-w-sm">
            The operating system for modern teams. Projects, clients, invoices, and analytics — one place, zero spreadsheets.
          </p>
          <div className="flex gap-3 mb-6">
            <button className="flex items-center gap-1.5 px-4 py-2.5 rounded-xl bg-amber-500 text-black text-xs font-bold shadow-xl shadow-amber-500/25">
              Get started free →
            </button>
            <button className="flex items-center gap-1.5 px-4 py-2.5 rounded-xl border border-white/10 text-xs text-white/60">
              ▶ Watch 2-min demo
            </button>
          </div>
          {/* Social proof */}
          <div className="flex items-center gap-3">
            <div className="flex -space-x-1.5">
              {["bg-blue-500","bg-purple-500","bg-emerald-500","bg-rose-500","bg-amber-500"].map((c,i) => (
                <div key={i} className={`w-6 h-6 rounded-full ${c} border-2 border-[#05050f]`} />
              ))}
            </div>
            <span className="text-[10px] text-white/40">Trusted by <strong className="text-white/70">4,200+</strong> teams worldwide</span>
            <div className="flex gap-0.5">
              {[...Array(5)].map((_, i) => <span key={i} className="text-amber-400 text-[10px]">★</span>)}
            </div>
          </div>
        </div>
      </div>
      {/* Feature pills */}
      <div className="px-8 flex flex-wrap gap-2">
        {["Project tracking","AI summaries","Invoice automation","Team chat","Time reports","Client portal"].map((f) => (
          <div key={f} className="px-3 py-1.5 rounded-xl border border-white/10 bg-white/[0.03] text-[10px] text-white/50">
            {f}
          </div>
        ))}
      </div>
    </div>
  );
}

function EcommerceBefore() {
  return (
    <div className="w-full h-full bg-white overflow-hidden font-sans text-[12px]">
      {/* Nav */}
      <div className="bg-gray-800 text-white px-4 py-2 flex items-center justify-between">
        <span className="font-bold text-sm text-yellow-400">MEGA SHOP</span>
        <input placeholder="Search products..." className="bg-white text-gray-800 px-2 py-1 rounded text-xs w-40" readOnly />
        <div className="flex gap-4 text-xs">
          <span>My Account</span><span>Cart (2)</span>
        </div>
      </div>
      <div className="bg-gray-600 text-white text-xs px-4 py-1 flex gap-6">
        <span>Electronics</span><span>Clothing</span><span>Home & Garden</span><span>Sports</span><span>Books</span>
      </div>
      {/* Breadcrumb */}
      <div className="px-4 py-1.5 text-[10px] text-gray-500 border-b border-gray-200">
        Home &gt; Electronics &gt; Headphones &gt; Wireless
      </div>
      {/* Product */}
      <div className="flex gap-4 p-4">
        <div className="flex-shrink-0">
          <div className="w-36 h-36 bg-gray-200 border border-gray-300 rounded flex items-center justify-center text-gray-400 text-xs text-center px-2">
            [Product Image<br/>360×360]
          </div>
          <div className="flex gap-1 mt-2">
            {[1,2,3,4].map(n => (
              <div key={n} className="w-8 h-8 bg-gray-100 border border-gray-300 rounded flex items-center justify-center text-[9px] text-gray-400">img{n}</div>
            ))}
          </div>
        </div>
        <div className="flex-1">
          <h1 className="text-base font-bold text-gray-900 mb-1">ProSound X3 Wireless Headphones - Noise Cancelling - Black Color - 40Hr Battery</h1>
          <div className="flex items-center gap-2 mb-1">
            <div className="flex gap-0.5 text-yellow-400 text-xs">★★★★☆</div>
            <span className="text-blue-600 underline text-xs">847 customer reviews</span>
          </div>
          <div className="border-t border-gray-200 py-2">
            <span className="text-xs text-gray-500 line-through">₹24,899</span>
            <span className="text-2xl font-bold text-red-600 ml-2">₹15,687</span>
            <span className="text-xs bg-red-100 text-red-600 px-1 ml-2 rounded">You Save: ₹9,212 (37%)</span>
          </div>
          <div className="text-xs text-green-600 mb-2">✓ In Stock — Ships within 2-3 business days</div>
          <div className="flex gap-2 mb-3">
            <select className="border border-gray-300 rounded px-2 py-1 text-xs">
              <option>Qty: 1</option><option>Qty: 2</option>
            </select>
            <button className="bg-yellow-400 px-4 py-1.5 rounded text-xs font-bold text-gray-900">Add to Cart</button>
            <button className="bg-orange-500 px-4 py-1.5 rounded text-xs font-bold text-white">Buy Now</button>
          </div>
          <div className="text-[10px] text-gray-500 space-y-0.5">
            <p>• Ships from and sold by MegaShop LLC</p>
            <p>• FREE Standard Shipping on orders over ₹2,900</p>
            <p>• Return within 30 days</p>
            <p>• Product warranty: 1 year manufacturer</p>
          </div>
        </div>
      </div>
    </div>
  );
}

function EcommerceAfter() {
  return (
    <div className="w-full h-full bg-[#0c0c12] overflow-hidden text-white flex flex-col">
      {/* Minimal nav */}
      <div className="flex items-center justify-between px-6 py-3.5 border-b border-white/5 flex-shrink-0">
        <span className="font-bold tracking-tight">sound.</span>
        <div className="flex gap-5 text-xs text-white/40">
          <span>Shop</span><span>Studio</span><span>About</span>
        </div>
        <div className="flex items-center gap-3 text-xs text-white/50">
          <span>🔍</span>
          <span>🛍 2</span>
        </div>
      </div>

      <div className="flex-1 flex overflow-hidden">
        {/* Product visual */}
        <div className="flex-1 relative overflow-hidden bg-gradient-to-br from-[#1a1025] to-[#0c0c12] flex items-center justify-center">
          <div className="absolute inset-0 bg-gradient-to-br from-purple-600/10 via-transparent to-blue-600/10" />
          <div className="relative text-center">
            <div className="w-48 h-48 rounded-full bg-gradient-to-br from-purple-500/20 to-blue-500/20 flex items-center justify-center mx-auto mb-4 border border-white/10">
              <div className="w-32 h-32 rounded-full bg-gradient-to-br from-gray-800 to-gray-900 border border-white/20 flex items-center justify-center shadow-2xl">
                <span className="text-5xl">🎧</span>
              </div>
            </div>
            <div className="flex gap-2 justify-center mt-3">
              {["bg-gray-800","bg-white","bg-rose-500"].map((c,i) => (
                <div key={i} className={`w-5 h-5 rounded-full ${c} border-2 border-white/20 cursor-pointer`} />
              ))}
            </div>
          </div>
        </div>

        {/* Product info */}
        <div className="w-56 flex-shrink-0 p-6 flex flex-col justify-between border-l border-white/5 overflow-y-auto">
          <div>
            <div className="flex items-center gap-1 mb-1">
              {[...Array(5)].map((_,i) => <span key={i} className={`text-[10px] ${i<4?"text-amber-400":"text-white/20"}`}>★</span>)}
              <span className="text-[10px] text-white/30 ml-1">847 reviews</span>
            </div>
            <h2 className="font-serif text-xl font-bold leading-tight mb-1">ProSound X3</h2>
            <p className="text-xs text-white/40 mb-4">Wireless Noise-Cancelling · 40hr battery</p>

            <div className="space-y-2.5 mb-5">
              {[
                { icon: "🔇", label: "ANC Pro", desc: "Industry-leading silence" },
                { icon: "🔋", label: "40hr battery", desc: "All-day + overnight" },
                { icon: "📱", label: "Multi-device", desc: "Connect 3 at once" },
              ].map((f) => (
                <div key={f.label} className="flex items-center gap-2.5">
                  <div className="w-7 h-7 rounded-lg bg-white/5 flex items-center justify-center text-sm">{f.icon}</div>
                  <div>
                    <p className="text-xs font-semibold">{f.label}</p>
                    <p className="text-[10px] text-white/40">{f.desc}</p>
                  </div>
                </div>
              ))}
            </div>
          </div>

          <div>
            <div className="flex items-baseline gap-2 mb-3">
              <span className="font-serif text-2xl font-bold text-white">₹15,687</span>
              <span className="text-xs text-white/30 line-through">₹24,899</span>
              <span className="text-[10px] px-1.5 py-0.5 rounded-full bg-emerald-500/20 text-emerald-400 font-semibold">37% off</span>
            </div>
            <button className="w-full py-2.5 rounded-xl bg-white text-black text-xs font-bold mb-2 hover:bg-white/90 transition-colors">
              Add to cart
            </button>
            <button className="w-full py-2 rounded-xl border border-white/10 text-xs text-white/60 hover:border-white/30 transition-colors">
              Save for later ♡
            </button>
            <p className="text-center text-[10px] text-white/30 mt-3">Free shipping · 30-day returns</p>
          </div>
        </div>
      </div>
    </div>
  );
}

function MobileAppBefore() {
  return (
    <div className="w-full h-full bg-[#f2f2f7] overflow-hidden font-sans text-[12px]">
      {/* Status bar */}
      <div className="bg-[#2C7BE5] text-white px-4 py-2 flex items-center justify-between">
        <span className="font-bold text-sm">MyBank</span>
        <span className="text-xs">Online Banking</span>
        <span className="text-xs">👤 Profile</span>
      </div>
      {/* Account summary */}
      <div className="bg-white px-4 py-3 border-b border-gray-200">
        <p className="text-[10px] text-gray-500 mb-0.5">Account Balance (Checking •••4521)</p>
        <p className="text-2xl font-bold text-gray-900 mb-0.5">₹10,33,423</p>
        <p className="text-[10px] text-gray-400">Available: ₹9,29,600 &nbsp;|&nbsp; Pending: ₹1,03,823</p>
      </div>
      {/* Quick actions */}
      <div className="bg-white mt-2 px-4 py-3 border-t border-b border-gray-200">
        <p className="text-[10px] text-gray-500 font-semibold mb-2 uppercase">Quick Actions</p>
        <div className="flex gap-3">
          {["Transfer","Pay Bill","Deposit","ATM Locator"].map((a) => (
            <div key={a} className="flex flex-col items-center gap-1">
              <div className="w-10 h-10 rounded-full bg-[#2C7BE5] flex items-center justify-center text-white text-xs font-bold">{a[0]}</div>
              <span className="text-[9px] text-gray-600 text-center leading-tight w-12">{a}</span>
            </div>
          ))}
        </div>
      </div>
      {/* Transactions */}
      <div className="bg-white mt-2 border-t border-b border-gray-200">
        <div className="px-4 py-2 border-b border-gray-100 flex items-center justify-between">
          <p className="text-[10px] font-semibold text-gray-600 uppercase">Recent Transactions</p>
          <span className="text-[10px] text-blue-600">View All</span>
        </div>
        {[
          { name: "Amazon.com", date: "Mar 14", amt: "-₹3,983", cat: "Shopping" },
          { name: "Direct Deposit", date: "Mar 13", amt: "+₹2,07,500", cat: "Income" },
          { name: "Starbucks", date: "Mar 12", amt: "-₹560", cat: "Food & Drink" },
          { name: "Netflix", date: "Mar 11", amt: "-₹1,327", cat: "Entertainment" },
          { name: "Shell Gas Sta...", date: "Mar 10", amt: "-₹4,349", cat: "Transport" },
        ].map((t) => (
          <div key={t.name} className="flex items-center justify-between px-4 py-2.5 border-b border-gray-100 last:border-0">
            <div className="flex items-center gap-2.5">
              <div className="w-8 h-8 rounded-full bg-gray-200 flex items-center justify-center text-xs text-gray-500">{t.name[0]}</div>
              <div>
                <p className="text-xs font-medium text-gray-800">{t.name}</p>
                <p className="text-[9px] text-gray-400">{t.cat} · {t.date}</p>
              </div>
            </div>
            <span className={`text-xs font-semibold ${t.amt.startsWith("+") ? "text-green-600" : "text-gray-800"}`}>{t.amt}</span>
          </div>
        ))}
      </div>
    </div>
  );
}

function MobileAppAfter() {
  return (
    <div className="w-full h-full bg-[#0b0b16] overflow-hidden text-white">
      {/* Status bar */}
      <div className="flex items-center justify-between px-5 pt-4 pb-2 flex-shrink-0">
        <div>
          <p className="text-[10px] text-white/40">Good morning,</p>
          <p className="text-sm font-bold">Alex Chen</p>
        </div>
        <div className="flex items-center gap-2">
          <div className="w-8 h-8 rounded-xl bg-gradient-to-br from-purple-500 to-blue-500 flex items-center justify-center text-xs font-bold">AC</div>
        </div>
      </div>

      {/* Balance card */}
      <div className="mx-4 mb-4 p-5 rounded-2xl bg-gradient-to-br from-[#7c3aed] to-[#2563eb] relative overflow-hidden">
        <div className="absolute top-0 right-0 w-24 h-24 rounded-full bg-white/5 -translate-y-8 translate-x-8" />
        <div className="absolute bottom-0 left-10 w-16 h-16 rounded-full bg-white/5 translate-y-6" />
        <p className="text-[10px] text-white/60 mb-1">Total balance</p>
        <p className="text-3xl font-bold mb-3">₹10,33,423<span className="text-lg text-white/60"></span></p>
        <div className="flex items-center gap-2">
          <span className="text-[10px] text-white/60">••••  ••••  ••••  4521</span>
          <span className="ml-auto text-[10px] text-white/60">Checking</span>
        </div>
      </div>

      {/* Quick actions */}
      <div className="flex justify-around px-4 mb-5">
        {[
          { icon: "↗", label: "Send" },
          { icon: "↙", label: "Request" },
          { icon: "🏦", label: "Pay" },
          { icon: "…", label: "More" },
        ].map((a) => (
          <div key={a.label} className="flex flex-col items-center gap-1.5">
            <div className="w-11 h-11 rounded-2xl bg-white/8 border border-white/10 flex items-center justify-center text-base font-light">
              {a.icon}
            </div>
            <span className="text-[10px] text-white/50">{a.label}</span>
          </div>
        ))}
      </div>

      {/* Transactions */}
      <div className="px-4">
        <div className="flex items-center justify-between mb-3">
          <p className="text-xs font-semibold">Recent activity</p>
          <span className="text-[10px] text-purple-400">See all</span>
        </div>
        <div className="space-y-2">
          {[
            { name: "Amazon", icon: "🛍", amt: "-₹3,983", sub: "Shopping · Today", c: "bg-blue-500/20" },
            { name: "Payroll", icon: "💼", amt: "+₹2,07,500", sub: "Income · Yesterday", c: "bg-emerald-500/20", pos: true },
            { name: "Starbucks", icon: "☕", amt: "-₹560", sub: "Food · Mar 12", c: "bg-orange-500/20" },
            { name: "Netflix", icon: "🎬", amt: "-₹1,327", sub: "Streaming · Mar 11", c: "bg-red-500/20" },
          ].map((t) => (
            <div key={t.name} className="flex items-center justify-between p-3 rounded-xl bg-white/[0.04] border border-white/5">
              <div className="flex items-center gap-3">
                <div className={`w-9 h-9 rounded-xl ${t.c} flex items-center justify-center text-base`}>{t.icon}</div>
                <div>
                  <p className="text-xs font-semibold">{t.name}</p>
                  <p className="text-[10px] text-white/40">{t.sub}</p>
                </div>
              </div>
              <span className={`text-xs font-bold ${t.pos ? "text-emerald-400" : "text-white/80"}`}>{t.amt}</span>
            </div>
          ))}
        </div>
      </div>
    </div>
  );
}

// ─── Page ─────────────────────────────────────────────────────────────────────

const transformations = [
  {
    id: "dashboard",
    title: "Analytics Dashboard",
    category: "Web Application",
    description: "A legacy management portal rebuilt from scratch. Dense tables and grey corporate UI replaced with a dark-mode dashboard that surfaces insights at a glance.",
    impact: ["68% reduction in time-to-insight", "Onboarding time cut from 4hr to 45min", "NPS jumped from 21 to 74"],
    before: <DashboardBefore />,
    after: <DashboardAfter />,
  },
  {
    id: "landing",
    title: "SaaS Landing Page",
    category: "Marketing Site",
    description: "A wall-of-text product page transformed into a conversion-optimised landing with a compelling hero, social proof, and a clear path to sign-up.",
    impact: ["Conversion rate 1.2% → 4.8%", "Bounce rate down 41%", "Trial signups up 3.1×"],
    before: <LandingBefore />,
    after: <LandingAfter />,
  },
  {
    id: "ecommerce",
    title: "E-Commerce Product Page",
    category: "E-Commerce",
    description: "A cluttered product listing with too many competing elements rebuilt around a single visual focal point. Every detail drives toward one action.",
    impact: ["Add-to-cart rate +92%", "Average session depth +2.4 pages", "Mobile conversion +140%"],
    before: <EcommerceBefore />,
    after: <EcommerceAfter />,
  },
  {
    id: "banking",
    title: "Mobile Banking App",
    category: "Mobile Application",
    description: "An outdated online banking UI rebuilt as a native-feeling mobile experience. Dense lists became spacious cards, and key actions moved to thumb-reach.",
    impact: ["Daily active use up 2.1×", "Support tickets down 55%", "App Store rating 2.8 → 4.7"],
    before: <MobileAppBefore />,
    after: <MobileAppAfter />,
  },
];

export default function Transformations() {
  return (
    <div className="min-h-screen bg-background">
      <Navbar />

      {/* Hero */}
      <section className="pt-32 pb-16 bg-secondary/30 relative overflow-hidden">
        <div className="absolute inset-0 -z-10">
          <div className="absolute top-0 right-1/4 w-96 h-96 rounded-full bg-primary/5 blur-3xl" />
          <div className="absolute bottom-0 left-1/3 w-64 h-64 rounded-full bg-purple-500/5 blur-3xl" />
        </div>
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <motion.div initial="hidden" animate="visible" variants={stagger} className="max-w-3xl">
            <motion.span variants={fadeUp} className="inline-block text-xs font-semibold uppercase tracking-widest text-primary mb-4">
              Before & After
            </motion.span>
            <motion.h1 variants={fadeUp} className="font-serif text-5xl md:text-6xl font-bold leading-tight mb-6">
              Design that{" "}
              <span className="text-transparent bg-clip-text bg-gradient-to-r from-primary to-amber-300">
                changes outcomes
              </span>
            </motion.h1>
            <motion.p variants={fadeUp} className="text-lg text-muted-foreground leading-relaxed max-w-2xl">
              Drag the slider to see how we transformed real products. Every redesign was driven by a specific problem — and measured against real results.
            </motion.p>
          </motion.div>
        </div>
      </section>

      {/* Transformations */}
      <section className="py-16">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 space-y-24">
          {transformations.map((t, i) => (
            <motion.div
              key={t.id}
              initial="hidden"
              whileInView="visible"
              viewport={{ once: true, margin: "-80px" }}
              variants={stagger}
              data-testid={`transformation-${t.id}`}
            >
              <div className={`grid grid-cols-1 lg:grid-cols-[1fr_340px] gap-10 items-start ${i % 2 === 1 ? "lg:grid-cols-[340px_1fr]" : ""}`}>

                {/* Slider */}
                <motion.div variants={fadeUp} className={i % 2 === 1 ? "lg:order-2" : ""}>
                  <BeforeAfterSlider
                    before={t.before}
                    after={t.after}
                    height="420px"
                    defaultPosition={0.45}
                  />
                </motion.div>

                {/* Info */}
                <motion.div variants={fadeUp} className={`flex flex-col justify-center ${i % 2 === 1 ? "lg:order-1" : ""}`}>
                  <span className="inline-block text-xs font-semibold uppercase tracking-widest text-primary mb-3">
                    {t.category}
                  </span>
                  <h2 className="font-serif text-3xl font-bold mb-4">{t.title}</h2>
                  <p className="text-muted-foreground leading-relaxed mb-6">{t.description}</p>

                  {/* Impact metrics */}
                  <div className="space-y-2.5 mb-7">
                    <p className="text-xs font-bold uppercase tracking-widest text-muted-foreground flex items-center gap-1.5">
                      <TrendingUp size={12} className="text-primary" />
                      Measured impact
                    </p>
                    {t.impact.map((m) => (
                      <div key={m} className="flex items-center gap-2.5 text-sm">
                        <div className="w-1.5 h-1.5 rounded-full bg-primary flex-shrink-0" />
                        <span className="text-foreground">{m}</span>
                      </div>
                    ))}
                  </div>

                  <Link href="/contact">
                    <motion.button
                      whileHover={{ scale: 1.03, y: -2 }}
                      whileTap={{ scale: 0.97 }}
                      className="inline-flex items-center gap-2 px-6 py-3 rounded-xl bg-primary text-primary-foreground font-semibold shadow-lg hover:shadow-primary/30 transition-all"
                    >
                      Transform your product
                      <ArrowRight size={15} />
                    </motion.button>
                  </Link>
                </motion.div>
              </div>
            </motion.div>
          ))}
        </div>
      </section>

      {/* CTA */}
      <section className="py-20 bg-secondary/30">
        <div className="max-w-3xl mx-auto px-4 sm:px-6 lg:px-8 text-center">
          <motion.div
            initial="hidden"
            whileInView="visible"
            viewport={{ once: true }}
            variants={stagger}
          >
            <motion.h2 variants={fadeUp} className="font-serif text-3xl md:text-4xl font-bold mb-4">
              Your product could be next
            </motion.h2>
            <motion.p variants={fadeUp} className="text-muted-foreground mb-8 leading-relaxed">
              Every before on this page was someone's current state. A structured redesign process turns frustrating UIs into products people actually enjoy using.
            </motion.p>
            <motion.div variants={fadeUp} className="flex flex-col sm:flex-row gap-4 justify-center">
              <Link href="/contact">
                <motion.button
                  whileHover={{ scale: 1.03, y: -2 }}
                  whileTap={{ scale: 0.97 }}
                  className="flex items-center gap-2 px-8 py-3 rounded-xl bg-primary text-primary-foreground font-semibold shadow-lg hover:shadow-primary/30 transition-all"
                  data-testid="cta-contact"
                >
                  Start your redesign
                  <ArrowRight size={16} />
                </motion.button>
              </Link>
              <Link href="/portfolio">
                <motion.button
                  whileHover={{ scale: 1.03 }}
                  whileTap={{ scale: 0.97 }}
                  className="flex items-center gap-2 px-8 py-3 rounded-xl border border-border font-semibold hover:bg-secondary transition-all"
                >
                  See full portfolio
                </motion.button>
              </Link>
            </motion.div>
          </motion.div>
        </div>
      </section>

      <Footer />
    </div>
  );
}
