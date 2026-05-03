import { useState } from "react";
import { Link } from "wouter";
import { motion, AnimatePresence } from "framer-motion";
import { CheckCircle2, X, ArrowRight, ChevronDown } from "lucide-react";
import { TbBuildingStore, TbRocket, TbBriefcase, TbCircleCheck } from "react-icons/tb";
import Footer from "@/components/Footer";
import Seo from "@/components/Seo";
import { makeBreadcrumb } from "@/lib/seo-helpers";
import { fadeUp, stagger } from "@/lib/motion";

const tiers = [
  {
    name: "Starter",
    tagline: "Ship your first version",
    icon: TbBuildingStore,
    price: "₹6.5L",
    priceTo: "₹16L",
    timeline: "4 – 8 weeks",
    forWhom: "Marketing sites, MVPs, landing pages, internal tools",
    features: [
      "Up to 15 pages or screens",
      "Design & development — end to end",
      "Mobile responsive across all breakpoints",
      "Basic SEO setup & structured meta tags",
      "CMS integration (optional add-on)",
      "1 structured revision round",
      "30-day post-launch bug support",
      "Source code & full handoff documentation",
    ],
    notIncluded: [
      "User auth & accounts",
      "Payment processing",
      "Custom API integrations",
      "Admin dashboards",
    ],
    cta: "Start with Starter",
    ctaHref: "/contact",
    popular: false,
  },
  {
    name: "Growth",
    tagline: "Your full product, built right",
    icon: TbRocket,
    price: "₹16L",
    priceTo: "₹84L",
    timeline: "8 – 20 weeks",
    forWhom: "SaaS platforms, web apps, mobile apps, e-commerce",
    features: [
      "Unlimited complexity — scoped clearly upfront",
      "Full-stack: design, engineering, DevOps",
      "User auth, payments, custom dashboards",
      "Third-party API & service integrations",
      "Revisions within the agreed scope",
      "Weekly demos & async progress updates",
      "90-day post-launch support included",
      "CI/CD pipeline + source code handoff",
      "Performance & accessibility audit",
    ],
    notIncluded: [],
    cta: "Start with Growth",
    ctaHref: "/contact",
    popular: true,
  },
  {
    name: "Enterprise",
    tagline: "Complex systems, at scale",
    icon: TbBriefcase,
    price: "₹84L+",
    priceTo: null,
    timeline: "20+ weeks",
    forWhom: "Series B+ companies, regulated industries, platform builds",
    features: [
      "Dedicated cross-functional team",
      "Architecture design & tech due diligence",
      "SLA commitments in writing",
      "Security audit & penetration testing",
      "6-month post-launch support",
      "On-site workshops available",
      "Custom payment & milestone structure",
      "Legal review of scope of work",
      "Ongoing retainer option built in",
    ],
    notIncluded: [],
    cta: "Talk to us",
    ctaHref: "/contact",
    popular: false,
  },
];

const baseline = [
  "Fixed-fee pricing — no hourly billing, no surprises",
  "Senior team only — no juniors, no outsourcing",
  "40 / 40 / 20 payment milestone structure",
  "Weekly written progress updates",
  "All IP transfers to you on final payment",
  "NDA available before any conversation begins",
];

const faqs = [
  {
    q: "Can I negotiate the price?",
    a: "We don't negotiate on rates, but scope can be adjusted to fit your budget. If the Starter tier fits your budget but you need a Growth feature or two, we'll scope it honestly and tell you exactly what's feasible.",
  },
  {
    q: "What if I need more work after launch?",
    a: "Many clients move to a monthly retainer after delivery. Retainers start at ₹3.3L/month and include dedicated dev + design hours, a fixed point of contact, and same-day response times.",
  },
  {
    q: "How does the 40/40/20 payment structure work?",
    a: "40% is due at contract signing, 40% at a defined mid-project milestone (usually after design approval or first working prototype), and 20% on final delivery. For engagements over ₹42L, we can structure payments across monthly milestones instead.",
  },
  {
    q: "Can I start with Starter and scale up later?",
    a: "Absolutely. Many clients ship a Starter-tier MVP to validate their idea, then return for a full Growth build once they have traction and funding. We carry full context between engagements — no re-explaining your product.",
  },
  {
    q: "Do you give free estimates before I commit to anything?",
    a: "Yes. After a 30-minute intro call, we'll give you a ballpark ₹ range — no commitment, no contract required. You can also use the Project Estimator on our Contact page for an instant rough estimate right now.",
  },
];

function FAQItem({ item }: { item: { q: string; a: string } }) {
  const [open, setOpen] = useState(false);
  return (
    <div className="border-b border-border last:border-none">
      <button
        onClick={() => setOpen((v) => !v)}
        className="w-full flex items-center justify-between gap-4 py-5 text-left"
      >
        <span className="font-medium text-sm leading-snug">{item.q}</span>
        <motion.span
          animate={{ rotate: open ? 180 : 0 }}
          transition={{ duration: 0.2 }}
          className="flex-shrink-0 text-muted-foreground"
        >
          <ChevronDown size={16} />
        </motion.span>
      </button>
      <AnimatePresence initial={false}>
        {open && (
          <motion.div
            initial={{ height: 0, opacity: 0 }}
            animate={{ height: "auto", opacity: 1 }}
            exit={{ height: 0, opacity: 0 }}
            transition={{ duration: 0.25, ease: [0.22, 1, 0.36, 1] as const }}
            className="overflow-hidden"
          >
            <p className="pb-5 text-sm text-muted-foreground leading-relaxed">{item.a}</p>
          </motion.div>
        )}
      </AnimatePresence>
    </div>
  );
}

export default function Pricing() {
  return (
    <div className="min-h-screen bg-background">
      <Seo
        title="Pricing"
        description="Fixed-fee project pricing for digital product design and development. Three tiers: Starter (₹6.5L–₹16L), Growth (₹16L–₹84L), and Enterprise (₹84L+). No hourly billing, no surprises."
        path="/pricing"
        jsonLd={makeBreadcrumb([{ name: "Pricing", href: "/pricing" }])}
      />

      {/* Hero */}
      <section className="pt-32 pb-20 bg-secondary/30 relative overflow-hidden">
        <div className="absolute inset-0 -z-10">
          <div className="absolute top-0 right-1/4 w-96 h-96 rounded-full bg-primary/5 blur-3xl" />
          <div className="absolute bottom-0 left-1/3 w-64 h-64 rounded-full bg-primary/3 blur-3xl" />
        </div>
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <motion.div initial="hidden" animate="visible" variants={stagger} className="max-w-3xl">
            <motion.span variants={fadeUp} className="inline-block text-xs font-semibold uppercase tracking-widest text-primary mb-4">
              Pricing
            </motion.span>
            <motion.h1 variants={fadeUp} className="font-serif text-5xl md:text-6xl font-bold leading-tight mb-6">
              Transparent pricing.{" "}
              <span className="text-transparent bg-clip-text bg-gradient-to-r from-foreground to-muted-foreground">
                No surprises.
              </span>
            </motion.h1>
            <motion.p variants={fadeUp} className="text-lg text-muted-foreground leading-relaxed max-w-2xl mb-8">
              Every project is fixed-fee. You know the cost before a single line of code is written. No hourly billing, no scope creep surprises, no junior handoffs.
            </motion.p>
            <motion.div variants={fadeUp} className="flex flex-wrap gap-5 text-sm">
              {["Fixed-fee only", "Senior team", "40/40/20 payments", "Full IP transfer"].map((t) => (
                <span key={t} className="flex items-center gap-1.5 text-muted-foreground">
                  <CheckCircle2 size={14} className="text-primary flex-shrink-0" />
                  {t}
                </span>
              ))}
            </motion.div>
          </motion.div>
        </div>
      </section>

      {/* Tier cards */}
      <section className="py-24">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="grid grid-cols-1 lg:grid-cols-3 gap-6 items-stretch">
            {tiers.map((tier, i) => (
              <motion.div
                key={tier.name}
                initial={{ opacity: 0, y: 30 }}
                whileInView={{ opacity: 1, y: 0 }}
                viewport={{ once: true }}
                transition={{ duration: 0.5, delay: i * 0.1, ease: [0.22, 1, 0.36, 1] as const }}
                className={`relative rounded-2xl border p-8 flex flex-col ${
                  tier.popular
                    ? "bg-foreground text-background border-foreground shadow-2xl shadow-foreground/20 lg:-mt-4 lg:py-12"
                    : "bg-card border-border hover:border-foreground/20 transition-colors"
                }`}
              >
                {tier.popular && (
                  <div className="absolute -top-3.5 left-1/2 -translate-x-1/2">
                    <span className="px-4 py-1 rounded-full bg-primary text-primary-foreground text-[10px] font-bold uppercase tracking-widest shadow-lg whitespace-nowrap">
                      Most Popular
                    </span>
                  </div>
                )}

                {/* Icon + name */}
                <div className="mb-6">
                  <div className={`w-11 h-11 rounded-xl flex items-center justify-center mb-4 ${
                    tier.popular ? "bg-background/20" : "bg-secondary"
                  }`}>
                    <tier.icon size={22} className={tier.popular ? "text-background" : "text-muted-foreground"} />
                  </div>
                  <h3 className={`font-serif text-2xl font-bold mb-1 ${tier.popular ? "text-background" : ""}`}>
                    {tier.name}
                  </h3>
                  <p className={`text-sm ${tier.popular ? "text-background/60" : "text-muted-foreground"}`}>
                    {tier.tagline}
                  </p>
                </div>

                {/* Price */}
                <div className={`mb-6 pb-6 border-b ${tier.popular ? "border-background/20" : "border-border"}`}>
                  <div className="flex items-baseline gap-1.5 mb-1">
                    <span className={`font-serif text-4xl font-bold ${tier.popular ? "text-background" : ""}`}>
                      {tier.price}
                    </span>
                    {tier.priceTo && (
                      <>
                        <span className={`text-lg ${tier.popular ? "text-background/50" : "text-muted-foreground"}`}>–</span>
                        <span className={`font-serif text-2xl font-bold ${tier.popular ? "text-background/80" : "text-muted-foreground"}`}>
                          {tier.priceTo}
                        </span>
                      </>
                    )}
                  </div>
                  <p className={`text-xs mt-1 ${tier.popular ? "text-background/50" : "text-muted-foreground"}`}>
                    Timeline: {tier.timeline}
                  </p>
                  <p className={`text-xs mt-2 leading-relaxed ${tier.popular ? "text-background/50" : "text-muted-foreground"}`}>
                    {tier.forWhom}
                  </p>
                </div>

                {/* Features */}
                <ul className="space-y-3 mb-6 flex-1">
                  {tier.features.map((f) => (
                    <li key={f} className="flex items-start gap-2.5 text-sm">
                      <TbCircleCheck size={16} className={`mt-0.5 flex-shrink-0 ${tier.popular ? "text-background" : "text-foreground"}`} />
                      <span className={tier.popular ? "text-background/80" : ""}>{f}</span>
                    </li>
                  ))}
                </ul>

                {/* Not included */}
                {tier.notIncluded.length > 0 && (
                  <div className="mb-6">
                    <p className={`text-[10px] font-bold uppercase tracking-widest mb-2.5 ${tier.popular ? "text-background/40" : "text-muted-foreground/60"}`}>
                      Not included
                    </p>
                    <ul className="space-y-2">
                      {tier.notIncluded.map((f) => (
                        <li key={f} className="flex items-center gap-2 text-xs">
                          <X size={12} className={tier.popular ? "text-background/30" : "text-muted-foreground/40"} />
                          <span className={tier.popular ? "text-background/40" : "text-muted-foreground/60"}>{f}</span>
                        </li>
                      ))}
                    </ul>
                  </div>
                )}

                {/* CTA */}
                <Link href={tier.ctaHref}>
                  <motion.button
                    whileHover={{ scale: 1.02, y: -1 }}
                    whileTap={{ scale: 0.98 }}
                    className={`w-full flex items-center justify-center gap-2 px-5 py-3 rounded-xl font-semibold text-sm transition-all ${
                      tier.popular
                        ? "bg-background text-foreground hover:bg-background/90"
                        : "bg-primary text-primary-foreground hover:bg-primary/90"
                    }`}
                  >
                    {tier.cta}
                    <ArrowRight size={15} />
                  </motion.button>
                </Link>
              </motion.div>
            ))}
          </div>

          <motion.p
            initial={{ opacity: 0 }}
            whileInView={{ opacity: 1 }}
            viewport={{ once: true }}
            transition={{ delay: 0.4 }}
            className="text-center text-xs text-muted-foreground mt-8"
          >
            All prices are exclusive of GST. Final scope and pricing confirmed after a free discovery call.
          </motion.p>
        </div>
      </section>

      {/* All plans include */}
      <section className="py-20 bg-secondary/30">
        <div className="max-w-4xl mx-auto px-4 sm:px-6 lg:px-8">
          <motion.div initial="hidden" whileInView="visible" viewport={{ once: true }} variants={stagger}>
            <motion.span variants={fadeUp} className="inline-block text-xs font-semibold uppercase tracking-widest text-primary mb-4">
              Every engagement
            </motion.span>
            <motion.h2 variants={fadeUp} className="font-serif text-3xl font-bold mb-10">
              What every plan includes
            </motion.h2>
            <motion.div variants={fadeUp} className="grid grid-cols-1 sm:grid-cols-2 gap-3">
              {baseline.map((item) => (
                <div key={item} className="flex items-center gap-3 p-4 rounded-xl bg-card border border-border">
                  <CheckCircle2 size={15} className="text-primary flex-shrink-0" />
                  <span className="text-sm font-medium">{item}</span>
                </div>
              ))}
            </motion.div>
          </motion.div>
        </div>
      </section>

      {/* Retainer note */}
      <section className="py-16">
        <div className="max-w-4xl mx-auto px-4 sm:px-6 lg:px-8">
          <motion.div
            initial="hidden"
            whileInView="visible"
            viewport={{ once: true }}
            variants={stagger}
            className="flex flex-col md:flex-row gap-8 p-8 rounded-2xl bg-card border border-border"
          >
            <div className="flex-1">
              <motion.span variants={fadeUp} className="inline-block text-xs font-semibold uppercase tracking-widest text-primary mb-3">
                Ongoing support
              </motion.span>
              <motion.h3 variants={fadeUp} className="font-serif text-2xl font-bold mb-2">
                Monthly retainers from ₹3.3L
              </motion.h3>
              <motion.p variants={fadeUp} className="text-muted-foreground text-sm leading-relaxed">
                After your project ships, many clients move to a monthly retainer for ongoing development, feature additions, and technical support. You get a dedicated team, same-day responses, and a flat monthly fee — no surprise invoices.
              </motion.p>
            </div>
            <motion.div variants={fadeUp} className="flex-shrink-0 flex items-center">
              <Link href="/contact">
                <motion.button
                  whileHover={{ scale: 1.03, y: -1 }}
                  whileTap={{ scale: 0.97 }}
                  className="flex items-center gap-2 px-6 py-3 rounded-xl bg-primary text-primary-foreground font-semibold text-sm whitespace-nowrap"
                >
                  Ask about retainers
                  <ArrowRight size={15} />
                </motion.button>
              </Link>
            </motion.div>
          </motion.div>
        </div>
      </section>

      {/* Comparison table */}
      <section className="py-20">
        <div className="max-w-5xl mx-auto px-4 sm:px-6 lg:px-8">
          <motion.div initial="hidden" whileInView="visible" viewport={{ once: true }} variants={stagger}>
            <motion.span variants={fadeUp} className="inline-block text-xs font-semibold uppercase tracking-widest text-primary mb-4">
              How we stack up
            </motion.span>
            <motion.h2 variants={fadeUp} className="font-serif text-3xl font-bold mb-4">
              Forge vs. the alternatives
            </motion.h2>
            <motion.p variants={fadeUp} className="text-muted-foreground mb-12 max-w-lg">
              Before you decide, here's an honest look at how working with Forge compares to your other options.
            </motion.p>
            <motion.div variants={fadeUp} className="rounded-2xl border border-border overflow-hidden">
              <div className="overflow-x-auto">
                <table className="w-full text-sm">
                  <thead>
                    <tr className="border-b border-border">
                      <th className="text-left p-5 font-semibold text-muted-foreground w-[38%]" />
                      <th className="p-5 text-center">
                        <div className="inline-flex flex-col items-center gap-1">
                          <span className="px-2.5 py-1 rounded-lg bg-primary/10 text-primary text-xs font-bold border border-primary/20">Forge Studio</span>
                        </div>
                      </th>
                      <th className="p-5 text-center text-xs font-semibold text-muted-foreground">Other agencies</th>
                      <th className="p-5 text-center text-xs font-semibold text-muted-foreground">Hiring in-house</th>
                    </tr>
                  </thead>
                  <tbody className="divide-y divide-border">
                    {[
                      {
                        feature: "Senior engineers on every task",
                        forge: "✓",
                        others: "Often juniors",
                        inhouse: "Depends on hiring",
                      },
                      {
                        feature: "Fixed-fee pricing",
                        forge: "✓ Always",
                        others: "Usually hourly",
                        inhouse: "Salary + overhead",
                      },
                      {
                        feature: "Time to first deliverable",
                        forge: "1–2 weeks",
                        others: "4–8 weeks",
                        inhouse: "3–6 months to hire",
                      },
                      {
                        feature: "Full IP ownership",
                        forge: "✓ Immediate",
                        others: "Read the contract",
                        inhouse: "✓",
                      },
                      {
                        feature: "Direct access to builders",
                        forge: "✓ Always",
                        others: "Account managers",
                        inhouse: "✓",
                      },
                      {
                        feature: "Scale up / down quickly",
                        forge: "✓",
                        others: "Contract dependent",
                        inhouse: "Slow & expensive",
                      },
                      {
                        feature: "Code quality guarantee",
                        forge: "✓ Written policy",
                        others: "Varies widely",
                        inhouse: "Hire well or suffer",
                      },
                    ].map((row, i) => (
                      <tr key={row.feature} className={i % 2 === 0 ? "bg-secondary/20" : ""}>
                        <td className="p-5 font-medium text-foreground/80">{row.feature}</td>
                        <td className="p-5 text-center font-semibold text-foreground">{row.forge}</td>
                        <td className="p-5 text-center text-muted-foreground">{row.others}</td>
                        <td className="p-5 text-center text-muted-foreground">{row.inhouse}</td>
                      </tr>
                    ))}
                  </tbody>
                </table>
              </div>
            </motion.div>
          </motion.div>
        </div>
      </section>

      {/* FAQ */}
      <section className="py-16 bg-secondary/30">
        <div className="max-w-3xl mx-auto px-4 sm:px-6 lg:px-8">
          <motion.div initial="hidden" whileInView="visible" viewport={{ once: true }} variants={stagger}>
            <motion.span variants={fadeUp} className="inline-block text-xs font-semibold uppercase tracking-widest text-primary mb-4">
              FAQs
            </motion.span>
            <motion.h2 variants={fadeUp} className="font-serif text-3xl font-bold mb-10">
              Pricing questions
            </motion.h2>
            <motion.div variants={fadeUp} className="rounded-2xl border border-border bg-card overflow-hidden divide-y divide-border px-6">
              {faqs.map((item) => (
                <FAQItem key={item.q} item={item} />
              ))}
            </motion.div>
          </motion.div>
        </div>
      </section>

      {/* CTA */}
      <section className="py-24">
        <div className="max-w-3xl mx-auto px-4 sm:px-6 lg:px-8 text-center">
          <motion.div initial="hidden" whileInView="visible" viewport={{ once: true }} variants={stagger}>
            <motion.h2 variants={fadeUp} className="font-serif text-4xl font-bold mb-4">
              Not sure which tier fits?
            </motion.h2>
            <motion.p variants={fadeUp} className="text-muted-foreground mb-8 max-w-md mx-auto">
              Book a free 30-minute discovery call. We'll tell you exactly which tier makes sense — and what to watch out for.
            </motion.p>
            <motion.div variants={fadeUp} className="flex flex-col sm:flex-row gap-4 justify-center">
              <Link href="/contact">
                <motion.button
                  whileHover={{ scale: 1.03, y: -2 }}
                  whileTap={{ scale: 0.97 }}
                  className="flex items-center gap-2 px-8 py-3 rounded-xl bg-primary text-primary-foreground font-semibold shadow-lg shadow-primary/20"
                >
                  Book a free call
                  <ArrowRight size={16} />
                </motion.button>
              </Link>
              <Link href="/contact">
                <motion.button
                  whileHover={{ scale: 1.03 }}
                  whileTap={{ scale: 0.97 }}
                  className="flex items-center gap-2 px-8 py-3 rounded-xl border border-border font-semibold text-sm hover:bg-secondary transition-colors"
                >
                  Use the Project Estimator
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
