import { useState, useMemo } from "react";
import { motion, AnimatePresence } from "framer-motion";
import { Link } from "wouter";
import {
  ChevronDown, Search, ArrowRight, MessageCircle,
  DollarSign, Clock, Code2, Shield, Wrench, Users
} from "lucide-react";
import Footer from "@/components/Footer";
import Seo from "@/components/Seo";
import { makeBreadcrumb, makeFaqSchema } from "@/lib/seo-helpers";

const fadeUp = {
  hidden: { opacity: 0, y: 24 },
  visible: { opacity: 1, y: 0, transition: { duration: 0.45, ease: "easeOut" as const } },
};
const stagger = { hidden: {}, visible: { transition: { staggerChildren: 0.06 } } };

interface FAQItem {
  q: string;
  a: string;
}
interface FAQCategory {
  id: string;
  label: string;
  icon: React.ElementType;
  color: string;
  items: FAQItem[];
}

const categories: FAQCategory[] = [
  {
    id: "pricing",
    label: "Pricing",
    icon: DollarSign,
    color: "text-zinc-400 bg-zinc-500/10",
    items: [
      {
        q: "How do you price projects?",
        a: "We price projects as fixed-fee engagements after a scoping call and discovery phase. You'll receive a detailed proposal with a single number — no hourly tracking, no surprise invoices. Pricing is based on scope, complexity, and team composition. Most projects fall between ₹12.5L and ₹1.25Cr depending on size.",
      },
      {
        q: "Can I see a rough budget range before committing to a discovery phase?",
        a: "Yes. After a 30-minute intro call, we'll give you a ballpark range — typically a ₹16L–₹25L spread that narrows once we've scoped the work. We won't ask you to sign anything before you know roughly what to expect.",
      },
      {
        q: "Do you offer payment plans?",
        a: "Our standard structure is 40% upfront, 40% at mid-project milestone, and 20% on delivery. For larger engagements (₹42L+) we can structure payments across monthly milestones. We don't offer deferred or post-launch-only payment terms.",
      },
      {
        q: "What's included in the quoted price?",
        a: "Everything needed to ship: design, engineering, project management, QA, deployment, and a handoff session. We don't charge separately for revisions within scope, internal meetings, or bug fixes on code we wrote. What's not included: third-party licenses, cloud hosting costs, and work that falls clearly outside the agreed scope.",
      },
      {
        q: "Do you offer retainer arrangements?",
        a: "Yes. After a project ships, many clients move to a monthly retainer for ongoing development, feature additions, and support. Retainers start at ₹3.3L/month and include a set number of developer and design hours with a dedicated point of contact.",
      },
    ],
  },
  {
    id: "process",
    label: "Process",
    icon: Clock,
    color: "text-primary bg-primary/10",
    items: [
      {
        q: "What does the engagement process look like?",
        a: "It starts with a 30-minute intro call. If there's a fit, we move to a paid discovery phase (typically 1–2 weeks) where we define scope, architecture, and a detailed roadmap. Then we move into build — typically 2-week sprints with a live demo every Friday. You'll always know exactly what was shipped and what's next.",
      },
      {
        q: "How long does a typical project take?",
        a: "An MVP or focused product build typically takes 6–12 weeks. A more complex platform — with multiple user roles, integrations, and custom infrastructure — runs 16–28 weeks. We publish milestones in the proposal and track against them weekly. If a delay is coming, you'll know before it happens, not after.",
      },
      {
        q: "How involved do I need to be during the project?",
        a: "We ask for roughly 2–3 hours per week from your side: a weekly demo (30 min), async feedback on designs or questions (1–2 hrs). You don't need to manage us or run standups. We own the delivery — we just need access to your context and decisions when they arise.",
      },
      {
        q: "How do you handle scope changes?",
        a: "Small scope adjustments are part of every project — we absorb reasonable changes without renegotiating. If a request materially changes the scope (different feature set, additional integrations, new user flows), we'll flag it clearly, estimate the impact, and give you the choice: add it to scope with a change order, defer it to a phase 2, or drop something else to make room. No surprises.",
      },
      {
        q: "Do you work with clients in different time zones?",
        a: "Yes. Our team is distributed and we've worked with clients across the US, UK, Europe, Southeast Asia, and Australia. We establish async-first communication with at least two overlapping hours per week for live calls. We use Loom for async updates, Linear for task tracking, and Slack or email depending on your preference.",
      },
      {
        q: "Can I start with a small pilot project?",
        a: "Absolutely — and we encourage it. A focused MVP or a single feature build is a low-risk way to evaluate how we work together before committing to a larger engagement. Many of our best long-term client relationships started with a ₹12.5L–₹21L pilot.",
      },
    ],
  },
  {
    id: "technical",
    label: "Technical",
    icon: Code2,
    color: "text-zinc-400 bg-zinc-500/10",
    items: [
      {
        q: "What technologies do you build with?",
        a: "We're technology-pragmatic, not technology-dogmatic. Our default stack for web apps is React + TypeScript on the frontend and Node.js or Python on the backend, deployed on AWS or GCP. For mobile, we use React Native (Expo). For data-heavy or ML applications, we use Python-first stacks. If you have an existing stack you need us to work within, we'll evaluate fit and be honest if it's a problem.",
      },
      {
        q: "Will the code be maintainable by my own team after launch?",
        a: "That's a core requirement, not an afterthought. We write clean, documented, conventional code. We avoid unnecessary abstractions, clever patterns, and single-engineer knowledge concentration. Every project ships with: a README that covers local setup and deployment, API documentation, and a handoff session where we walk your team through the codebase. The goal is that any competent engineer can maintain and extend it.",
      },
      {
        q: "Do you build with AI or LLM features?",
        a: "Yes. We've integrated OpenAI, Anthropic, and open-source models (Llama, Mistral) into production products — for document analysis, chat interfaces, semantic search, and automated workflows. We're realistic about what AI can and can't do reliably in production, and we'll push back if a use case isn't a good fit.",
      },
      {
        q: "Can you work with an existing codebase?",
        a: "Yes, though we'll start with a technical audit. We need to assess the current architecture, test coverage, technical debt, and deployment setup before we can estimate work accurately. Depending on what we find, we may recommend refactoring certain areas first — not to pad scope, but because building on an unstable foundation creates problems downstream.",
      },
      {
        q: "What does your QA process look like?",
        a: "Every feature goes through functional testing by the developer who built it, a second-pass code review, and QA against an agreed acceptance criteria list. For larger projects we set up automated test suites for critical paths. We don't ship code that hasn't been reviewed. We also run cross-browser and responsive testing before any milestone delivery.",
      },
    ],
  },
  {
    id: "legal",
    label: "Legal & IP",
    icon: Shield,
    color: "text-zinc-400 bg-zinc-500/10",
    items: [
      {
        q: "Who owns the code after the project is done?",
        a: "You do, fully. On final payment, all intellectual property — code, designs, documentation — transfers to you. There are no licensing fees, no revenue shares, no clauses that give us rights to the work. We retain the right to reference the project in our portfolio unless you explicitly request otherwise.",
      },
      {
        q: "Do you sign NDAs?",
        a: "Yes. We sign NDAs before any detailed technical or business discussion if requested. We also have a standard mutual NDA we can use if you don't have your own. This is routine for us — we work on sensitive, competitive products regularly.",
      },
      {
        q: "What does your contract cover?",
        a: "Our standard contract covers: scope and deliverables, payment schedule and terms, IP transfer, confidentiality, dispute resolution, and liability caps. It's a plain-English document — not a wall of legal obscurity. You can involve a lawyer to review it; that's normal and expected.",
      },
      {
        q: "What happens if we're not happy with the work?",
        a: "We have a revision process built into every project phase, and our weekly demo rhythm is specifically designed to catch misalignments early. If a deliverable doesn't match the agreed spec, we fix it at no additional cost. We've never walked away from a project without resolution. If there's a genuine dispute, our contract provides for mediation before any legal action.",
      },
    ],
  },
  {
    id: "postlaunch",
    label: "Post-Launch",
    icon: Wrench,
    color: "text-zinc-400 bg-zinc-500/10",
    items: [
      {
        q: "What support do you provide after launch?",
        a: "Every project includes a 30-day post-launch warranty period. During this time, we fix any bugs in code we wrote at no charge and provide support for deployment issues. After 30 days, ongoing support is available through a retainer or time-and-materials arrangement.",
      },
      {
        q: "Will you help us scale if the product takes off?",
        a: "Yes, and this is something we design for from the start. We don't build products that can only handle a few hundred users. That said, scaling a product involves both engineering and product decisions — we're a resource in that process, not a crutch. We'll be honest if a scaling challenge requires dedicated in-house infrastructure engineering.",
      },
      {
        q: "Can you train my team to use and maintain what you build?",
        a: "Yes. We include a structured handoff session at the end of every project: a recorded walkthrough of the codebase, deployment process, and any admin tooling. For content-managed sites, we include CMS training. If your team needs deeper technical onboarding, we offer extended handoff sessions as an add-on.",
      },
      {
        q: "Do you help with hosting and infrastructure setup?",
        a: "Yes. We set up hosting, CI/CD pipelines, environment configurations, monitoring, and alerting as part of deployment. We document everything and make sure credentials are handed off cleanly. We recommend you own your own cloud accounts (AWS, GCP, Vercel, etc.) from day one — we operate inside them, not as gatekeepers.",
      },
    ],
  },
  {
    id: "working",
    label: "Working Together",
    icon: Users,
    color: "text-teal-500 bg-teal-500/10",
    items: [
      {
        q: "How do I know if Forge Studio is the right fit?",
        a: "We're a strong fit if you're building a custom digital product, need a team that can handle both design and engineering, and want a structured process with clear deliverables. We're probably not the right fit if you need a quick commodity website at the lowest possible price, need one specific freelance skill in isolation, or want to micromanage the day-to-day development process.",
      },
      {
        q: "How many projects do you run at the same time?",
        a: "We run 3–4 concurrent projects maximum. This isn't a scalability limit — it's a deliberate quality decision. Every client gets access to senior people, not a team of juniors supervised by a single experienced lead. We'd rather turn work away than spread thin.",
      },
      {
        q: "Will I work with the founders or get handed off to junior staff?",
        a: "You'll meet with a founder at kickoff and at key project milestones. Day-to-day project management is handled by a senior lead who stays on the project from start to finish. We don't do a bait-and-switch where a founder sells the project and disappears. The team you meet is the team that builds.",
      },
      {
        q: "What's the fastest you've shipped a product?",
        a: "Our fastest MVP-to-live was 3 weeks for a focused internal tool. A well-scoped external product with auth, a database, and a polished UI typically takes 6–8 weeks. Speed comes from clear scope — the more ambiguity in the brief, the more time we spend resolving it rather than building.",
      },
    ],
  },
];

function AccordionItem({
  item,
  isOpen,
  onToggle,
  testId,
}: {
  item: FAQItem;
  isOpen: boolean;
  onToggle: () => void;
  testId?: string;
}) {
  return (
    <motion.div
      layout
      className="border border-border rounded-2xl overflow-hidden bg-card"
      data-testid={testId}
    >
      <button
        onClick={onToggle}
        className="w-full flex items-start justify-between gap-4 px-6 py-5 text-left hover:bg-secondary/40 transition-colors"
        aria-expanded={isOpen}
      >
        <span className={`font-semibold text-sm md:text-base leading-snug transition-colors ${isOpen ? "text-primary" : "text-foreground"}`}>
          {item.q}
        </span>
        <motion.div
          animate={{ rotate: isOpen ? 180 : 0 }}
          transition={{ duration: 0.25, ease: "easeInOut" }}
          className="flex-shrink-0 mt-0.5"
        >
          <ChevronDown size={18} className={isOpen ? "text-primary" : "text-muted-foreground"} />
        </motion.div>
      </button>

      <AnimatePresence initial={false}>
        {isOpen && (
          <motion.div
            initial={{ height: 0, opacity: 0 }}
            animate={{ height: "auto", opacity: 1 }}
            exit={{ height: 0, opacity: 0 }}
            transition={{ duration: 0.28, ease: "easeInOut" }}
            className="overflow-hidden"
          >
            <div className="px-6 pb-6 pt-1">
              <div className="h-px bg-border mb-4" />
              <p className="text-sm text-muted-foreground leading-relaxed">{item.a}</p>
            </div>
          </motion.div>
        )}
      </AnimatePresence>
    </motion.div>
  );
}

export default function FAQ() {
  const [openId, setOpenId] = useState<string | null>(null);
  const [activeCategory, setActiveCategory] = useState<string>("all");
  const [query, setQuery] = useState("");

  const toggle = (id: string) => setOpenId((prev) => (prev === id ? null : id));

  const filtered = useMemo(() => {
    const q = query.toLowerCase().trim();
    return categories
      .filter((cat) => activeCategory === "all" || cat.id === activeCategory)
      .map((cat) => ({
        ...cat,
        items: cat.items.filter(
          (item) =>
            !q ||
            item.q.toLowerCase().includes(q) ||
            item.a.toLowerCase().includes(q)
        ),
      }))
      .filter((cat) => cat.items.length > 0);
  }, [activeCategory, query]);

  const totalVisible = filtered.reduce((n, c) => n + c.items.length, 0);

  const faqSchema = makeFaqSchema(
    categories.flatMap((c) => c.items).slice(0, 20)
  );

  return (
    <div className="min-h-screen bg-background">
      <Seo
        title="FAQ"
        description="Common questions about working with Forge Studio — pricing, process, technical approach, intellectual property, and post-launch support."
        path="/faq"
        jsonLd={[makeBreadcrumb([{ name: "FAQ", href: "/faq" }]), faqSchema]}
      />

      {/* Hero */}
      <section className="pt-32 pb-16 bg-secondary/30 relative overflow-hidden">
        <div className="absolute inset-0 -z-10">
          <div className="absolute top-0 left-1/3 w-96 h-96 rounded-full bg-primary/5 blur-3xl" />
          <div className="absolute bottom-0 right-1/4 w-64 h-64 rounded-full bg-foreground/3 blur-3xl" />
        </div>
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <motion.div initial="hidden" animate="visible" variants={stagger} className="max-w-3xl">
            <motion.span variants={fadeUp} className="inline-block text-xs font-semibold uppercase tracking-widest text-primary mb-4">
              FAQ
            </motion.span>
            <motion.h1 variants={fadeUp} className="font-serif text-5xl md:text-6xl font-bold leading-tight mb-6">
              Questions we get{" "}
              <span className="text-transparent bg-clip-text bg-gradient-to-r from-foreground to-muted-foreground">
                all the time
              </span>
            </motion.h1>
            <motion.p variants={fadeUp} className="text-lg text-muted-foreground leading-relaxed max-w-2xl mb-8">
              Pricing, process, code ownership, timelines — honest answers to the things every prospect wants to know before they reach out.
            </motion.p>

            {/* Search */}
            <motion.div variants={fadeUp} className="relative max-w-lg">
              <Search size={16} className="absolute left-4 top-1/2 -translate-y-1/2 text-muted-foreground" />
              <input
                type="text"
                placeholder="Search questions…"
                value={query}
                onChange={(e) => { setQuery(e.target.value); setActiveCategory("all"); }}
                className="w-full pl-11 pr-4 py-3 rounded-xl border border-border bg-card text-sm placeholder:text-muted-foreground focus:outline-none focus:ring-2 focus:ring-primary/40 focus:border-primary transition-all"
                data-testid="faq-search"
              />
              {query && (
                <button
                  onClick={() => setQuery("")}
                  className="absolute right-3 top-1/2 -translate-y-1/2 text-xs text-muted-foreground hover:text-foreground transition-colors px-1"
                >
                  Clear
                </button>
              )}
            </motion.div>
          </motion.div>
        </div>
      </section>

      {/* Content */}
      <section className="py-16">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="grid grid-cols-1 lg:grid-cols-[220px_1fr] gap-10 items-start">

            {/* Sidebar nav */}
            <aside className="hidden lg:block sticky top-[112px]">
              <nav className="space-y-1" aria-label="FAQ categories">
                <button
                  onClick={() => { setActiveCategory("all"); setQuery(""); }}
                  className={`w-full flex items-center gap-2.5 px-3 py-2 rounded-xl text-sm font-medium transition-all text-left ${
                    activeCategory === "all" && !query
                      ? "bg-primary/10 text-primary"
                      : "text-muted-foreground hover:text-foreground hover:bg-secondary"
                  }`}
                  data-testid="nav-all"
                >
                  <MessageCircle size={15} />
                  All questions
                </button>
                {categories.map((cat) => (
                  <button
                    key={cat.id}
                    onClick={() => { setActiveCategory(cat.id); setQuery(""); }}
                    className={`w-full flex items-center gap-2.5 px-3 py-2 rounded-xl text-sm font-medium transition-all text-left ${
                      activeCategory === cat.id && !query
                        ? "bg-primary/10 text-primary"
                        : "text-muted-foreground hover:text-foreground hover:bg-secondary"
                    }`}
                    data-testid={`nav-${cat.id}`}
                  >
                    <cat.icon size={15} />
                    {cat.label}
                    <span className="ml-auto text-xs opacity-60">{cat.items.length}</span>
                  </button>
                ))}
              </nav>

              {/* Still have a question? */}
              <div className="mt-8 p-5 rounded-2xl bg-card border border-border">
                <MessageCircle size={18} className="text-primary mb-3" />
                <p className="text-sm font-semibold mb-1">Still have a question?</p>
                <p className="text-xs text-muted-foreground mb-4 leading-relaxed">We'll reply within one business day, no sales pressure.</p>
                <Link href="/contact">
                  <motion.button
                    whileHover={{ scale: 1.04 }}
                    whileTap={{ scale: 0.97 }}
                    className="w-full flex items-center justify-center gap-1.5 px-4 py-2.5 rounded-xl bg-primary text-primary-foreground text-xs font-semibold"
                    data-testid="sidebar-contact-cta"
                  >
                    Ask us directly
                    <ArrowRight size={13} />
                  </motion.button>
                </Link>
              </div>
            </aside>

            {/* Mobile category filter */}
            <div className="flex lg:hidden gap-2 overflow-x-auto pb-2 -mx-4 px-4 no-scrollbar">
              <button
                onClick={() => { setActiveCategory("all"); setQuery(""); }}
                className={`flex items-center gap-1.5 px-4 py-1.5 rounded-full text-xs font-medium whitespace-nowrap border transition-all ${
                  activeCategory === "all" && !query
                    ? "bg-primary text-primary-foreground border-primary"
                    : "border-border text-muted-foreground hover:text-foreground"
                }`}
              >
                All
              </button>
              {categories.map((cat) => (
                <button
                  key={cat.id}
                  onClick={() => { setActiveCategory(cat.id); setQuery(""); }}
                  className={`flex items-center gap-1.5 px-4 py-1.5 rounded-full text-xs font-medium whitespace-nowrap border transition-all ${
                    activeCategory === cat.id && !query
                      ? "bg-primary text-primary-foreground border-primary"
                      : "border-border text-muted-foreground hover:text-foreground"
                  }`}
                >
                  {cat.label}
                </button>
              ))}
            </div>

            {/* Accordion groups */}
            <div className="min-w-0">
              {/* Search result count */}
              {query && (
                <motion.p
                  initial={{ opacity: 0 }}
                  animate={{ opacity: 1 }}
                  className="text-sm text-muted-foreground mb-6"
                >
                  {totalVisible === 0
                    ? `No results for "${query}"`
                    : `${totalVisible} result${totalVisible !== 1 ? "s" : ""} for "${query}"`}
                </motion.p>
              )}

              {filtered.length === 0 && (
                <motion.div
                  initial={{ opacity: 0, y: 16 }}
                  animate={{ opacity: 1, y: 0 }}
                  className="text-center py-16"
                >
                  <p className="text-muted-foreground text-sm mb-4">Nothing matched your search.</p>
                  <button
                    onClick={() => setQuery("")}
                    className="text-primary text-sm underline underline-offset-2"
                  >
                    Clear search
                  </button>
                </motion.div>
              )}

              <motion.div
                layout
                className="space-y-10"
              >
                {filtered.map((cat) => (
                  <motion.div key={cat.id} layout initial="hidden" whileInView="visible" viewport={{ once: true }} variants={stagger}>
                    {/* Category heading */}
                    {!query && (
                      <motion.div variants={fadeUp} className="flex items-center gap-3 mb-5">
                        <div className={`w-8 h-8 rounded-xl ${cat.color} flex items-center justify-center flex-shrink-0`}>
                          <cat.icon size={15} />
                        </div>
                        <h2 className="font-serif text-xl font-bold">{cat.label}</h2>
                        <div className="flex-1 h-px bg-border ml-2" />
                      </motion.div>
                    )}

                    {/* Items */}
                    <div className="space-y-3">
                      {cat.items.map((item, i) => {
                        const id = `${cat.id}-${i}`;
                        return (
                          <motion.div key={id} variants={fadeUp}>
                            <AccordionItem
                              item={item}
                              isOpen={openId === id}
                              onToggle={() => toggle(id)}
                              testId={`faq-item-${id}`}
                            />
                          </motion.div>
                        );
                      })}
                    </div>
                  </motion.div>
                ))}
              </motion.div>
            </div>
          </div>
        </div>
      </section>

      {/* Bottom CTA */}
      <section className="py-20 bg-secondary/30">
        <div className="max-w-3xl mx-auto px-4 sm:px-6 lg:px-8 text-center">
          <motion.div
            initial="hidden"
            whileInView="visible"
            viewport={{ once: true }}
            variants={stagger}
          >
            <motion.div variants={fadeUp} className="w-12 h-12 rounded-2xl bg-primary/10 flex items-center justify-center mx-auto mb-6">
              <MessageCircle size={22} className="text-primary" />
            </motion.div>
            <motion.h2 variants={fadeUp} className="font-serif text-3xl md:text-4xl font-bold mb-4">
              Didn't find your answer?
            </motion.h2>
            <motion.p variants={fadeUp} className="text-muted-foreground mb-8 leading-relaxed">
              Ask us directly. We respond to every message within one business day — no bots, no form letters, no sales playbooks.
            </motion.p>
            <motion.div variants={fadeUp} className="flex flex-col sm:flex-row gap-4 justify-center">
              <Link href="/contact">
                <motion.button
                  whileHover={{ scale: 1.03, y: -2 }}
                  whileTap={{ scale: 0.97 }}
                  className="flex items-center gap-2 px-8 py-3 rounded-xl bg-primary text-primary-foreground font-semibold shadow-lg hover:shadow-primary/30 transition-all"
                  data-testid="cta-contact"
                >
                  Send us a message
                  <ArrowRight size={16} />
                </motion.button>
              </Link>
              <Link href="/compare">
                <motion.button
                  whileHover={{ scale: 1.03 }}
                  whileTap={{ scale: 0.97 }}
                  className="flex items-center gap-2 px-8 py-3 rounded-xl border border-border font-semibold hover:bg-secondary transition-all"
                  data-testid="cta-compare"
                >
                  See how we compare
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
