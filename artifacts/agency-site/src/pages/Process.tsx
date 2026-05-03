import { useRef } from "react";
import { Link } from "wouter";
import { motion, useInView } from "framer-motion";
import Seo from "@/components/Seo";
import { makeBreadcrumb } from "@/lib/seo-helpers";
import {
  ArrowRight, CheckCircle2, Clock, Users, MessageSquare,
  Lightbulb, Code2, Rocket, HeartHandshake, Calendar,
  FileText, Zap, Shield
} from "lucide-react";
import Footer from "@/components/Footer";

const fadeUp = {
  hidden: { opacity: 0, y: 32 },
  visible: { opacity: 1, y: 0, transition: { duration: 0.55, ease: "easeOut" as const } },
};
const stagger = { hidden: {}, visible: { transition: { staggerChildren: 0.1 } } };

// ─── Data ─────────────────────────────────────────────────────────────────────

const phases = [
  {
    number: "01",
    label: "Discovery",
    duration: "Week 1",
    icon: Lightbulb,
    color: "text-zinc-400",
    bg: "bg-zinc-500/10",
    border: "border-amber-400/20",
    accent: "from-zinc-500 to-zinc-700",
    tagline: "We understand before we build.",
    desc: "We spend time understanding your business, your users, and the real problem you need solved — not just the feature list you've written down. This phase often uncovers the most valuable insights.",
    deliverables: [
      "30-min intro call (free, no commitment)",
      "Stakeholder interviews & goal alignment",
      "User persona and journey mapping",
      "Technical constraints audit",
      "Competitive landscape review",
    ],
    outcome: "A shared understanding of what we're building and why — documented in a brief that both sides sign off on.",
  },
  {
    number: "02",
    label: "Strategy & Scoping",
    duration: "Week 2",
    icon: FileText,
    color: "text-zinc-400",
    bg: "bg-zinc-500/10",
    border: "border-blue-400/20",
    accent: "from-blue-400 to-indigo-500",
    tagline: "No surprises. Ever.",
    desc: "We translate everything from Discovery into a concrete plan: architecture decisions, technology choices, a milestone roadmap, and a fixed-fee proposal. You know exactly what you're getting and when.",
    deliverables: [
      "Technology & architecture recommendation",
      "Detailed scope of work document",
      "Milestone-based project roadmap",
      "Fixed-fee proposal (no hourly billing)",
      "Risk register with mitigations",
    ],
    outcome: "A signed Statement of Work. You know the cost, the timeline, and what gets built before a single line of code is written.",
  },
  {
    number: "03",
    label: "Design",
    duration: "Weeks 3 – 5",
    icon: Users,
    color: "text-zinc-400",
    bg: "bg-zinc-500/10",
    border: "border-purple-400/20",
    accent: "from-purple-400 to-violet-500",
    tagline: "Design is problem-solving, not decoration.",
    desc: "Our designers work directly with your team to produce wireframes, a design system, and high-fidelity screens. Every decision is grounded in how real users think — not what looks impressive in a portfolio.",
    deliverables: [
      "Information architecture & user flows",
      "Low-fidelity wireframes",
      "Design system (colours, type, components)",
      "High-fidelity Figma prototypes",
      "Usability review & iteration round",
    ],
    outcome: "Approved, developer-ready Figma files that engineering can build from without ambiguity.",
  },
  {
    number: "04",
    label: "Build",
    duration: "Weeks 6 – 16",
    icon: Code2,
    color: "text-zinc-400",
    bg: "bg-zinc-500/10",
    border: "border-green-400/20",
    accent: "from-green-400 to-emerald-500",
    tagline: "Iterative. Transparent. Tested.",
    desc: "Engineering runs in two-week sprints. You get a demo every Friday. Every feature is tested before it ships internally. We write code we'd be happy to hand off — documented, typed, and covered by tests.",
    deliverables: [
      "Weekly Friday demos (live or recorded)",
      "Continuous integration pipeline",
      "Automated test suite (unit + integration)",
      "Staging environment for client review",
      "Async Slack channel for daily updates",
    ],
    outcome: "A fully functional, tested product running in a staging environment — ready for your sign-off before we go live.",
  },
  {
    number: "05",
    label: "Launch",
    duration: "Week 17 – 18",
    icon: Rocket,
    color: "text-primary",
    bg: "bg-primary/10",
    border: "border-primary/20",
    accent: "from-foreground to-muted-foreground",
    tagline: "Smooth go-lives, not stressful ones.",
    desc: "We handle the deployment, run performance audits, set up monitoring and alerting, and stay on-call for 30 days post-launch. The goal is a go-live that feels like a non-event.",
    deliverables: [
      "Production deployment & DNS cutover",
      "Performance & accessibility audit",
      "Error monitoring setup (Sentry / similar)",
      "Analytics & uptime monitoring",
      "30-day post-launch support window",
    ],
    outcome: "A live product with monitoring in place, a runbook for your team, and us standing by for anything unexpected.",
  },
  {
    number: "06",
    label: "Handoff & Beyond",
    duration: "Week 19+",
    icon: HeartHandshake,
    color: "text-zinc-400",
    bg: "bg-zinc-500/10",
    border: "border-rose-400/20",
    accent: "from-rose-400 to-pink-500",
    tagline: "You own it. We'll still be here.",
    desc: "We hand over everything — source code, documentation, credentials, a walkthrough session with your team. If you want ongoing support or future development, we offer retainer and enhancement plans.",
    deliverables: [
      "Full source code transfer (your repo)",
      "Technical documentation & README",
      "1-hour team walkthrough / knowledge transfer",
      "Infrastructure & credentials handoff",
      "Optional: retainer or enhancement plan",
    ],
    outcome: "You have full ownership and the knowledge to operate, extend, or hand to any future team with confidence.",
  },
];

const principles = [
  {
    icon: MessageSquare,
    title: "No black boxes",
    desc: "You get a Slack channel, weekly demos, and an honest status every Friday. If something slips, you hear about it from us — not when you check in.",
    color: "text-zinc-400",
    bg: "bg-zinc-500/10",
  },
  {
    icon: Shield,
    title: "Fixed fees only",
    desc: "We don't do hourly billing. You get a number, you agree to it, and that's what you pay. Scope changes are quoted and approved before work starts.",
    color: "text-zinc-400",
    bg: "bg-zinc-500/10",
  },
  {
    icon: Zap,
    title: "Bias toward shipping",
    desc: "We make decisions quickly and ship working software early. A prototype in users' hands beats a perfect design in Figma every time.",
    color: "text-zinc-400",
    bg: "bg-zinc-500/10",
  },
  {
    icon: CheckCircle2,
    title: "Quality is non-negotiable",
    desc: "Every feature is tested. Every PR is reviewed. We write code we'd be proud to maintain — because we often are the team maintaining it.",
    color: "text-zinc-400",
    bg: "bg-zinc-500/10",
  },
];

const faqs = [
  {
    q: "How long does a typical project take?",
    a: "Most projects run 12 – 20 weeks end-to-end. A focused MVP can ship in 8 weeks; a complex platform may take 28+. We give you a concrete estimate in the Scoping phase before you commit.",
  },
  {
    q: "What if my requirements change mid-project?",
    a: "Scope changes happen. We handle them through a simple change-request process: you describe what you want changed, we quote the impact on time and cost, and you approve before we proceed. Nothing changes without your sign-off.",
  },
  {
    q: "Do I need to have a technical background to work with you?",
    a: "Not at all. We translate everything into plain language. You don't need to know what a microservice is — you just need to know what your business needs to do.",
  },
  {
    q: "Can you work with our existing codebase?",
    a: "Yes. We regularly step into existing codebases for audits, refactors, or feature additions. We'll do a code review in the Discovery phase and give you an honest assessment before we commit.",
  },
  {
    q: "What happens after the project ends?",
    a: "You get full ownership of everything we built. We offer retainer plans for ongoing maintenance, bug fixes, and future features — but there's no lock-in. You're free to take the code elsewhere.",
  },
];

// ─── Sub-components ────────────────────────────────────────────────────────────

function PhaseCard({ phase, index }: { phase: typeof phases[0]; index: number }) {
  const ref = useRef<HTMLDivElement>(null);
  const inView = useInView(ref, { once: true, margin: "-80px" });
  const Icon = phase.icon;

  return (
    <motion.div
      ref={ref}
      initial="hidden"
      animate={inView ? "visible" : "hidden"}
      variants={stagger}
      className="grid grid-cols-1 lg:grid-cols-2 gap-10 items-start"
    >
      {/* Left — meta */}
      <motion.div variants={fadeUp} className={index % 2 === 0 ? "" : "lg:order-2"}>
        <div className="flex items-center gap-4 mb-5">
          <div className={`p-3 rounded-2xl ${phase.bg} border ${phase.border}`}>
            <Icon size={22} className={phase.color} />
          </div>
          <div>
            <span className="text-xs font-bold uppercase tracking-widest text-muted-foreground">
              Phase {phase.number}
            </span>
            <div className="flex items-center gap-2 mt-0.5">
              <Clock size={11} className="text-muted-foreground" />
              <span className="text-xs text-muted-foreground">{phase.duration}</span>
            </div>
          </div>
        </div>

        <h3 className="font-serif text-3xl font-bold mb-2">{phase.label}</h3>
        <p className={`text-sm font-semibold mb-4 ${phase.color}`}>{phase.tagline}</p>
        <p className="text-muted-foreground leading-relaxed mb-6 text-sm">{phase.desc}</p>

        <div className="p-4 rounded-xl bg-secondary/40 border border-border">
          <p className="text-xs font-bold uppercase tracking-widest text-muted-foreground mb-2">
            Outcome
          </p>
          <p className="text-sm text-foreground leading-relaxed">{phase.outcome}</p>
        </div>
      </motion.div>

      {/* Right — deliverables */}
      <motion.div variants={fadeUp} className={index % 2 === 0 ? "" : "lg:order-1"}>
        <div className="p-6 rounded-2xl bg-card border border-border">
          <p className="text-xs font-bold uppercase tracking-widest text-muted-foreground mb-4">
            What you get
          </p>
          <ul className="space-y-3">
            {phase.deliverables.map((d) => (
              <li key={d} className="flex items-start gap-3">
                <CheckCircle2 size={15} className={`${phase.color} mt-0.5 flex-shrink-0`} />
                <span className="text-sm text-foreground leading-snug">{d}</span>
              </li>
            ))}
          </ul>
        </div>
      </motion.div>
    </motion.div>
  );
}

function FAQ({ q, a }: { q: string; a: string }) {
  return (
    <details className="group border-b border-border py-5 cursor-pointer">
      <summary className="flex items-center justify-between gap-4 list-none">
        <span className="font-medium text-foreground text-sm sm:text-base">{q}</span>
        <ArrowRight
          size={16}
          className="text-muted-foreground flex-shrink-0 transition-transform duration-300 group-open:rotate-90"
        />
      </summary>
      <p className="mt-3 text-sm text-muted-foreground leading-relaxed pr-6">{a}</p>
    </details>
  );
}

// ─── Page ──────────────────────────────────────────────────────────────────────

export default function Process() {
  return (
    <div className="min-h-screen bg-background">
      <Seo
        title="Our Process"
        description="How we take your idea from discovery to a live product — six phases, fixed fees, weekly demos, and no black boxes. Discovery to launch in 12–20 weeks."
        path="/process"
        jsonLd={makeBreadcrumb([{ name: "Our Process", href: "/process" }])}
      />

      {/* Hero */}
      <section className="pt-32 pb-20 bg-secondary/30 relative overflow-hidden">
        <div className="absolute inset-0 -z-10">
          <div className="absolute top-0 left-1/3 w-[500px] h-[500px] rounded-full bg-primary/5 blur-3xl" />
          <div className="absolute bottom-0 right-1/4 w-96 h-96 rounded-full bg-foreground/3 blur-3xl" />
        </div>
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <motion.div initial="hidden" animate="visible" variants={stagger} className="max-w-3xl">
            <motion.span variants={fadeUp} className="inline-block text-xs font-bold uppercase tracking-widest text-primary mb-4">
              Our Process
            </motion.span>
            <motion.h1 variants={fadeUp} className="font-serif text-5xl sm:text-6xl lg:text-7xl font-bold leading-tight mb-6">
              How we turn your idea into{" "}
              <span className="text-transparent bg-clip-text bg-gradient-to-r from-foreground to-muted-foreground">
                a live product
              </span>
            </motion.h1>
            <motion.p variants={fadeUp} className="text-lg text-muted-foreground leading-relaxed mb-10 max-w-2xl">
              Six phases. No black boxes. Every step is documented, every decision explained, and you're involved at every milestone — not just the kickoff and the launch.
            </motion.p>
            <motion.div variants={fadeUp} className="flex flex-wrap items-center gap-4">
              <Link href="/contact">
                <motion.span
                  whileHover={{ scale: 1.02 }}
                  whileTap={{ scale: 0.97 }}
                  className="inline-flex items-center gap-2 px-6 py-3 rounded-xl bg-primary text-primary-foreground font-semibold shadow-lg shadow-primary/25 cursor-pointer"
                >
                  Start a project <ArrowRight size={16} />
                </motion.span>
              </Link>
              <Link href="/availability">
                <motion.span
                  whileHover={{ scale: 1.02 }}
                  whileTap={{ scale: 0.97 }}
                  className="inline-flex items-center gap-2 px-6 py-3 rounded-xl border border-border font-semibold hover:bg-secondary transition-colors cursor-pointer"
                >
                  <Calendar size={16} />
                  Book a free call
                </motion.span>
              </Link>
            </motion.div>
          </motion.div>
        </div>
      </section>

      {/* Timeline overview */}
      <section className="py-16 border-b border-border bg-background">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="flex flex-wrap gap-3 justify-center">
            {phases.map((p) => {
              const Icon = p.icon;
              return (
                <div
                  key={p.number}
                  className={`flex items-center gap-2.5 px-4 py-2.5 rounded-xl border ${p.border} ${p.bg}`}
                >
                  <Icon size={14} className={p.color} />
                  <span className="text-xs font-semibold text-foreground">{p.label}</span>
                  <span className="text-xs text-muted-foreground hidden sm:block">· {p.duration}</span>
                </div>
              );
            })}
          </div>
        </div>
      </section>

      {/* Phase cards */}
      <section className="py-24">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 space-y-28">
          {phases.map((phase, i) => (
            <PhaseCard key={phase.number} phase={phase} index={i} />
          ))}
        </div>
      </section>

      {/* Principles */}
      <section className="py-24 bg-secondary/30 border-y border-border">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <motion.div
            initial="hidden"
            whileInView="visible"
            viewport={{ once: true, margin: "-80px" }}
            variants={stagger}
            className="text-center mb-14"
          >
            <motion.span variants={fadeUp} className="inline-block text-xs font-bold uppercase tracking-widest text-primary mb-3">
              How we work
            </motion.span>
            <motion.h2 variants={fadeUp} className="font-serif text-4xl font-bold">
              Principles behind the process
            </motion.h2>
          </motion.div>

          <motion.div
            initial="hidden"
            whileInView="visible"
            viewport={{ once: true, margin: "-80px" }}
            variants={stagger}
            className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-6"
          >
            {principles.map((p) => {
              const Icon = p.icon;
              return (
                <motion.div
                  key={p.title}
                  variants={fadeUp}
                  className="p-6 rounded-2xl bg-card border border-border"
                >
                  <div className={`p-2.5 rounded-xl ${p.bg} w-fit mb-4`}>
                    <Icon size={18} className={p.color} />
                  </div>
                  <h3 className="font-semibold text-sm mb-2">{p.title}</h3>
                  <p className="text-xs text-muted-foreground leading-relaxed">{p.desc}</p>
                </motion.div>
              );
            })}
          </motion.div>
        </div>
      </section>

      {/* FAQ */}
      <section className="py-24">
        <div className="max-w-3xl mx-auto px-4 sm:px-6 lg:px-8">
          <motion.div
            initial="hidden"
            whileInView="visible"
            viewport={{ once: true, margin: "-80px" }}
            variants={stagger}
            className="mb-12"
          >
            <motion.span variants={fadeUp} className="inline-block text-xs font-bold uppercase tracking-widest text-primary mb-3">
              Common questions
            </motion.span>
            <motion.h2 variants={fadeUp} className="font-serif text-4xl font-bold">
              About how we work
            </motion.h2>
          </motion.div>

          <motion.div
            initial="hidden"
            whileInView="visible"
            viewport={{ once: true }}
            variants={stagger}
          >
            {faqs.map((faq) => (
              <motion.div key={faq.q} variants={fadeUp}>
                <FAQ {...faq} />
              </motion.div>
            ))}
          </motion.div>
        </div>
      </section>

      {/* CTA */}
      <section className="py-24 bg-foreground dark:bg-secondary text-background dark:text-foreground">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 text-center">
          <motion.div
            initial="hidden"
            whileInView="visible"
            viewport={{ once: true, margin: "-80px" }}
            variants={stagger}
          >
            <motion.span variants={fadeUp} className="inline-block text-xs font-bold uppercase tracking-widest text-primary mb-4">
              Ready to start?
            </motion.span>
            <motion.h2 variants={fadeUp} className="font-serif text-4xl sm:text-5xl font-bold mb-5">
              The first call is always free.
            </motion.h2>
            <motion.p variants={fadeUp} className="text-muted-foreground text-lg mb-10 max-w-xl mx-auto">
              30 minutes, no pitch, no commitment. We'll listen to your idea and tell you honestly if we're the right fit.
            </motion.p>
            <motion.div variants={fadeUp} className="flex flex-wrap items-center justify-center gap-4">
              <Link href="/availability">
                <motion.span
                  whileHover={{ scale: 1.02 }}
                  whileTap={{ scale: 0.97 }}
                  className="inline-flex items-center gap-2 px-8 py-3.5 rounded-xl bg-primary text-primary-foreground font-semibold shadow-xl shadow-primary/25 cursor-pointer"
                >
                  <Calendar size={16} />
                  Book a discovery call
                </motion.span>
              </Link>
              <Link href="/contact">
                <motion.span
                  whileHover={{ scale: 1.02 }}
                  whileTap={{ scale: 0.97 }}
                  className="inline-flex items-center gap-2 px-8 py-3.5 rounded-xl border border-border font-semibold hover:bg-secondary/10 transition-colors cursor-pointer"
                >
                  Send us a message <ArrowRight size={16} />
                </motion.span>
              </Link>
            </motion.div>
          </motion.div>
        </div>
      </section>

      <Footer />
    </div>
  );
}
