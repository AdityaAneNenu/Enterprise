import { useState } from "react";
import { motion, AnimatePresence } from "framer-motion";
import { ArrowRight, ExternalLink, SplitSquareHorizontal } from "lucide-react";
import { Link } from "wouter";
import Footer from "@/components/Footer";
import Seo from "@/components/Seo";
import { makeBreadcrumb } from "@/lib/seo-helpers";
import { fadeUp, stagger } from "@/lib/motion";

const categories = ["All", "Web App", "Mobile App", "FinTech", "SaaS", "E-commerce"];

const projects = [
  {
    title: "HealthFlow",
    category: "Web App",
    desc: "A patient management platform serving 200+ clinics across 12 states. Reduced admin time by 40% with smart scheduling and automated billing.",
    tech: ["React", "Node.js", "PostgreSQL", "AWS"],
    gradient: "from-zinc-600 to-zinc-800",
    stats: [{ label: "Clinics", value: "200+" }, { label: "Time saved", value: "40%" }],
  },
  {
    title: "TradeSpark",
    category: "FinTech",
    desc: "Real-time trading dashboard with sub-100ms data updates, portfolio analytics, and risk alerts. Used by 5,000+ active traders daily.",
    tech: ["Next.js", "TypeScript", "WebSockets", "Redis"],
    gradient: "from-zinc-500 to-zinc-700",
    stats: [{ label: "Daily users", value: "5,000+" }, { label: "Latency", value: "<100ms" }],
  },
  {
    title: "CreatorHub",
    category: "SaaS",
    desc: "Content creator monetization platform with memberships, digital downloads, and live streaming. Grew to 50k+ creators in 18 months.",
    tech: ["React", "GraphQL", "Stripe", "Cloudflare"],
    gradient: "from-zinc-700 to-zinc-950",
    stats: [{ label: "Creators", value: "50k+" }, { label: "Growth", value: "18mo" }],
  },
  {
    title: "LogiTrack",
    category: "Mobile App",
    desc: "Fleet management and driver coordination app. Processes 1M+ daily GPS events and serves logistics teams across Southeast Asia.",
    tech: ["React Native", "Node.js", "MapBox", "GCP"],
    gradient: "from-zinc-700 to-zinc-900",
    stats: [{ label: "Daily events", value: "1M+" }, { label: "Countries", value: "8" }],
  },
  {
    title: "Marché",
    category: "E-commerce",
    desc: "Premium e-commerce platform for artisan food brands. Custom storefront builder with inventory management and multi-vendor support.",
    tech: ["Next.js", "Shopify API", "Tailwind", "Vercel"],
    gradient: "from-zinc-600 to-zinc-900",
    stats: [{ label: "Vendors", value: "120+" }, { label: "GMV", value: "₹17Cr+" }],
  },
  {
    title: "PulseDesk",
    category: "SaaS",
    desc: "Customer support platform with AI-assisted ticket routing and real-time collaboration. Cut average resolution time by 35% for enterprise clients.",
    tech: ["React", "Node.js", "OpenAI", "PostgreSQL"],
    gradient: "from-zinc-800 to-zinc-950",
    stats: [{ label: "Resolution", value: "-35%" }, { label: "Enterprises", value: "12" }],
  },
];

export default function Portfolio() {
  const [activeCategory, setActiveCategory] = useState("All");

  const filtered = projects.filter(
    (p) => activeCategory === "All" || p.category === activeCategory
  );

  return (
    <div className="min-h-screen bg-background">
      <Seo
        title="Portfolio"
        description="Web apps, mobile products, and SaaS platforms designed and engineered by Forge Studio. See case studies across fintech, healthtech, e-commerce, and more."
        path="/portfolio"
        jsonLd={makeBreadcrumb([{ name: "Portfolio", href: "/portfolio" }])}
      />

      {/* Hero */}
      <section className="pt-32 pb-20 bg-secondary/30 relative overflow-hidden">
        <div className="absolute inset-0 -z-10">
          <div className="absolute bottom-0 left-1/3 w-96 h-96 rounded-full bg-primary/5 blur-3xl" />
        </div>
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <motion.div initial="hidden" animate="visible" variants={stagger} className="max-w-3xl">
            <motion.span variants={fadeUp} className="inline-block text-xs font-semibold uppercase tracking-widest text-primary mb-4">
              Portfolio
            </motion.span>
            <motion.h1 variants={fadeUp} className="font-serif text-5xl md:text-6xl font-bold leading-tight mb-6">
              Work that speaks{" "}
              <span className="text-transparent bg-clip-text bg-gradient-to-r from-foreground to-muted-foreground">
                for itself
              </span>
            </motion.h1>
            <motion.p variants={fadeUp} className="text-lg text-muted-foreground leading-relaxed max-w-2xl">
              Every project here represents a real partnership — a problem we solved together and a product that's live in the world.
            </motion.p>
          </motion.div>
        </div>
      </section>

      {/* Stats strip */}
      <section className="py-10 bg-secondary/20 border-b border-border">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <motion.div
            initial="hidden"
            whileInView="visible"
            viewport={{ once: true }}
            variants={stagger}
            className="grid grid-cols-2 sm:grid-cols-3 md:grid-cols-5 gap-6 text-center"
          >
            {[
              { value: "12+", label: "Projects shipped" },
              { value: "8", label: "Industries served" },
              { value: "100%", label: "On-time delivery" },
              { value: "₹350Cr+", label: "Raised by our clients" },
              { value: "94%", label: "Client referral rate" },
            ].map((s) => (
              <motion.div key={s.label} variants={fadeUp} className="flex flex-col items-center gap-1">
                <span className="font-serif text-3xl font-bold">{s.value}</span>
                <span className="text-[10px] text-muted-foreground uppercase tracking-widest font-medium">{s.label}</span>
              </motion.div>
            ))}
          </motion.div>
        </div>
      </section>

      {/* Filter */}
      <section className="py-10 sticky top-[104px] z-40 bg-background/80 backdrop-blur-xl border-b border-border">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <motion.div
            initial={{ opacity: 0 }}
            animate={{ opacity: 1 }}
            className="flex flex-wrap gap-2"
          >
            {categories.map((cat) => (
              <motion.button
                key={cat}
                whileHover={{ scale: 1.05 }}
                whileTap={{ scale: 0.95 }}
                onClick={() => setActiveCategory(cat)}
                className={`px-4 py-1.5 rounded-full text-sm font-medium transition-all ${
                  activeCategory === cat
                    ? "bg-primary text-primary-foreground"
                    : "bg-secondary text-muted-foreground hover:text-foreground"
                }`}
                data-testid={`filter-${cat.toLowerCase().replace(" ", "-")}`}
              >
                {cat}
              </motion.button>
            ))}
          </motion.div>
        </div>
      </section>

      {/* Projects Grid */}
      <section className="py-16">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <motion.div layout className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6">
            <AnimatePresence>
              {filtered.map((project, i) => (
                <motion.div
                  key={project.title}
                  layout
                  initial={{ opacity: 0, scale: 0.9 }}
                  animate={{ opacity: 1, scale: 1 }}
                  exit={{ opacity: 0, scale: 0.9 }}
                  transition={{ duration: 0.3, delay: i * 0.05 }}
                  className="group rounded-2xl overflow-hidden bg-card border border-border hover:shadow-xl hover:border-primary/30 transition-all duration-300"
                  data-testid={`card-project-${i}`}
                >
                  <div className={`h-48 bg-gradient-to-br ${project.gradient} relative overflow-hidden`}>
                    <div className="absolute inset-0 bg-black/20 group-hover:bg-black/10 transition-colors" />
                    <div className="absolute top-4 left-4">
                      <span className="px-2.5 py-1 rounded-full bg-white/20 backdrop-blur-sm text-white text-xs font-semibold">
                        {project.category}
                      </span>
                    </div>
                    <div className="absolute bottom-4 right-4 opacity-0 group-hover:opacity-100 transition-opacity">
                      <div className="w-8 h-8 rounded-full bg-white/20 backdrop-blur-sm flex items-center justify-center">
                        <ExternalLink size={14} className="text-white" />
                      </div>
                    </div>
                  </div>
                  <div className="p-6">
                    <h3 className="font-serif text-xl font-bold mb-2">{project.title}</h3>
                    <p className="text-sm text-muted-foreground leading-relaxed mb-4">{project.desc}</p>
                    <div className="flex flex-wrap gap-2 mb-4">
                      {project.tech.map((t) => (
                        <span key={t} className="px-2 py-0.5 rounded-md bg-secondary text-xs text-muted-foreground">
                          {t}
                        </span>
                      ))}
                    </div>
                    <div className="flex gap-4 pt-4 border-t border-border">
                      {project.stats.map((s) => (
                        <div key={s.label}>
                          <p className="text-lg font-bold font-serif text-primary">{s.value}</p>
                          <p className="text-xs text-muted-foreground">{s.label}</p>
                        </div>
                      ))}
                    </div>
                  </div>
                </motion.div>
              ))}
            </AnimatePresence>
          </motion.div>
        </div>
      </section>

      {/* CTA */}
      <section className="py-24 bg-secondary/30">
        <div className="max-w-3xl mx-auto px-4 sm:px-6 lg:px-8 text-center">
          <motion.div initial="hidden" whileInView="visible" viewport={{ once: true }} variants={stagger}>
            <motion.h2 variants={fadeUp} className="font-serif text-4xl font-bold mb-6">
              Your project could be next
            </motion.h2>
            <motion.p variants={fadeUp} className="text-muted-foreground mb-8">
              We take on a limited number of projects each quarter to maintain quality. If you're serious about building, let's talk.
            </motion.p>
            <motion.div variants={fadeUp}>
              <Link href="/contact">
                <motion.button
                  whileHover={{ scale: 1.03, y: -2 }}
                  whileTap={{ scale: 0.97 }}
                  className="flex items-center gap-2 px-8 py-3 rounded-xl bg-primary text-primary-foreground font-semibold mx-auto"
                  data-testid="button-start-project"
                >
                  Start a Conversation
                  <ArrowRight size={16} />
                </motion.button>
              </Link>
            </motion.div>
          </motion.div>
        </div>
      </section>

      {/* Before & After teaser */}
      <section className="py-14 border-t border-border">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <motion.div
            initial="hidden"
            whileInView="visible"
            viewport={{ once: true }}
            variants={stagger}
            className="flex flex-col md:flex-row items-center justify-between gap-8 p-8 rounded-2xl bg-secondary/40 border border-border"
          >
            <div className="flex items-start gap-5">
              <div className="w-12 h-12 rounded-xl bg-primary/10 flex items-center justify-center flex-shrink-0 mt-0.5">
                <SplitSquareHorizontal size={22} className="text-primary" />
              </div>
              <div>
                <motion.h3 variants={fadeUp} className="font-serif text-xl font-bold mb-1.5">
                  See the before & after
                </motion.h3>
                <motion.p variants={fadeUp} className="text-muted-foreground text-sm max-w-lg">
                  Drag a slider to compare the old design against the finished product — real projects, real results, fully interactive.
                </motion.p>
              </div>
            </div>
            <motion.div variants={fadeUp} className="flex-shrink-0">
              <Link href="/transformations">
                <motion.button
                  whileHover={{ scale: 1.04, y: -2 }}
                  whileTap={{ scale: 0.97 }}
                  className="flex items-center gap-2 px-6 py-3 rounded-xl bg-primary text-primary-foreground font-semibold shadow-lg shadow-primary/20 whitespace-nowrap"
                  data-testid="button-transformations-teaser"
                >
                  View transformations
                  <ArrowRight size={15} />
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
