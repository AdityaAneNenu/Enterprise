import { useState } from "react";
import { motion } from "framer-motion";
import { Link } from "wouter";
import {
  Check, X, Minus, ArrowRight, Star, Shield, Zap,
  Clock, DollarSign, Users, TrendingUp, Award
} from "lucide-react";
import Footer from "@/components/Footer";
import Seo from "@/components/Seo";
import { makeBreadcrumb } from "@/lib/seo-helpers";

import { fadeUp, stagger } from "@/lib/motion";

type Status = "yes" | "no" | "partial" | "varies";

interface Row {
  category: string;
  label: string;
  forge: Status;
  inhouse: Status;
  freelancer: Status;
  forgeNote?: string;
  inhouseNote?: string;
  freelancerNote?: string;
}

const rows: Row[] = [
  // Cost
  { category: "Cost", label: "Predictable fixed pricing", forge: "yes", inhouse: "no", freelancer: "partial", forgeNote: "Quoted upfront, no surprises", inhouseNote: "Salary + benefits + equipment vary", freelancerNote: "Rates vary widely by scope" },
  { category: "Cost", label: "No recruitment/onboarding costs", forge: "yes", inhouse: "no", freelancer: "yes", forgeNote: "Start immediately", inhouseNote: "₹12.5L–₹25L avg cost per hire", freelancerNote: "Usually none" },
  { category: "Cost", label: "No benefits or payroll overhead", forge: "yes", inhouse: "no", freelancer: "yes", forgeNote: "Pay for the work, not the headcount", inhouseNote: "+25–40% on top of salary", freelancerNote: "Contractor, no benefits owed" },
  { category: "Cost", label: "Scales down when project ends", forge: "yes", inhouse: "no", freelancer: "partial", forgeNote: "Engagement ends cleanly", inhouseNote: "Headcount reduction is costly", freelancerNote: "Possible, but mid-project exit is risky" },

  // Speed & Delivery
  { category: "Speed & Delivery", label: "Ready to start within days", forge: "yes", inhouse: "no", freelancer: "partial", forgeNote: "Onboarding in 3–5 days", inhouseNote: "Hiring takes 6–12 weeks on average", freelancerNote: "Depends on availability" },
  { category: "Speed & Delivery", label: "Full team available immediately", forge: "yes", inhouse: "no", freelancer: "no", forgeNote: "Designer, dev, PM all in one", inhouseNote: "Must hire each role separately", freelancerNote: "Usually one skill at a time" },
  { category: "Speed & Delivery", label: "Structured delivery milestones", forge: "yes", inhouse: "varies", freelancer: "partial", forgeNote: "Weekly demos, clear roadmap", inhouseNote: "Depends on internal process maturity", freelancerNote: "Varies by freelancer" },
  { category: "Speed & Delivery", label: "No ramp-up or knowledge transfer delays", forge: "yes", inhouse: "no", freelancer: "partial", forgeNote: "Battle-tested process from day one", inhouseNote: "3–6 month ramp-up period typical", freelancerNote: "Some ramp-up required" },

  // Quality & Expertise
  { category: "Quality & Expertise", label: "Senior-level across all disciplines", forge: "yes", inhouse: "varies", freelancer: "varies", forgeNote: "All team members are seniors", inhouseNote: "Mix of levels, hard to guarantee", freelancerNote: "Seniority is hard to verify" },
  { category: "Quality & Expertise", label: "Design + engineering under one roof", forge: "yes", inhouse: "partial", freelancer: "no", forgeNote: "Fully integrated, no handoff gaps", inhouseNote: "Often separate teams that don't align", freelancerNote: "Rarely covers both disciplines" },
  { category: "Quality & Expertise", label: "Industry-wide best practices", forge: "yes", inhouse: "partial", freelancer: "varies", forgeNote: "Cross-industry pattern library", inhouseNote: "Limited to company's own experience", freelancerNote: "Depends entirely on individual" },
  { category: "Quality & Expertise", label: "Proven track record with case studies", forge: "yes", inhouse: "varies", freelancer: "varies", forgeNote: "Portfolio of live production apps", inhouseNote: "Internal work rarely showcased", freelancerNote: "Varies significantly" },

  // Risk & Reliability
  { category: "Risk & Reliability", label: "No single point of failure", forge: "yes", inhouse: "partial", freelancer: "no", forgeNote: "Team covers if one member is unavailable", inhouseNote: "Risk if key engineer leaves", freelancerNote: "High — one person, one sick day = blocked" },
  { category: "Risk & Reliability", label: "Code ownership stays with you", forge: "yes", inhouse: "yes", freelancer: "partial", forgeNote: "Full IP transfer on completion", inhouseNote: "Always owned by company", freelancerNote: "Must be explicitly agreed in contract" },
  { category: "Risk & Reliability", label: "Contractual delivery guarantees", forge: "yes", inhouse: "no", freelancer: "partial", forgeNote: "SLA-backed milestone commitments", inhouseNote: "Internal accountability only", freelancerNote: "Varies by contract quality" },
  { category: "Risk & Reliability", label: "Handles scope changes gracefully", forge: "yes", inhouse: "varies", freelancer: "no", forgeNote: "Built-in change management process", inhouseNote: "Depends on team culture", freelancerNote: "Often leads to disputes or delays" },

  // Post-Launch
  { category: "Post-Launch", label: "Ongoing maintenance & support", forge: "yes", inhouse: "yes", freelancer: "partial", forgeNote: "Retainer and support plans available", inhouseNote: "Always available (at full cost)", freelancerNote: "Often unavailable or costly after launch" },
  { category: "Post-Launch", label: "Documentation & knowledge handoff", forge: "yes", inhouse: "varies", freelancer: "no", forgeNote: "Full docs, README, and walkthrough", inhouseNote: "Often skipped due to internal familiarity", freelancerNote: "Rarely included in scope" },
  { category: "Post-Launch", label: "Performance monitoring setup", forge: "yes", inhouse: "varies", freelancer: "no", forgeNote: "Monitoring, alerts, and dashboards", inhouseNote: "Depends on team maturity", freelancerNote: "Usually out of scope" },
];

const categories = [...new Set(rows.map((r) => r.category))];

const statusConfig: Record<Status, { icon: React.ElementType; color: string; bg: string; label: string }> = {
  yes: { icon: Check, color: "text-foreground", bg: "bg-foreground/8", label: "Yes" },
  no: { icon: X, color: "text-muted-foreground", bg: "bg-foreground/5", label: "No" },
  partial: { icon: Minus, color: "text-zinc-400", bg: "bg-zinc-500/10", label: "Partial" },
  varies: { icon: Minus, color: "text-muted-foreground", bg: "bg-secondary", label: "Varies" },
};

function StatusCell({ status, note }: { status: Status; note?: string }) {
  const [hover, setHover] = useState(false);
  const cfg = statusConfig[status];
  return (
    <div className="flex flex-col items-center gap-1 relative">
      <motion.div
        onHoverStart={() => setHover(true)}
        onHoverEnd={() => setHover(false)}
        className={`w-8 h-8 rounded-full ${cfg.bg} flex items-center justify-center cursor-default`}
      >
        <cfg.icon size={16} className={cfg.color} />
      </motion.div>
      {note && hover && (
        <motion.div
          initial={{ opacity: 0, y: 4, scale: 0.95 }}
          animate={{ opacity: 1, y: 0, scale: 1 }}
          className="absolute bottom-full mb-2 z-20 w-48 p-2.5 rounded-xl bg-popover border border-border shadow-xl text-xs text-popover-foreground leading-relaxed text-center"
        >
          {note}
        </motion.div>
      )}
    </div>
  );
}

const highlights = [
  { icon: DollarSign, title: "2–5x cheaper than in-house", desc: "No salary, benefits, equipment, or office costs. You only pay for delivered work.", color: "bg-foreground/8 text-foreground" },
  { icon: Zap, title: "3x faster than hiring", desc: "While competitors spend months recruiting, you're already in production.", color: "bg-primary/10 text-primary" },
  { icon: Shield, title: "Lower risk than freelancers", desc: "A full team means no single point of failure. Deadlines get met even when life happens.", color: "bg-foreground/5 text-foreground/70" },
  { icon: Award, title: "Senior expertise on day one", desc: "No ramp-up, no learning on the job. Every person on your project is a specialist.", color: "bg-foreground/5 text-foreground/70" },
];

const costComparison = [
  {
    option: "Forge Studio",
    range: "₹12.5L – ₹1.25Cr",
    period: "per project",
    notes: ["Fixed-price engagement", "Full team included", "No hidden costs", "Ends cleanly when done"],
    highlight: true,
  },
  {
    option: "In-House Team",
    range: "₹2.5Cr – ₹5.8Cr",
    period: "per year",
    notes: ["3–5 engineers min.", "+25–40% benefits overhead", "₹12.5L–₹25L recruiting cost each", "Ongoing even between projects"],
    highlight: false,
  },
  {
    option: "Freelancers",
    range: "₹4,000 – ₹16,500/hr",
    period: "per person",
    notes: ["One skill at a time", "Management burden on you", "IP rights must be negotiated", "High churn risk"],
    highlight: false,
  },
];

export default function Compare() {
  const [activeCategory, setActiveCategory] = useState<string | null>(null);

  const filtered = activeCategory
    ? rows.filter((r) => r.category === activeCategory)
    : rows;

  return (
    <div className="min-h-screen bg-background">
      <Seo
        title="Compare Forge Studio"
        description="See how Forge Studio compares to freelancers, large agencies, and offshore development shops across quality, transparency, speed, and price."
        path="/compare"
        jsonLd={makeBreadcrumb([{ name: "Compare", href: "/compare" }])}
      />

      {/* Hero */}
      <section className="pt-32 pb-16 bg-secondary/30 relative overflow-hidden">
        <div className="absolute inset-0 -z-10">
          <div className="absolute top-0 left-1/3 w-96 h-96 rounded-full bg-primary/5 blur-3xl" />
        </div>
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <motion.div initial="hidden" animate="visible" variants={stagger} className="max-w-3xl">
            <motion.span variants={fadeUp} className="inline-block text-xs font-semibold uppercase tracking-widest text-primary mb-4">
              Comparison
            </motion.span>
            <motion.h1 variants={fadeUp} className="font-serif text-5xl md:text-6xl font-bold leading-tight mb-6">
              Forge Studio vs.{" "}
              <span className="text-transparent bg-clip-text bg-gradient-to-r from-foreground to-muted-foreground">
                the alternatives
              </span>
            </motion.h1>
            <motion.p variants={fadeUp} className="text-lg text-muted-foreground leading-relaxed max-w-2xl">
              In-house team, freelancers, or a specialist agency — we break down the real differences in cost, speed, quality, and risk so you can make the right call.
            </motion.p>
          </motion.div>
        </div>
      </section>

      {/* Quick Highlights */}
      <section className="py-16 border-b border-border">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <motion.div
            initial="hidden"
            whileInView="visible"
            viewport={{ once: true }}
            variants={stagger}
            className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-4"
          >
            {highlights.map((h, i) => (
              <motion.div
                key={i}
                variants={fadeUp}
                whileHover={{ y: -4 }}
                className="p-5 rounded-2xl bg-card border border-border"
                data-testid={`highlight-${i}`}
              >
                <div className={`w-10 h-10 rounded-xl ${h.color} flex items-center justify-center mb-4`}>
                  <h.icon size={20} />
                </div>
                <h3 className="font-semibold text-sm mb-1">{h.title}</h3>
                <p className="text-xs text-muted-foreground leading-relaxed">{h.desc}</p>
              </motion.div>
            ))}
          </motion.div>
        </div>
      </section>

      {/* When to choose */}
      <section className="py-16 bg-secondary/20 border-b border-border">
        <div className="max-w-5xl mx-auto px-4 sm:px-6 lg:px-8">
          <motion.div initial="hidden" whileInView="visible" viewport={{ once: true }} variants={stagger}>
            <motion.div variants={fadeUp} className="text-center mb-10">
              <span className="inline-block text-xs font-semibold uppercase tracking-widest text-primary mb-3">Decision guide</span>
              <h2 className="font-serif text-3xl font-bold">When to choose each option</h2>
            </motion.div>
            <div className="grid grid-cols-1 md:grid-cols-3 gap-5">
              {[
                {
                  label: "Forge Studio",
                  highlight: true,
                  when: [
                    "You need a full product team, not just one skill",
                    "You have a hard deadline or fundraising milestone",
                    "You want a fixed price before committing a rupee",
                    "Speed to market matters more than permanent headcount",
                  ],
                  caveat: "Not ideal if you need 10+ engineers embedded on-site long-term.",
                },
                {
                  label: "In-House Team",
                  highlight: false,
                  when: [
                    "Software is your core competitive advantage",
                    "You're building the same product for 3+ years",
                    "You have a strong technical co-founder who can hire and manage",
                    "You can wait 6+ months before the first line of code is written",
                  ],
                  caveat: "Not ideal for MVPs, fixed-timeline launches, or budget-constrained builds.",
                },
                {
                  label: "Freelancers",
                  highlight: false,
                  when: [
                    "You need exactly one skill for a short, defined task",
                    "You already have a strong PM to manage contractors",
                    "Budget is very tight and scope is extremely narrow",
                    "You can absorb the risk of single-person availability",
                  ],
                  caveat: "Not ideal for full products, hard deadlines, or multi-discipline work.",
                },
              ].map((opt) => (
                <motion.div
                  key={opt.label}
                  variants={fadeUp}
                  className={`p-6 rounded-2xl border ${opt.highlight ? "border-primary/30 bg-primary/5" : "border-border bg-card"}`}
                >
                  <div className="flex items-center gap-2 mb-5 flex-wrap">
                    {opt.highlight && (
                      <span className="text-[10px] font-bold uppercase tracking-widest text-primary bg-primary/10 border border-primary/20 px-2 py-0.5 rounded-full">
                        Recommended
                      </span>
                    )}
                    <h3 className="font-serif font-bold text-lg">{opt.label}</h3>
                  </div>
                  <p className="text-[10px] font-bold uppercase tracking-widest text-muted-foreground mb-3">Good fit when…</p>
                  <ul className="space-y-2.5 mb-5">
                    {opt.when.map((w) => (
                      <li key={w} className="flex items-start gap-2 text-sm">
                        <Check size={13} className="mt-0.5 shrink-0 text-foreground/60" />
                        <span className="text-muted-foreground leading-snug">{w}</span>
                      </li>
                    ))}
                  </ul>
                  <p className="text-[11px] text-muted-foreground/50 italic border-t border-border pt-4">{opt.caveat}</p>
                </motion.div>
              ))}
            </div>
          </motion.div>
        </div>
      </section>

      {/* Cost Breakdown */}
      <section className="py-20">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <motion.div
            initial="hidden"
            whileInView="visible"
            viewport={{ once: true }}
            variants={stagger}
          >
            <motion.div variants={fadeUp} className="text-center mb-12">
              <span className="inline-block text-xs font-semibold uppercase tracking-widest text-primary mb-3">Real Numbers</span>
              <h2 className="font-serif text-3xl md:text-4xl font-bold mb-4">What does it actually cost?</h2>
              <p className="text-muted-foreground max-w-xl mx-auto text-sm">
                The sticker price rarely tells the full story. Here's what each option truly costs over a typical product build.
              </p>
            </motion.div>

            <div className="grid grid-cols-1 md:grid-cols-3 gap-6">
              {costComparison.map((opt, i) => (
                <motion.div
                  key={opt.option}
                  variants={fadeUp}
                  whileHover={{ y: -4 }}
                  className={`p-7 rounded-2xl border-2 transition-all ${
                    opt.highlight
                      ? "border-primary bg-primary/5 shadow-xl shadow-primary/10"
                      : "border-border bg-card"
                  }`}
                  data-testid={`cost-card-${i}`}
                >
                  {opt.highlight && (
                    <div className="flex items-center gap-1.5 mb-4">
                      <Star size={14} className="text-primary fill-primary" />
                      <span className="text-xs font-bold text-primary uppercase tracking-widest">Recommended</span>
                    </div>
                  )}
                  <h3 className="font-serif text-xl font-bold mb-1">{opt.option}</h3>
                  <div className="mb-5">
                    <span className={`font-serif text-3xl font-bold ${opt.highlight ? "text-primary" : "text-foreground"}`}>
                      {opt.range}
                    </span>
                    <span className="text-xs text-muted-foreground ml-2">{opt.period}</span>
                  </div>
                  <ul className="space-y-2.5">
                    {opt.notes.map((note) => (
                      <li key={note} className="flex items-start gap-2.5 text-sm">
                        <div className={`w-1.5 h-1.5 rounded-full mt-2 flex-shrink-0 ${opt.highlight ? "bg-primary" : "bg-muted-foreground"}`} />
                        <span className={opt.highlight ? "text-foreground" : "text-muted-foreground"}>{note}</span>
                      </li>
                    ))}
                  </ul>
                </motion.div>
              ))}
            </div>
          </motion.div>
        </div>
      </section>

      {/* Feature Comparison Table */}
      <section className="py-20 bg-secondary/30">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <motion.div
            initial="hidden"
            whileInView="visible"
            viewport={{ once: true }}
            variants={stagger}
          >
            <motion.div variants={fadeUp} className="text-center mb-10">
              <span className="inline-block text-xs font-semibold uppercase tracking-widest text-primary mb-3">Feature by Feature</span>
              <h2 className="font-serif text-3xl md:text-4xl font-bold mb-4">Every detail, side by side</h2>
              <p className="text-muted-foreground text-sm mb-6">Hover any cell to see the full explanation.</p>
              {/* Category filter */}
              <div className="flex flex-wrap justify-center gap-2">
                <motion.button
                  whileHover={{ scale: 1.05 }}
                  whileTap={{ scale: 0.95 }}
                  onClick={() => setActiveCategory(null)}
                  className={`px-4 py-1.5 rounded-full text-sm font-medium transition-all ${
                    activeCategory === null
                      ? "bg-primary text-primary-foreground"
                      : "bg-card border border-border text-muted-foreground hover:text-foreground"
                  }`}
                  data-testid="filter-all"
                >
                  All
                </motion.button>
                {categories.map((cat) => (
                  <motion.button
                    key={cat}
                    whileHover={{ scale: 1.05 }}
                    whileTap={{ scale: 0.95 }}
                    onClick={() => setActiveCategory(cat)}
                    className={`px-4 py-1.5 rounded-full text-sm font-medium transition-all ${
                      activeCategory === cat
                        ? "bg-primary text-primary-foreground"
                        : "bg-card border border-border text-muted-foreground hover:text-foreground"
                    }`}
                    data-testid={`filter-${cat.toLowerCase().replace(/[^a-z]/g, "-")}`}
                  >
                    {cat}
                  </motion.button>
                ))}
              </div>
            </motion.div>

            {/* Table */}
            <motion.div variants={fadeUp} className="overflow-x-auto -mx-4 sm:mx-0 px-4 sm:px-0 rounded-2xl">
            <div className="min-w-[560px] rounded-2xl border border-border overflow-hidden bg-card">
              {/* Header */}
              <div className="grid grid-cols-[1fr_130px_130px_130px] bg-secondary/50 border-b border-border">
                <div className="p-4 text-sm font-semibold text-muted-foreground">Feature</div>
                <div className="p-4 text-center">
                  <div className="flex flex-col items-center gap-1">
                    <div className="w-8 h-8 rounded-xl bg-primary flex items-center justify-center">
                      <span className="text-primary-foreground font-bold text-sm font-serif">F</span>
                    </div>
                    <span className="text-xs font-bold text-primary">Forge Studio</span>
                  </div>
                </div>
                <div className="p-4 text-center">
                  <div className="flex flex-col items-center gap-1">
                    <div className="w-8 h-8 rounded-xl bg-secondary border border-border flex items-center justify-center">
                      <Users size={16} className="text-muted-foreground" />
                    </div>
                    <span className="text-xs font-semibold text-muted-foreground">In-House</span>
                  </div>
                </div>
                <div className="p-4 text-center">
                  <div className="flex flex-col items-center gap-1">
                    <div className="w-8 h-8 rounded-xl bg-secondary border border-border flex items-center justify-center">
                      <TrendingUp size={16} className="text-muted-foreground" />
                    </div>
                    <span className="text-xs font-semibold text-muted-foreground">Freelancer</span>
                  </div>
                </div>
              </div>

              {/* Rows */}
              {filtered.map((row, i) => {
                const isFirst = i === 0 || filtered[i - 1].category !== row.category;
                return (
                  <motion.div key={`${row.category}-${row.label}`} layout>
                    {isFirst && (
                      <div className="px-4 py-2.5 bg-secondary/30 border-b border-border">
                        <span className="text-xs font-bold uppercase tracking-widest text-primary">{row.category}</span>
                      </div>
                    )}
                    <div
                      className={`grid grid-cols-[1fr_130px_130px_130px] border-b border-border/50 last:border-0 hover:bg-secondary/20 transition-colors ${
                        i % 2 === 0 ? "" : "bg-secondary/5"
                      }`}
                      data-testid={`row-${i}`}
                    >
                      <div className="p-4 text-sm text-foreground flex items-center">{row.label}</div>
                      <div className="p-4 flex items-center justify-center">
                        <StatusCell status={row.forge} note={row.forgeNote} />
                      </div>
                      <div className="p-4 flex items-center justify-center">
                        <StatusCell status={row.inhouse} note={row.inhouseNote} />
                      </div>
                      <div className="p-4 flex items-center justify-center">
                        <StatusCell status={row.freelancer} note={row.freelancerNote} />
                      </div>
                    </div>
                  </motion.div>
                );
              })}
            </div>
            </motion.div>

            {/* Legend */}
            <motion.div variants={fadeUp} className="flex flex-wrap items-center justify-center gap-6 mt-6 text-xs text-muted-foreground">
              {Object.entries(statusConfig).map(([key, cfg]) => (
                <div key={key} className="flex items-center gap-2">
                  <div className={`w-5 h-5 rounded-full ${cfg.bg} flex items-center justify-center`}>
                    <cfg.icon size={11} className={cfg.color} />
                  </div>
                  <span>{cfg.label}</span>
                </div>
              ))}
              <span className="text-muted-foreground/60">· Hover cells for details</span>
            </motion.div>
          </motion.div>
        </div>
      </section>

      {/* CTA */}
      <section className="py-24">
        <div className="max-w-3xl mx-auto px-4 sm:px-6 lg:px-8 text-center">
          <motion.div
            initial="hidden"
            whileInView="visible"
            viewport={{ once: true }}
            variants={stagger}
          >
            <motion.h2 variants={fadeUp} className="font-serif text-4xl font-bold mb-6">
              Ready to skip the hassle?
            </motion.h2>
            <motion.p variants={fadeUp} className="text-muted-foreground mb-8 leading-relaxed">
              No recruiting, no onboarding, no managing individuals. Just a senior team that ships. Tell us about your project and we'll come back within 24 hours.
            </motion.p>
            <motion.div variants={fadeUp} className="flex flex-col sm:flex-row gap-4 justify-center">
              <Link href="/contact">
                <motion.button
                  whileHover={{ scale: 1.03, y: -2 }}
                  whileTap={{ scale: 0.97 }}
                  className="flex items-center gap-2 px-8 py-3 rounded-xl bg-primary text-primary-foreground font-semibold shadow-lg hover:shadow-primary/30 transition-all"
                  data-testid="button-start-project"
                >
                  Start a Project
                  <ArrowRight size={16} />
                </motion.button>
              </Link>
              <Link href="/roi-calculator">
                <motion.button
                  whileHover={{ scale: 1.03, y: -2 }}
                  whileTap={{ scale: 0.97 }}
                  className="flex items-center gap-2 px-8 py-3 rounded-xl border border-border font-semibold hover:bg-secondary transition-all"
                  data-testid="button-roi"
                >
                  Calculate Your ROI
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
