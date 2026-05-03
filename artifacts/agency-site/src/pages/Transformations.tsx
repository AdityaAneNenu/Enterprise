import { useState, useRef, useEffect } from "react";
import { motion, AnimatePresence, useInView, useMotionValue, useSpring } from "framer-motion";
import { Link } from "wouter";
import { ArrowRight, TrendingUp, Clock, ChevronRight, Minus } from "lucide-react";
import Footer from "@/components/Footer";
import BeforeAfterSlider from "@/components/BeforeAfterSlider";
import Seo from "@/components/Seo";
import { makeBreadcrumb } from "@/lib/seo-helpers";

const fadeUp = {
  hidden: { opacity: 0, y: 28 },
  visible: { opacity: 1, y: 0, transition: { duration: 0.5, ease: "easeOut" as const } },
};
const stagger = { hidden: {}, visible: { transition: { staggerChildren: 0.08 } } };

// ─── Animated Counter ─────────────────────────────────────────────────────────

function AnimCount({ to, suffix = "", prefix = "" }: { to: number; suffix?: string; prefix?: string }) {
  const ref = useRef<HTMLSpanElement>(null);
  const inView = useInView(ref, { once: true, margin: "-40px" });
  const mv = useMotionValue(0);
  const spring = useSpring(mv, { damping: 40, stiffness: 120 });
  const [display, setDisplay] = useState(0);
  useEffect(() => { if (inView) mv.set(to); }, [inView, to, mv]);
  useEffect(() => { return spring.on("change", (v) => setDisplay(Math.round(v))); }, [spring]);
  return <span ref={ref}>{prefix}{display}{suffix}</span>;
}

// ─── Before / After UI Scenes ─────────────────────────────────────────────────

function DashboardBefore() {
  return (
    <div className="w-full h-full bg-gray-100 font-sans overflow-hidden flex flex-col text-[13px]">
      <div className="bg-[#003366] text-white px-4 py-2.5 flex items-center justify-between flex-shrink-0">
        <span className="font-bold text-sm">ACME Corp — Management Portal v2.1</span>
        <div className="flex gap-4 text-xs opacity-80"><span>Reports</span><span>Users</span><span>Settings</span><span>Logout</span></div>
      </div>
      <div className="bg-[#004080] text-white/70 text-xs px-4 py-1.5 flex gap-6 flex-shrink-0">
        <span className="text-white font-semibold border-b border-white pb-1">Dashboard</span>
        <span>Analytics</span><span>Billing</span><span>Audit Log</span>
      </div>
      <div className="p-4 flex-1 overflow-hidden">
        <p className="text-[11px] text-gray-500 mb-3">Last updated: 3/14/2025 09:41:22 AM &nbsp;|&nbsp; Welcome back, John Smith &nbsp;|&nbsp; Session expires in 28:14</p>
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
        <div className="bg-white border border-gray-300 rounded overflow-hidden">
          <table className="w-full text-xs">
            <thead>
              <tr className="bg-gray-200 text-gray-600">
                {["Order ID","Customer","Date","Status","Amount"].map(h => <th key={h} className="text-left px-3 py-2 border-b border-gray-300 font-semibold">{h}</th>)}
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
                    <span className={`px-1.5 py-0.5 rounded text-[10px] font-semibold ${r.status === "Completed" ? "bg-green-100 text-green-700" : r.status === "Pending" ? "bg-yellow-100 text-yellow-700" : r.status === "Failed" ? "bg-red-100 text-red-700" : "bg-blue-100 text-blue-700"}`}>{r.status}</span>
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
      <div className="w-14 flex-shrink-0 bg-[#111120] flex flex-col items-center py-4 gap-5 border-r border-white/5">
        <div className="w-8 h-8 rounded-xl bg-amber-500 flex items-center justify-center font-bold text-black text-sm">A</div>
        {["⊞","◈","⬡","⊕","⚙"].map((icon, i) => (
          <div key={i} className={`w-9 h-9 rounded-xl flex items-center justify-center text-sm ${i === 0 ? "bg-amber-500/20 text-amber-400" : "text-white/30"}`}>{icon}</div>
        ))}
      </div>
      <div className="flex-1 flex flex-col overflow-hidden">
        <div className="flex items-center justify-between px-6 py-4 border-b border-white/5 flex-shrink-0">
          <div><p className="text-xs text-white/40 mb-0.5">Overview · March 2025</p><h2 className="font-bold text-base">Revenue Dashboard</h2></div>
          <div className="flex items-center gap-3">
            <div className="px-3 py-1.5 rounded-lg bg-white/5 border border-white/10 text-xs text-white/60">Last 30 days ▾</div>
            <div className="w-8 h-8 rounded-full bg-amber-500 flex items-center justify-center text-xs font-bold text-black">JS</div>
          </div>
        </div>
        <div className="flex-1 overflow-hidden p-5">
          <div className="grid grid-cols-4 gap-3 mb-5">
            {[
              { label: "Total Revenue", value: "₹1.19Cr", delta: "+2.1%", color: "from-amber-500/20 to-amber-500/5", icon: "💰" },
              { label: "Active Users", value: "4,291", delta: "-0.8%", neg: true, color: "from-blue-500/20 to-blue-500/5", icon: "👥" },
              { label: "New Orders", value: "831", delta: "+5.4%", color: "from-emerald-500/20 to-emerald-500/5", icon: "📦" },
              { label: "Tickets", value: "124", delta: "+12%", neg: true, color: "from-red-500/20 to-red-500/5", icon: "🎫" },
            ].map((s) => (
              <div key={s.label} className={`rounded-xl bg-gradient-to-br ${s.color} border border-white/5 p-3.5`}>
                <div className="flex items-center justify-between mb-2"><span className="text-[10px] text-white/50 uppercase tracking-wider">{s.label}</span><span className="text-base">{s.icon}</span></div>
                <div className="text-xl font-bold mb-1">{s.value}</div>
                <div className={`text-[10px] font-semibold ${s.neg ? "text-red-400" : "text-emerald-400"}`}>{s.delta} vs prev period</div>
              </div>
            ))}
          </div>
          <div className="rounded-xl bg-white/[0.03] border border-white/5 p-4 mb-4">
            <div className="flex items-center justify-between mb-3">
              <div className="text-sm font-semibold">Revenue trend</div>
              <div className="flex gap-3 text-[10px] text-white/40">
                <span className="flex items-center gap-1"><span className="w-2 h-0.5 bg-amber-400 inline-block rounded"/>Revenue</span>
                <span className="flex items-center gap-1"><span className="w-2 h-0.5 bg-blue-400 inline-block rounded"/>Expenses</span>
              </div>
            </div>
            <svg viewBox="0 0 400 80" className="w-full h-16">
              <defs><linearGradient id="chartGrad" x1="0" y1="0" x2="0" y2="1"><stop offset="0%" stopColor="#f59e0b" stopOpacity="0.3"/><stop offset="100%" stopColor="#f59e0b" stopOpacity="0"/></linearGradient></defs>
              <path d="M0,60 L40,50 L80,40 L120,45 L160,30 L200,20 L240,25 L280,10 L320,15 L360,8 L400,12 L400,80 L0,80Z" fill="url(#chartGrad)"/>
              <path d="M0,60 L40,50 L80,40 L120,45 L160,30 L200,20 L240,25 L280,10 L320,15 L360,8 L400,12" fill="none" stroke="#f59e0b" strokeWidth="2" strokeLinecap="round"/>
              <path d="M0,65 L40,60 L80,62 L120,58 L160,55 L200,50 L240,52 L280,48 L320,45 L360,42 L400,40" fill="none" stroke="#3b82f6" strokeWidth="1.5" strokeLinecap="round" strokeDasharray="4,2"/>
            </svg>
          </div>
          <div className="space-y-2">
            {[
              { id: "#10482", cust: "Hartwell Inc.", status: "Completed", amt: "₹3,48,600", color: "text-emerald-400" },
              { id: "#10481", cust: "Vance & Sons", status: "Pending", amt: "₹1,53,550", color: "text-amber-400" },
              { id: "#10480", cust: "Kline Partners", status: "Processing", amt: "₹7,80,200", color: "text-blue-400" },
            ].map((r) => (
              <div key={r.id} className="flex items-center justify-between px-4 py-2.5 rounded-xl bg-white/[0.03] border border-white/5">
                <div className="flex items-center gap-3">
                  <div className="w-7 h-7 rounded-lg bg-white/5 flex items-center justify-center text-xs font-mono text-white/40">{r.id.slice(1,3)}</div>
                  <div><div className="text-xs font-semibold">{r.cust}</div><div className={`text-[10px] ${r.color}`}>{r.status}</div></div>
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
      <div className="flex items-center justify-between px-6 py-3 border-b border-gray-200 bg-gray-50">
        <span className="font-bold text-blue-700 text-base">SOFTFLOW INC.</span>
        <div className="flex gap-5 text-xs text-gray-600"><span>Home</span><span>Features</span><span>Pricing</span><span>About</span><span>Contact</span></div>
        <button className="bg-blue-600 text-white px-3 py-1.5 rounded text-xs font-semibold">Free Trial</button>
      </div>
      <div className="flex gap-6 p-6">
        <div className="flex-1">
          <h1 className="text-xl font-bold text-gray-900 mb-3 leading-tight">The Best All-In-One Software Solution<br/>For Your Business Needs</h1>
          <p className="text-xs text-gray-600 leading-relaxed mb-4">SoftFlow is a powerful business management platform that provides you with all the tools you need to manage your company effectively. Our software includes features for project management, customer relationship management, invoicing, time tracking, and much more. With SoftFlow, you can streamline your workflow and increase productivity.</p>
          <p className="text-xs text-gray-600 leading-relaxed mb-4">Whether you are a small business owner or a large enterprise, SoftFlow has the right plan for you. Our scalable solution grows with your business and ensures that you always have access to the latest features.</p>
          <div className="flex gap-3"><button className="bg-blue-600 text-white px-4 py-2 rounded text-xs font-semibold">Start Free Trial</button><button className="border border-gray-400 text-gray-600 px-4 py-2 rounded text-xs">Watch Demo Video</button></div>
          <p className="text-[10px] text-gray-400 mt-2">No credit card required. 30-day free trial. Cancel anytime.</p>
        </div>
        <div className="w-52 flex-shrink-0 bg-gray-200 border border-gray-300 rounded flex items-center justify-center"><span className="text-gray-400 text-xs text-center px-3">[ Product Screenshot ]<br/>800×600</span></div>
      </div>
      <div className="px-6 pb-4">
        <h2 className="font-bold text-sm mb-3 text-gray-800">Key Features</h2>
        <div className="grid grid-cols-3 gap-3">
          {["Project Management","CRM Integration","Invoice & Billing","Time Tracking","Team Collaboration","Analytics Reports"].map((f) => (
            <div key={f} className="border border-gray-200 rounded p-2.5 text-xs text-gray-600 flex items-start gap-2"><span className="text-blue-500 mt-0.5">✓</span>{f}</div>
          ))}
        </div>
      </div>
    </div>
  );
}

function LandingAfter() {
  return (
    <div className="w-full h-full bg-[#05050f] overflow-hidden text-white">
      <div className="flex items-center justify-between px-6 py-3.5 border-b border-white/5">
        <div className="flex items-center gap-2">
          <div className="w-7 h-7 rounded-lg bg-gradient-to-br from-amber-400 to-orange-500 flex items-center justify-center font-bold text-black text-xs">S</div>
          <span className="font-bold text-sm">Softflow</span>
        </div>
        <div className="flex gap-6 text-xs text-white/50"><span>Features</span><span>Pricing</span><span>Docs</span><span>Blog</span></div>
        <div className="flex gap-2"><button className="px-3 py-1.5 rounded-lg text-xs text-white/60">Sign in</button><button className="px-3 py-1.5 rounded-lg bg-amber-500 text-black text-xs font-bold">Start free →</button></div>
      </div>
      <div className="relative px-8 pt-10 pb-6 overflow-hidden">
        <div className="absolute top-0 left-1/2 -translate-x-1/2 w-96 h-40 bg-amber-500/10 blur-3xl rounded-full" />
        <div className="relative">
          <div className="inline-flex items-center gap-1.5 px-2.5 py-1 rounded-full border border-amber-500/30 bg-amber-500/10 text-amber-400 text-[10px] font-semibold mb-4"><span className="w-1.5 h-1.5 rounded-full bg-amber-400 animate-pulse" />Now in v3.0 — AI-powered workflows</div>
          <h1 className="font-serif text-3xl font-bold leading-tight mb-3 max-w-xl">Ship faster.<br/><span className="text-transparent bg-clip-text bg-gradient-to-r from-amber-400 to-orange-400">Worry less.</span></h1>
          <p className="text-sm text-white/50 leading-relaxed mb-5 max-w-sm">The operating system for modern teams. Projects, clients, invoices, and analytics — one place, zero spreadsheets.</p>
          <div className="flex gap-3 mb-6"><button className="px-4 py-2.5 rounded-xl bg-amber-500 text-black text-xs font-bold shadow-xl shadow-amber-500/25">Get started free →</button><button className="px-4 py-2.5 rounded-xl border border-white/10 text-xs text-white/60">▶ Watch 2-min demo</button></div>
          <div className="flex items-center gap-3">
            <div className="flex -space-x-1.5">{["bg-blue-500","bg-purple-500","bg-emerald-500","bg-rose-500","bg-amber-500"].map((c,i) => <div key={i} className={`w-6 h-6 rounded-full ${c} border-2 border-[#05050f]`} />)}</div>
            <span className="text-[10px] text-white/40">Trusted by <strong className="text-white/70">4,200+</strong> teams worldwide</span>
          </div>
        </div>
      </div>
      <div className="px-8 flex flex-wrap gap-2">{["Project tracking","AI summaries","Invoice automation","Team chat","Time reports","Client portal"].map((f) => <div key={f} className="px-3 py-1.5 rounded-xl border border-white/10 bg-white/[0.03] text-[10px] text-white/50">{f}</div>)}</div>
    </div>
  );
}

function EcommerceBefore() {
  return (
    <div className="w-full h-full bg-white overflow-hidden font-sans text-[12px]">
      <div className="bg-gray-800 text-white px-4 py-2 flex items-center justify-between">
        <span className="font-bold text-sm text-yellow-400">MEGA SHOP</span>
        <input placeholder="Search products..." className="bg-white text-gray-800 px-2 py-1 rounded text-xs w-40" readOnly />
        <div className="flex gap-4 text-xs"><span>My Account</span><span>Cart (2)</span></div>
      </div>
      <div className="bg-gray-600 text-white text-xs px-4 py-1 flex gap-6"><span>Electronics</span><span>Clothing</span><span>Home & Garden</span><span>Sports</span><span>Books</span></div>
      <div className="px-4 py-1.5 text-[10px] text-gray-500 border-b border-gray-200">Home &gt; Electronics &gt; Headphones &gt; Wireless</div>
      <div className="flex gap-4 p-4">
        <div className="flex-shrink-0">
          <div className="w-36 h-36 bg-gray-200 border border-gray-300 rounded flex items-center justify-center text-gray-400 text-xs text-center px-2">[Product Image<br/>360×360]</div>
          <div className="flex gap-1 mt-2">{[1,2,3,4].map(n => <div key={n} className="w-8 h-8 bg-gray-100 border border-gray-300 rounded flex items-center justify-center text-[9px] text-gray-400">img{n}</div>)}</div>
        </div>
        <div className="flex-1">
          <h1 className="text-base font-bold text-gray-900 mb-1">ProSound X3 Wireless Headphones - Noise Cancelling - Black Color - 40Hr Battery</h1>
          <div className="flex items-center gap-2 mb-1"><div className="flex gap-0.5 text-yellow-400 text-xs">★★★★☆</div><span className="text-blue-600 underline text-xs">847 customer reviews</span></div>
          <div className="border-t border-gray-200 py-2"><span className="text-xs text-gray-500 line-through">₹24,899</span><span className="text-2xl font-bold text-red-600 ml-2">₹15,687</span><span className="text-xs bg-red-100 text-red-600 px-1 ml-2 rounded">You Save: ₹9,212 (37%)</span></div>
          <div className="text-xs text-green-600 mb-2">✓ In Stock — Ships within 2-3 business days</div>
          <div className="flex gap-2 mb-3"><select className="border border-gray-300 rounded px-2 py-1 text-xs"><option>Qty: 1</option></select><button className="bg-yellow-400 px-4 py-1.5 rounded text-xs font-bold text-gray-900">Add to Cart</button><button className="bg-orange-500 px-4 py-1.5 rounded text-xs font-bold text-white">Buy Now</button></div>
          <div className="text-[10px] text-gray-500 space-y-0.5"><p>• Ships from and sold by MegaShop LLC</p><p>• FREE Standard Shipping on orders over ₹2,900</p><p>• Return within 30 days</p><p>• Product warranty: 1 year manufacturer</p></div>
        </div>
      </div>
    </div>
  );
}

function EcommerceAfter() {
  return (
    <div className="w-full h-full bg-[#0c0c12] overflow-hidden text-white flex flex-col">
      <div className="flex items-center justify-between px-6 py-3.5 border-b border-white/5 flex-shrink-0">
        <span className="font-bold tracking-tight">sound.</span>
        <div className="flex gap-5 text-xs text-white/40"><span>Shop</span><span>Studio</span><span>About</span></div>
        <div className="flex items-center gap-3 text-xs text-white/50"><span>🔍</span><span>🛍 2</span></div>
      </div>
      <div className="flex-1 flex overflow-hidden">
        <div className="flex-1 relative overflow-hidden bg-gradient-to-br from-[#1a1025] to-[#0c0c12] flex items-center justify-center">
          <div className="absolute inset-0 bg-gradient-to-br from-purple-600/10 via-transparent to-blue-600/10" />
          <div className="relative text-center">
            <div className="w-48 h-48 rounded-full bg-gradient-to-br from-purple-500/20 to-blue-500/20 flex items-center justify-center mx-auto mb-4 border border-white/10">
              <div className="w-32 h-32 rounded-full bg-gradient-to-br from-gray-800 to-gray-900 border border-white/20 flex items-center justify-center shadow-2xl"><span className="text-5xl">🎧</span></div>
            </div>
            <div className="flex gap-2 justify-center mt-3">{["bg-gray-800","bg-white","bg-rose-500"].map((c,i) => <div key={i} className={`w-5 h-5 rounded-full ${c} border-2 border-white/20`} />)}</div>
          </div>
        </div>
        <div className="w-56 flex-shrink-0 p-6 flex flex-col justify-between border-l border-white/5">
          <div>
            <div className="flex items-center gap-1 mb-1">{[...Array(5)].map((_,i) => <span key={i} className={`text-[10px] ${i<4?"text-amber-400":"text-white/20"}`}>★</span>)}<span className="text-[10px] text-white/30 ml-1">847 reviews</span></div>
            <h2 className="font-serif text-xl font-bold leading-tight mb-1">ProSound X3</h2>
            <p className="text-xs text-white/40 mb-4">Wireless Noise-Cancelling · 40hr battery</p>
            <div className="space-y-2.5 mb-5">
              {[{ icon: "🔇", label: "ANC Pro", desc: "Industry-leading silence" },{ icon: "🔋", label: "40hr battery", desc: "All-day + overnight" },{ icon: "📱", label: "Multi-device", desc: "Connect 3 at once" }].map((f) => (
                <div key={f.label} className="flex items-center gap-2.5">
                  <div className="w-7 h-7 rounded-lg bg-white/5 flex items-center justify-center text-sm">{f.icon}</div>
                  <div><p className="text-xs font-semibold">{f.label}</p><p className="text-[10px] text-white/40">{f.desc}</p></div>
                </div>
              ))}
            </div>
          </div>
          <div>
            <div className="flex items-baseline gap-2 mb-3"><span className="font-serif text-2xl font-bold">₹15,687</span><span className="text-xs text-white/30 line-through">₹24,899</span><span className="text-[10px] px-1.5 py-0.5 rounded-full bg-emerald-500/20 text-emerald-400 font-semibold">37% off</span></div>
            <button className="w-full py-2.5 rounded-xl bg-white text-black text-xs font-bold mb-2">Add to cart</button>
            <button className="w-full py-2 rounded-xl border border-white/10 text-xs text-white/60">Save for later ♡</button>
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
      <div className="bg-[#2C7BE5] text-white px-4 py-2 flex items-center justify-between">
        <span className="font-bold text-sm">MyBank</span><span className="text-xs">Online Banking</span><span className="text-xs">👤 Profile</span>
      </div>
      <div className="bg-white px-4 py-3 border-b border-gray-200">
        <p className="text-[10px] text-gray-500 mb-0.5">Account Balance (Checking •••4521)</p>
        <p className="text-2xl font-bold text-gray-900 mb-0.5">₹10,33,423</p>
        <p className="text-[10px] text-gray-400">Available: ₹9,29,600 &nbsp;|&nbsp; Pending: ₹1,03,823</p>
      </div>
      <div className="bg-white mt-2 px-4 py-3 border-t border-b border-gray-200">
        <p className="text-[10px] text-gray-500 font-semibold mb-2 uppercase">Quick Actions</p>
        <div className="flex gap-3">{["Transfer","Pay Bill","Deposit","ATM Locator"].map((a) => <div key={a} className="flex flex-col items-center gap-1"><div className="w-10 h-10 rounded-full bg-[#2C7BE5] flex items-center justify-center text-white text-xs font-bold">{a[0]}</div><span className="text-[9px] text-gray-600 text-center leading-tight w-12">{a}</span></div>)}</div>
      </div>
      <div className="bg-white mt-2 border-t border-b border-gray-200">
        <div className="px-4 py-2 border-b border-gray-100 flex items-center justify-between"><p className="text-[10px] font-semibold text-gray-600 uppercase">Recent Transactions</p><span className="text-[10px] text-blue-600">View All</span></div>
        {[{ name: "Amazon.com", date: "Mar 14", amt: "-₹3,983", cat: "Shopping" },{ name: "Direct Deposit", date: "Mar 13", amt: "+₹2,07,500", cat: "Income" },{ name: "Starbucks", date: "Mar 12", amt: "-₹560", cat: "Food & Drink" },{ name: "Netflix", date: "Mar 11", amt: "-₹1,327", cat: "Entertainment" }].map((t) => (
          <div key={t.name} className="flex items-center justify-between px-4 py-2.5 border-b border-gray-100 last:border-0">
            <div className="flex items-center gap-2.5"><div className="w-8 h-8 rounded-full bg-gray-200 flex items-center justify-center text-xs text-gray-500">{t.name[0]}</div><div><p className="text-xs font-medium text-gray-800">{t.name}</p><p className="text-[9px] text-gray-400">{t.cat} · {t.date}</p></div></div>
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
      <div className="flex items-center justify-between px-5 pt-4 pb-2"><div><p className="text-[10px] text-white/40">Good morning,</p><p className="text-sm font-bold">Alex Chen</p></div><div className="w-8 h-8 rounded-xl bg-gradient-to-br from-purple-500 to-blue-500 flex items-center justify-center text-xs font-bold">AC</div></div>
      <div className="mx-4 mb-4 p-5 rounded-2xl bg-gradient-to-br from-[#7c3aed] to-[#2563eb] relative overflow-hidden">
        <div className="absolute top-0 right-0 w-24 h-24 rounded-full bg-white/5 -translate-y-8 translate-x-8" /><div className="absolute bottom-0 left-10 w-16 h-16 rounded-full bg-white/5 translate-y-6" />
        <p className="text-[10px] text-white/60 mb-1">Total balance</p><p className="text-3xl font-bold mb-3">₹10,33,423</p>
        <div className="flex items-center gap-2"><span className="text-[10px] text-white/60">••••  ••••  ••••  4521</span><span className="ml-auto text-[10px] text-white/60">Checking</span></div>
      </div>
      <div className="flex justify-around px-4 mb-5">{[{ icon: "↗", label: "Send" },{ icon: "↙", label: "Request" },{ icon: "🏦", label: "Pay" },{ icon: "…", label: "More" }].map((a) => <div key={a.label} className="flex flex-col items-center gap-1.5"><div className="w-11 h-11 rounded-2xl bg-white/8 border border-white/10 flex items-center justify-center text-base">{a.icon}</div><span className="text-[10px] text-white/50">{a.label}</span></div>)}</div>
      <div className="px-4">
        <div className="flex items-center justify-between mb-3"><p className="text-xs font-semibold">Recent activity</p><span className="text-[10px] text-purple-400">See all</span></div>
        <div className="space-y-2">{[{ name: "Amazon", icon: "🛍", amt: "-₹3,983", sub: "Shopping · Today", c: "bg-blue-500/20" },{ name: "Payroll", icon: "💼", amt: "+₹2,07,500", sub: "Income · Yesterday", c: "bg-emerald-500/20", pos: true },{ name: "Starbucks", icon: "☕", amt: "-₹560", sub: "Food · Mar 12", c: "bg-orange-500/20" },{ name: "Netflix", icon: "🎬", amt: "-₹1,327", sub: "Streaming · Mar 11", c: "bg-red-500/20" }].map((t) => (
          <div key={t.name} className="flex items-center justify-between p-3 rounded-xl bg-white/[0.04] border border-white/5">
            <div className="flex items-center gap-3"><div className={`w-9 h-9 rounded-xl ${t.c} flex items-center justify-center text-base`}>{t.icon}</div><div><p className="text-xs font-semibold">{t.name}</p><p className="text-[10px] text-white/40">{t.sub}</p></div></div>
            <span className={`text-xs font-bold ${(t as {pos?: boolean}).pos ? "text-emerald-400" : "text-white/80"}`}>{t.amt}</span>
          </div>
        ))}</div>
      </div>
    </div>
  );
}

function FinTechBefore() {
  return (
    <div className="w-full h-full bg-[#0a0a10] overflow-hidden font-mono text-[10px] text-green-400/80">
      <div className="bg-[#050508] px-3 py-2 flex items-center justify-between border-b border-green-400/10 flex-shrink-0">
        <span className="text-green-400 font-bold text-xs">▶ TradeTerminal v4.2.1 — LIVE</span>
        <div className="flex gap-4 text-[9px] text-green-400/50"><span>PORTFOLIO</span><span>ORDERS</span><span>ALERTS (12)</span><span>SETTINGS</span></div>
        <span className="text-[9px] text-green-400 animate-pulse">● CONNECTED</span>
      </div>
      <div className="grid grid-cols-6 gap-px p-2 bg-green-400/5">
        {["BTC/USD","ETH/USD","SOL/USD","AAPL","TSLA","NVDA"].map((sym, i) => (
          <div key={sym} className="bg-[#0a0a10] border border-green-400/10 p-1.5">
            <div className="text-green-400/50 text-[9px]">{sym}</div>
            <div className="text-green-400 font-bold text-[10px]">{["₹36.5L","₹1.85L","₹12.25K","₹14,820","₹16,900","₹89,750"][i]}</div>
            <div className={`text-[9px] ${i%2===0?"text-red-400":"text-green-500"}`}>{["-2.34%","+1.12%","-5.21%","+0.89%","-3.44%","+4.21%"][i]}</div>
          </div>
        ))}
      </div>
      <div className="mx-2 mt-1 border border-green-400/10">
        <div className="bg-[#050508] px-2 py-1 text-[9px] text-green-400/40 border-b border-green-400/10">PORTFOLIO HOLDINGS — ACCOUNT: ACC-829411-X — MARGIN: ₹4.2L AVAILABLE</div>
        <table className="w-full">
          <thead><tr className="border-b border-green-400/10">{["SYM","QTY","AVG","CURR","P&L","%CHG","MKT VAL"].map(h => <th key={h} className="px-1.5 py-1 text-left text-green-400/30 font-mono text-[9px]">{h}</th>)}</tr></thead>
          <tbody>
            {[["BTC","0.52","₹34.2L","₹36.5L","₹+1.17L","+3.42%","₹18.9L"],["ETH","2.10","₹1.76L","₹1.85L","₹+18.9K","+1.07%","₹3.88L"],["SOL","15","₹14.8K","₹12.25K","₹-37.5K","-16.9%","₹1.84L"],["AAPL","10","₹14.1K","₹14.82K","₹+7.2K","+5.1%","₹1.48L"]].map((row, i) => (
              <tr key={i} className="border-b border-green-400/5">{row.map((cell, j) => <td key={j} className={`px-1.5 py-1 text-[9px] ${j===4||j===5 ? cell.includes("-") ? "text-red-400" : "text-green-400" : "text-green-400/60"}`}>{cell}</td>)}</tr>
            ))}
          </tbody>
        </table>
      </div>
      <div className="mx-2 mt-1 text-[8px] text-green-400/30 border border-green-400/10 p-1.5">
        <div>ALERT: SL triggered for TSLA @ ₹164.2 | NVDA earnings tonight — high IV | BTC funding rate: +0.01% | ETH gas: 23 gwei | FOMC minutes 14:00 EST</div>
      </div>
    </div>
  );
}

function FinTechAfter() {
  return (
    <div className="w-full h-full bg-[#060d1a] overflow-hidden text-white">
      <div className="flex items-center justify-between px-5 py-3.5 border-b border-white/5 flex-shrink-0">
        <div className="flex items-center gap-2"><div className="w-7 h-7 rounded-xl bg-gradient-to-br from-blue-400 to-indigo-600 flex items-center justify-center font-bold text-xs">V</div><span className="font-bold text-sm">Vault</span></div>
        <div className="flex gap-4 text-xs text-white/40"><span className="text-white font-medium">Portfolio</span><span>Markets</span><span>History</span></div>
        <div className="w-8 h-8 rounded-xl bg-blue-500/20 flex items-center justify-center text-xs font-bold text-blue-400">AK</div>
      </div>
      <div className="px-5 pt-5 pb-3">
        <p className="text-xs text-white/40 mb-1">Total Portfolio Value</p>
        <div className="flex items-end gap-3 mb-0.5"><span className="text-3xl font-bold">₹89,42,350</span><span className="text-sm text-emerald-400 font-semibold mb-0.5">+₹4,21,800 (4.95%)</span></div>
        <p className="text-[10px] text-white/30">Live prices · Updated 2s ago</p>
      </div>
      <div className="mx-5 mb-4 h-14 relative">
        <svg viewBox="0 0 400 56" className="w-full h-full">
          <defs><linearGradient id="vaultGrad" x1="0" y1="0" x2="0" y2="1"><stop offset="0%" stopColor="#3b82f6" stopOpacity="0.3"/><stop offset="100%" stopColor="#3b82f6" stopOpacity="0"/></linearGradient></defs>
          <path d="M0,45 L40,42 L80,38 L120,35 L160,30 L200,28 L240,22 L280,18 L320,20 L360,12 L400,8 L400,56 L0,56Z" fill="url(#vaultGrad)"/>
          <path d="M0,45 L40,42 L80,38 L120,35 L160,30 L200,28 L240,22 L280,18 L320,20 L360,12 L400,8" fill="none" stroke="#3b82f6" strokeWidth="2"/>
        </svg>
      </div>
      <div className="px-5 space-y-2.5">
        {[
          { sym: "BTC", name: "Bitcoin", pct: 42, value: "₹37.6L", change: "-2.3%", neg: true, color: "bg-orange-500" },
          { sym: "ETH", name: "Ethereum", pct: 28, value: "₹25.0L", change: "+1.1%", neg: false, color: "bg-blue-500" },
          { sym: "AAPL", name: "Apple Inc.", pct: 18, value: "₹16.1L", change: "+0.9%", neg: false, color: "bg-gray-400" },
          { sym: "SOL", name: "Solana", pct: 12, value: "₹10.7L", change: "-5.2%", neg: true, color: "bg-purple-500" },
        ].map((h) => (
          <div key={h.sym} className="flex items-center gap-3">
            <div className={`w-7 h-7 rounded-xl ${h.color} flex items-center justify-center text-[9px] font-black text-white flex-shrink-0`}>{h.sym.slice(0,2)}</div>
            <div className="flex-1 min-w-0">
              <div className="flex items-center justify-between mb-0.5"><span className="text-xs font-semibold">{h.name}</span><span className="text-xs font-bold">{h.value}</span></div>
              <div className="h-1 rounded-full bg-white/5 overflow-hidden"><div className={`h-full ${h.color} rounded-full opacity-60`} style={{ width: `${h.pct}%` }} /></div>
            </div>
            <span className={`text-[10px] font-semibold w-10 text-right flex-shrink-0 ${h.neg ? "text-red-400" : "text-emerald-400"}`}>{h.change}</span>
          </div>
        ))}
      </div>
    </div>
  );
}

function HRBefore() {
  return (
    <div className="w-full h-full bg-white overflow-hidden font-sans text-[12px]">
      <div className="bg-[#1f4d7a] text-white px-4 py-3 flex items-center justify-between flex-shrink-0">
        <span className="font-bold text-sm">GlobalCorp HR Portal — Employee Self-Service</span>
        <span className="text-xs text-white/70">Welcome, Priya S. | <u>Logout</u></span>
      </div>
      <div className="bg-[#e8e8e8] px-4 py-1 text-xs flex gap-4 border-b border-gray-300 flex-shrink-0">
        <span className="font-semibold border-b-2 border-[#1f4d7a] pb-1">Onboarding</span><span>Leave</span><span>Payroll</span><span>Benefits</span><span>Help</span>
      </div>
      <div className="p-4 overflow-hidden">
        <p className="text-[10px] text-red-600 bg-red-50 border border-red-200 rounded p-2 mb-3">⚠ You have 5 pending actions required before your start date (Mar 21, 2025). Please complete all sections.</p>
        <h2 className="font-bold text-sm text-gray-800 mb-3">New Employee Onboarding Form (Form HR-2024-NE-001)</h2>
        <div className="space-y-1.5">
          {["Section 1: Personal Information","Section 2: Emergency Contacts","Section 3: Tax & Withholding (W-4)","Section 4: Direct Deposit Setup","Section 5: Benefits Enrollment","Section 6: IT Equipment Request","Section 7: Policy Acknowledgements"].map((s, i) => (
            <div key={s} className="border border-gray-300 rounded p-2 flex items-center justify-between">
              <span className={`text-xs ${i < 2 ? "text-green-700 font-semibold" : "text-gray-600"}`}>{i < 2 ? "✓ " : "○ "}{s}</span>
              <button className={`text-xs px-2 py-0.5 rounded ${i < 2 ? "bg-gray-100 text-gray-400" : "bg-blue-600 text-white"}`}>{i < 2 ? "Done" : "Start"}</button>
            </div>
          ))}
        </div>
        <p className="text-[10px] text-gray-400 mt-3">* All sections must be completed 5 business days before your start date. Contact HR at ext. 4400 for assistance.</p>
      </div>
    </div>
  );
}

function HRAfter() {
  return (
    <div className="w-full h-full bg-[#07080f] overflow-hidden text-white flex flex-col">
      <div className="flex items-center justify-between px-5 py-4 border-b border-white/5 flex-shrink-0">
        <div className="flex items-center gap-2.5">
          <div className="w-8 h-8 rounded-xl bg-gradient-to-br from-emerald-400 to-teal-600 flex items-center justify-center font-bold text-sm text-black">P</div>
          <div><p className="text-xs font-semibold">Hey, Priya! 👋</p><p className="text-[10px] text-white/40">Start date: March 21, 2025</p></div>
        </div>
        <div className="text-right"><p className="text-[10px] text-white/40 mb-0.5">Onboarding progress</p><p className="text-xs font-bold text-emerald-400">2 of 7 complete</p></div>
      </div>
      <div className="px-5 pt-4 pb-2 flex-shrink-0">
        <div className="flex items-center justify-between mb-1.5"><span className="text-[10px] text-white/40">Overall progress</span><span className="text-[10px] font-semibold text-emerald-400">28%</span></div>
        <div className="h-1.5 rounded-full bg-white/5 overflow-hidden"><div className="h-full bg-gradient-to-r from-emerald-500 to-teal-400 rounded-full" style={{ width: "28%" }} /></div>
      </div>
      <div className="flex-1 overflow-hidden px-5 pb-4 space-y-2">
        {[
          { icon: "👤", title: "Personal info", desc: "Name, address, emergency contacts", done: true },
          { icon: "🏦", title: "Payroll setup", desc: "Tax forms and direct deposit", done: true },
          { icon: "📋", title: "Benefits selection", desc: "Health, dental, 401k options", active: true, done: false },
          { icon: "💻", title: "Equipment request", desc: "MacBook, peripherals, desk setup", done: false },
          { icon: "📜", title: "Policy acknowledgements", desc: "Code of conduct and NDAs", done: false },
          { icon: "🎯", title: "Role & goals", desc: "90-day plan with your manager", done: false },
          { icon: "🎉", title: "All done!", desc: "You're ready to start!", done: false },
        ].map((step, i) => (
          <div key={i} className={`flex items-center gap-3 p-3 rounded-xl ${step.done ? "bg-emerald-500/10 border border-emerald-500/20" : (step as {active?: boolean}).active ? "bg-white/[0.06] border border-amber-500/40" : "bg-white/[0.02] border border-white/5"}`}>
            <div className={`w-8 h-8 rounded-xl flex items-center justify-center text-sm flex-shrink-0 ${step.done ? "bg-emerald-500/20 text-emerald-400" : (step as {active?: boolean}).active ? "bg-amber-500/20" : "bg-white/5"}`}>{step.done ? "✓" : step.icon}</div>
            <div className="flex-1 min-w-0"><p className={`text-xs font-semibold ${step.done ? "text-emerald-400" : (step as {active?: boolean}).active ? "text-white" : "text-white/40"}`}>{step.title}</p><p className="text-[10px] text-white/25 truncate">{step.desc}</p></div>
            {(step as {active?: boolean}).active && <div className="w-2 h-2 rounded-full bg-amber-400 animate-pulse flex-shrink-0" />}
          </div>
        ))}
      </div>
    </div>
  );
}

// ─── Metric Card ──────────────────────────────────────────────────────────────

function MetricCard({ label, before, after, change, positive }: { label: string; before: string; after: string; change: string; positive: boolean }) {
  return (
    <div className="flex-1 min-w-0 rounded-xl border border-border bg-secondary/40 p-3.5">
      <p className="text-[10px] font-semibold uppercase tracking-widest text-muted-foreground mb-2">{label}</p>
      <div className="flex items-center gap-1.5 mb-2 flex-wrap">
        <span className="text-sm font-bold text-muted-foreground line-through decoration-1">{before}</span>
        <ChevronRight size={12} className="text-muted-foreground/40 flex-shrink-0" />
        <span className="text-sm font-bold text-foreground">{after}</span>
      </div>
      <div className={`inline-flex items-center gap-1 px-2 py-0.5 rounded-full text-[10px] font-bold ${positive ? "bg-emerald-500/15 text-emerald-400" : "bg-red-500/15 text-red-400"}`}>
        {positive ? "▲" : "▼"} {change}
      </div>
    </div>
  );
}

// ─── Data ─────────────────────────────────────────────────────────────────────

interface Metric { label: string; before: string; after: string; change: string; positive: boolean; }
interface Transformation {
  id: string; title: string; category: string; categoryColor: string;
  description: string; problem: string; solution: string; timeline: string;
  metrics: Metric[];
  before: React.ReactNode; after: React.ReactNode;
}

const transformations: Transformation[] = [
  {
    id: "dashboard", title: "Analytics Dashboard", category: "Web App", categoryColor: "bg-blue-500/15 text-blue-400 border-blue-500/30",
    description: "A legacy management portal rebuilt from scratch. Dense tables and grey corporate UI replaced with a dark-mode dashboard that surfaces insights at a glance.",
    problem: "Users spent 4+ hours per day hunting through nested menus and raw tables to answer basic questions.",
    solution: "Rebuilt with a data-first hierarchy — the most important metric is always visible without a single click.",
    timeline: "10 weeks",
    metrics: [
      { label: "Time to Insight", before: "4 hr", after: "12 min", change: "95% faster", positive: true },
      { label: "Onboarding Time", before: "4 hr", after: "45 min", change: "−81%", positive: true },
      { label: "NPS Score", before: "21", after: "74", change: "+253%", positive: true },
    ],
    before: <DashboardBefore />, after: <DashboardAfter />,
  },
  {
    id: "landing", title: "SaaS Landing Page", category: "Marketing Site", categoryColor: "bg-purple-500/15 text-purple-400 border-purple-500/30",
    description: "A wall-of-text product page transformed into a conversion-optimised landing with a compelling hero, social proof, and a clear path to sign-up.",
    problem: "Dense paragraphs and a generic hero meant most visitors left before understanding what the product actually did.",
    solution: "Rewritten with a single sharp value prop, social proof above the fold, and one primary CTA that eliminates decision fatigue.",
    timeline: "4 weeks",
    metrics: [
      { label: "Conversion Rate", before: "1.2%", after: "4.8%", change: "+300%", positive: true },
      { label: "Bounce Rate", before: "68%", after: "40%", change: "−41%", positive: true },
      { label: "Trial Signups", before: "1×", after: "3.1×", change: "+210%", positive: true },
    ],
    before: <LandingBefore />, after: <LandingAfter />,
  },
  {
    id: "ecommerce", title: "E-Commerce Product Page", category: "E-Commerce", categoryColor: "bg-emerald-500/15 text-emerald-400 border-emerald-500/30",
    description: "A cluttered product listing with too many competing elements rebuilt around a single visual focal point. Every detail drives toward one action.",
    problem: "Seven competing CTAs, a below-the-fold product image, and distracting category navigation killed purchase intent instantly.",
    solution: "Product image leads, a single prominent CTA owns the page, and all surrounding content reinforces the purchase — not distract from it.",
    timeline: "6 weeks",
    metrics: [
      { label: "Add-to-Cart Rate", before: "4.2%", after: "8.1%", change: "+92%", positive: true },
      { label: "Session Depth", before: "2.1 pg", after: "4.5 pg", change: "+114%", positive: true },
      { label: "Mobile Conversion", before: "1.4%", after: "3.4%", change: "+143%", positive: true },
    ],
    before: <EcommerceBefore />, after: <EcommerceAfter />,
  },
  {
    id: "banking", title: "Mobile Banking App", category: "Mobile App", categoryColor: "bg-zinc-500/15 text-zinc-400 border-zinc-500/30",
    description: "An outdated online banking UI rebuilt as a native-feeling mobile experience. Dense lists became spacious cards, and key actions moved to thumb-reach.",
    problem: "Users required 7+ taps for common tasks. The 2.8-star rating reflected daily frustration with tiny touch targets and buried features.",
    solution: "Core actions brought to thumb-reach within 2 taps. Balance card replaced a wall of numbers. Transactions scannable in under 3 seconds.",
    timeline: "14 weeks",
    metrics: [
      { label: "Daily Active Use", before: "1.0×", after: "2.1×", change: "+110%", positive: true },
      { label: "Support Tickets", before: "240/mo", after: "108/mo", change: "−55%", positive: true },
      { label: "App Store Rating", before: "2.8 ★", after: "4.7 ★", change: "+68%", positive: true },
    ],
    before: <MobileAppBefore />, after: <MobileAppAfter />,
  },
  {
    id: "fintech", title: "FinTech Portfolio Tracker", category: "FinTech", categoryColor: "bg-cyan-500/15 text-cyan-400 border-cyan-500/30",
    description: "A raw trading terminal that overwhelmed retail investors with data rebuilt into a clear, beautiful portfolio dashboard that drives confident decisions.",
    problem: "The terminal displayed every available data point simultaneously. New users gave up in under 2 minutes; even experienced users struggled to find their own P&L.",
    solution: "Portfolio value leads. Individual holdings use visual allocation bars. Only actionable data is shown — everything else is one tap away.",
    timeline: "8 weeks",
    metrics: [
      { label: "Time to Assess P&L", before: "18 min", after: "2 min", change: "−89%", positive: true },
      { label: "30-Day Retention", before: "34%", after: "81%", change: "+138%", positive: true },
      { label: "AUM per User", before: "₹12L", after: "₹29L", change: "+142%", positive: true },
    ],
    before: <FinTechBefore />, after: <FinTechAfter />,
  },
  {
    id: "hr", title: "HR Onboarding Portal", category: "HR & Ops", categoryColor: "bg-rose-500/15 text-rose-400 border-rose-500/30",
    description: "A form-heavy HR portal rebuilt as a guided, step-by-step onboarding experience that new hires actually complete — fully, and on time.",
    problem: "59% of new hires arrived on day one with incomplete paperwork. The portal's 7-section form offered no guidance, no progress, and no incentive to finish.",
    solution: "Redesigned as a progress-driven journey with clear steps, visual progress, and instant feedback. HR follow-up calls dropped to near zero.",
    timeline: "5 weeks",
    metrics: [
      { label: "Completion Rate", before: "41%", after: "94%", change: "+129%", positive: true },
      { label: "Avg Time to Complete", before: "3.2 hr", after: "22 min", change: "−89%", positive: true },
      { label: "HR Support Tickets", before: "380/mo", after: "45/mo", change: "−88%", positive: true },
    ],
    before: <HRBefore />, after: <HRAfter />,
  },
];

const CATEGORIES = ["All", "Web App", "Mobile App", "E-Commerce", "Marketing Site", "FinTech", "HR & Ops"];

// ─── Page ─────────────────────────────────────────────────────────────────────

export default function Transformations() {
  const [activeCategory, setActiveCategory] = useState("All");

  const filtered = activeCategory === "All"
    ? transformations
    : transformations.filter((t) => t.category === activeCategory);

  return (
    <div className="min-h-screen bg-background">
      <Seo
        title="Before & After"
        description="Real design transformations — before and after screenshots of products we redesigned for better usability, performance, and conversion rates."
        path="/transformations"
        jsonLd={makeBreadcrumb([{ name: "Before & After", href: "/transformations" }])}
      />

      {/* Hero */}
      <section className="pt-32 pb-14 bg-secondary/30 relative overflow-hidden">
        <div className="absolute inset-0 -z-10">
          <div className="absolute top-0 right-1/4 w-96 h-96 rounded-full bg-primary/5 blur-3xl" />
          <div className="absolute bottom-0 left-1/3 w-64 h-64 rounded-full bg-purple-500/5 blur-3xl" />
        </div>
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <motion.div initial="hidden" animate="visible" variants={stagger} className="max-w-3xl mb-12">
            <motion.span variants={fadeUp} className="inline-block text-xs font-semibold uppercase tracking-widest text-primary mb-4">
              Before & After
            </motion.span>
            <motion.h1 variants={fadeUp} className="font-serif text-5xl md:text-6xl font-bold leading-tight mb-6">
              Design that{" "}
              <span className="text-transparent bg-clip-text bg-gradient-to-r from-foreground to-muted-foreground">
                changes outcomes
              </span>
            </motion.h1>
            <motion.p variants={fadeUp} className="text-lg text-muted-foreground leading-relaxed max-w-2xl">
              Drag the slider to see how we transformed real products. Every redesign was driven by a specific problem — and measured against real results.
            </motion.p>
          </motion.div>

          {/* Aggregate stats */}
          <motion.div
            initial={{ opacity: 0, y: 20 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ delay: 0.3, duration: 0.5 }}
            className="grid grid-cols-2 sm:grid-cols-4 gap-4"
          >
            {[
              { label: "Transformations", value: 150, suffix: "+", prefix: "" },
              { label: "Avg metric lift", value: 156, suffix: "%", prefix: "+" },
              { label: "Avg timeline", value: 8, suffix: " wk", prefix: "" },
              { label: "NPS improvement", value: 53, suffix: " pts", prefix: "+" },
            ].map((s) => (
              <div key={s.label} className="p-5 rounded-2xl bg-card border border-border">
                <p className="text-3xl font-serif font-bold text-primary mb-1">
                  <AnimCount to={s.value} suffix={s.suffix} prefix={s.prefix} />
                </p>
                <p className="text-sm text-muted-foreground">{s.label}</p>
              </div>
            ))}
          </motion.div>
        </div>
      </section>

      {/* Category filter */}
      <div className="sticky top-[104px] z-30 bg-background/90 backdrop-blur-md border-b border-border">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="flex gap-1 py-3 overflow-x-auto scrollbar-none">
            {CATEGORIES.map((cat) => (
              <button
                key={cat}
                onClick={() => setActiveCategory(cat)}
                className={`flex-shrink-0 px-4 py-2 rounded-lg text-sm font-medium transition-all ${
                  activeCategory === cat
                    ? "bg-primary text-primary-foreground shadow-sm"
                    : "text-muted-foreground hover:text-foreground hover:bg-secondary"
                }`}
              >
                {cat}
                {cat === "All" && <span className="ml-1.5 text-xs opacity-60">({transformations.length})</span>}
              </button>
            ))}
          </div>
        </div>
      </div>

      {/* Transformations */}
      <section className="py-16">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 space-y-28">
          <AnimatePresence mode="popLayout">
            {filtered.map((t, i) => (
              <motion.div
                key={t.id}
                layout
                initial={{ opacity: 0, y: 32 }}
                animate={{ opacity: 1, y: 0 }}
                exit={{ opacity: 0, y: -16, scale: 0.98 }}
                transition={{ duration: 0.45, ease: "easeOut" as const }}
                whileInView={{ opacity: 1 }}
                viewport={{ once: true, margin: "-60px" }}
                data-testid={`transformation-${t.id}`}
              >
                <div className={`grid grid-cols-1 lg:grid-cols-[1fr_380px] gap-10 items-start ${i % 2 === 1 ? "lg:grid-cols-[380px_1fr]" : ""}`}>

                  {/* Slider */}
                  <div className={i % 2 === 1 ? "lg:order-2" : ""}>
                    <BeforeAfterSlider
                      before={t.before}
                      after={t.after}
                      height="440px"
                      defaultPosition={0.42}
                    />
                  </div>

                  {/* Info panel */}
                  <div className={`flex flex-col ${i % 2 === 1 ? "lg:order-1" : ""}`}>

                    {/* Badges */}
                    <div className="flex items-center gap-2 mb-4 flex-wrap">
                      <span className={`inline-flex items-center px-2.5 py-1 rounded-full text-xs font-semibold border ${t.categoryColor}`}>
                        {t.category}
                      </span>
                      <span className="inline-flex items-center gap-1.5 px-2.5 py-1 rounded-full text-xs font-medium border border-border text-muted-foreground">
                        <Clock size={11} />
                        {t.timeline}
                      </span>
                    </div>

                    <h2 className="font-serif text-3xl font-bold mb-3">{t.title}</h2>
                    <p className="text-muted-foreground leading-relaxed mb-5 text-sm">{t.description}</p>

                    {/* Problem / Solution */}
                    <div className="space-y-2.5 mb-6">
                      <div className="flex gap-3 p-3.5 rounded-xl bg-red-500/8 border border-red-500/20">
                        <span className="text-xs font-bold text-red-400 uppercase tracking-widest mt-0.5 flex-shrink-0 w-16">Problem</span>
                        <p className="text-xs text-muted-foreground leading-relaxed">{t.problem}</p>
                      </div>
                      <div className="flex gap-3 p-3.5 rounded-xl bg-emerald-500/8 border border-emerald-500/20">
                        <span className="text-xs font-bold text-emerald-400 uppercase tracking-widest mt-0.5 flex-shrink-0 w-16">Fix</span>
                        <p className="text-xs text-muted-foreground leading-relaxed">{t.solution}</p>
                      </div>
                    </div>

                    {/* Metric cards */}
                    <div className="mb-2">
                      <p className="text-[10px] font-bold uppercase tracking-widest text-muted-foreground flex items-center gap-1.5 mb-3">
                        <TrendingUp size={11} className="text-primary" />
                        Measured impact
                      </p>
                      <div className="flex gap-2">
                        {t.metrics.map((m) => (
                          <MetricCard key={m.label} {...m} />
                        ))}
                      </div>
                    </div>

                    {/* Divider */}
                    <div className="h-px bg-border my-5" />

                    <Link href="/contact">
                      <motion.button
                        whileHover={{ scale: 1.03, y: -2 }}
                        whileTap={{ scale: 0.97 }}
                        className="inline-flex items-center gap-2 px-6 py-3 rounded-xl bg-primary text-primary-foreground font-semibold shadow-lg hover:shadow-primary/30 transition-all self-start"
                      >
                        Transform your product
                        <ArrowRight size={15} />
                      </motion.button>
                    </Link>
                  </div>
                </div>
              </motion.div>
            ))}
          </AnimatePresence>

          {/* Empty state */}
          {filtered.length === 0 && (
            <motion.div initial={{ opacity: 0 }} animate={{ opacity: 1 }} className="text-center py-20">
              <Minus size={32} className="mx-auto text-muted-foreground/30 mb-4" />
              <p className="text-muted-foreground">No transformations in this category yet.</p>
            </motion.div>
          )}
        </div>
      </section>

      {/* Process teaser */}
      <section className="py-20 bg-secondary/30">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <motion.div
            initial="hidden"
            whileInView="visible"
            viewport={{ once: true }}
            variants={stagger}
          >
            <motion.div variants={fadeUp} className="text-center mb-12">
              <span className="inline-block text-xs font-semibold uppercase tracking-widest text-primary mb-3">Our Method</span>
              <h2 className="font-serif text-3xl md:text-4xl font-bold mb-4">How every transformation starts</h2>
              <p className="text-muted-foreground max-w-xl mx-auto text-sm leading-relaxed">
                Every before on this page was someone's current state. The process is always the same — and it's the reason the after looks the way it does.
              </p>
            </motion.div>
            <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-5 mb-12">
              {[
                { step: "01", title: "Diagnose", desc: "We audit the existing product — heatmaps, recordings, user interviews, analytics. We identify exactly what's failing and why." },
                { step: "02", title: "Define", desc: "One clear problem statement. One clear success metric. Scope is locked before a single pixel is moved." },
                { step: "03", title: "Design & Test", desc: "High-fidelity concepts, rapid prototyping, and real user testing before any code is written." },
                { step: "04", title: "Measure", desc: "A/B test or phased rollout with analytics wired from day one. We measure what we promised to improve." },
              ].map((s) => (
                <motion.div
                  key={s.step}
                  variants={fadeUp}
                  className="p-6 rounded-2xl bg-card border border-border"
                >
                  <span className="font-serif text-4xl font-bold text-primary/20 block mb-3">{s.step}</span>
                  <h3 className="font-serif font-bold text-lg mb-2">{s.title}</h3>
                  <p className="text-sm text-muted-foreground leading-relaxed">{s.desc}</p>
                </motion.div>
              ))}
            </div>

            {/* CTA */}
            <motion.div variants={fadeUp} className="flex flex-col sm:flex-row gap-4 justify-center">
              <Link href="/contact">
                <motion.button
                  whileHover={{ scale: 1.03, y: -2 }}
                  whileTap={{ scale: 0.97 }}
                  className="flex items-center gap-2 px-8 py-3.5 rounded-xl bg-primary text-primary-foreground font-semibold shadow-lg hover:shadow-primary/30 transition-all"
                  data-testid="cta-contact"
                >
                  Start your transformation
                  <ArrowRight size={16} />
                </motion.button>
              </Link>
              <Link href="/portfolio">
                <motion.button
                  whileHover={{ scale: 1.03 }}
                  whileTap={{ scale: 0.97 }}
                  className="flex items-center gap-2 px-8 py-3.5 rounded-xl border border-border font-semibold hover:bg-secondary transition-all"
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
