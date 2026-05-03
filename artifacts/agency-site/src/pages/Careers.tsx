import { useState } from "react";
import { Link } from "wouter";
import { motion, AnimatePresence } from "framer-motion";
import { ArrowRight, ChevronDown, MapPin, Clock, Wifi } from "lucide-react";
import {
  TbCode, TbServer, TbPalette, TbUsers,
  TbRocket, TbBrain, TbHeart, TbShieldCheck,
  TbCoffee, TbPlane, TbDeviceLaptop, TbCurrencyRupee,
  TbCircleCheck,
} from "react-icons/tb";
import Footer from "@/components/Footer";
import Seo from "@/components/Seo";
import { makeBreadcrumb } from "@/lib/seo-helpers";
import { fadeUp, stagger } from "@/lib/motion";

const roles = [
  {
    id: "frontend",
    icon: TbCode,
    title: "Senior Frontend Engineer",
    department: "Engineering",
    location: "Remote — India",
    type: "Full-time",
    experience: "4+ years",
    tagline: "Build interfaces that people actually enjoy using",
    desc: "We're looking for a senior frontend engineer who cares deeply about the craft. You'll work directly with clients and designers to build production-grade React applications — the kind of work you'll be proud to put in your portfolio.",
    responsibilities: [
      "Own frontend architecture decisions on 2–3 concurrent client projects",
      "Collaborate daily with product designers in Figma to bridge design and code",
      "Write maintainable, well-tested TypeScript with code reviews that make the whole team better",
      "Mentor mid-level engineers through pair programming and structured feedback",
      "Contribute to Forge's internal component library and tooling",
    ],
    requirements: [
      "Strong command of React, TypeScript, and modern CSS (Tailwind or similar)",
      "Experience with Framer Motion, animation libraries, or canvas/WebGL is a big plus",
      "Comfortable working with REST and GraphQL APIs",
      "You write tests and you mean it",
      "Clear written communicator — clients will see your words",
    ],
    salary: "₹32L – ₹52L",
  },
  {
    id: "backend",
    icon: TbServer,
    title: "Senior Backend Engineer",
    department: "Engineering",
    location: "Remote — India",
    type: "Full-time",
    experience: "4+ years",
    tagline: "Design systems that stay reliable at scale",
    desc: "You'll be the person our clients trust when things get hard. You design APIs that don't break, write migrations that don't lose data, and instrument systems so we know what's happening before the client does.",
    responsibilities: [
      "Design and implement RESTful and event-driven APIs for complex client products",
      "Architect database schemas (PostgreSQL, Redis) with an eye toward query performance",
      "Own CI/CD pipelines, container orchestration, and cloud infrastructure (AWS/GCP)",
      "Participate in on-call rotation with clear escalation paths — we keep this sane",
      "Write runbooks and postmortems that actually get read",
    ],
    requirements: [
      "Deep experience with Node.js (TypeScript) — Fastify or Express, doesn't matter",
      "PostgreSQL at production scale: migrations, indexing, query planning",
      "Comfortable in Docker, Kubernetes, and at least one major cloud",
      "Security-minded: you think about auth, rate limiting, and input validation by default",
      "Experience with message queues (SQS, Kafka, or similar) is a strong plus",
    ],
    salary: "₹34L – ₹56L",
  },
  {
    id: "designer",
    icon: TbPalette,
    title: "Product Designer",
    department: "Design",
    location: "Remote — India",
    type: "Full-time",
    experience: "3+ years",
    tagline: "Design for real people solving real problems",
    desc: "We don't want a pixel-pusher. We want someone who asks 'why' before opening Figma, who runs their own discovery sessions, and who measures success by whether the product works — not by how nice the mockups look.",
    responsibilities: [
      "Lead UX research and discovery: user interviews, journey mapping, competitive analysis",
      "Own design from low-fi wireframes to polished, dev-ready Figma handoff",
      "Build and maintain scalable design systems used across multiple client products",
      "Work directly with clients in design reviews — you present your own work",
      "Prototype interactive flows for usability testing with tools like Figma or ProtoPie",
    ],
    requirements: [
      "Strong portfolio showing product thinking, not just beautiful screens",
      "Figma expert — components, variables, auto-layout, and multi-brand libraries",
      "Experience running usability tests and synthesising findings into design decisions",
      "Basic understanding of HTML/CSS so you can have informed conversations with engineers",
      "Excellent written and verbal communication",
    ],
    salary: "₹24L – ₹42L",
  },
  {
    id: "em",
    icon: TbUsers,
    title: "Engagement Manager",
    department: "Client Success",
    location: "Remote — India",
    type: "Full-time",
    experience: "3+ years",
    tagline: "Be the reason clients come back",
    desc: "You're the thread that holds a project together. You keep engineering, design, and the client aligned — without micromanaging anyone. You spot misalignment before it becomes a problem, and you know when to escalate and when to handle it yourself.",
    responsibilities: [
      "Own the relationship with 3–5 active client accounts end-to-end",
      "Run sprint planning, weekly status calls, and quarterly business reviews",
      "Translate client requirements into clear, scoped work for the engineering team",
      "Track project health, flag risks early, and keep budgets on target",
      "Partner with business development to surface expansion opportunities",
    ],
    requirements: [
      "3+ years managing software delivery projects, ideally at an agency or consultancy",
      "Strong instincts for scope — you know when a client ask is a small tweak vs. a new feature",
      "Excellent communicator in English, both written and spoken",
      "Familiarity with Jira, Linear, or similar project tracking tools",
      "Technical background or deep curiosity — you don't need to code, but you need to understand",
    ],
    salary: "₹22L – ₹38L",
  },
];

const perks = [
  { icon: TbCurrencyRupee, title: "Competitive pay", desc: "Top-quartile salaries benchmarked against Indian and global markets. Reviewed annually." },
  { icon: TbDeviceLaptop, title: "Full remote", desc: "Work from anywhere in India. No mandatory office days, ever. We trust you to get things done." },
  { icon: TbPlane, title: "Annual retreat", desc: "Whole team, one destination, one week. Previous retreats: Coorg, Goa, Jim Corbett." },
  { icon: TbBrain, title: "Learning budget", desc: "₹1L per year for courses, conferences, books, or certifications — no approval needed." },
  { icon: TbHeart, title: "Health insurance", desc: "Comprehensive health cover for you and your immediate family. Zero deductible for regular care." },
  { icon: TbCoffee, title: "Async by default", desc: "No 9–5 rigidity. We care about outcomes, not hours. Meetings are few, written updates are common." },
];

const steps = [
  { num: "01", title: "Application", desc: "Send us your résumé and a short note on why Forge, not just any agency. We read every one." },
  { num: "02", title: "Intro call", desc: "30 minutes with the hiring manager. We want to understand how you think, not quiz you." },
  { num: "03", title: "Paid take-home", desc: "A focused, paid project (3–4 hrs). Real work, not puzzles. You keep your output either way." },
  { num: "04", title: "Team interview", desc: "Meet 2–3 people you'd work with daily. Two-way vetting — you're assessing us too." },
  { num: "05", title: "Offer", desc: "We move fast. If it's a fit, you'll have an offer within 5 business days of the final interview." },
];

function RoleCard({ role }: { role: (typeof roles)[0] }) {
  const [open, setOpen] = useState(false);

  return (
    <motion.div
      layout
      variants={fadeUp}
      className="rounded-2xl border border-border bg-card overflow-hidden"
    >
      <button
        onClick={() => setOpen((v) => !v)}
        className="w-full text-left p-6 sm:p-8 flex items-start gap-5 group"
      >
        <div className="w-11 h-11 rounded-xl bg-secondary flex items-center justify-center flex-shrink-0 mt-0.5 group-hover:bg-foreground group-hover:text-background transition-all duration-200">
          <role.icon size={22} />
        </div>
        <div className="flex-1 min-w-0">
          <div className="flex items-start justify-between gap-4">
            <div>
              <p className="text-xs font-semibold uppercase tracking-widest text-muted-foreground mb-1.5">
                {role.department}
              </p>
              <h3 className="font-serif text-xl font-bold mb-1">{role.title}</h3>
              <p className="text-sm text-muted-foreground">{role.tagline}</p>
            </div>
            <motion.div
              animate={{ rotate: open ? 180 : 0 }}
              transition={{ duration: 0.22 }}
              className="flex-shrink-0 mt-1"
            >
              <ChevronDown size={18} className="text-muted-foreground" />
            </motion.div>
          </div>
          <div className="flex items-center gap-4 mt-4 flex-wrap">
            <span className="flex items-center gap-1.5 text-xs text-muted-foreground">
              <MapPin size={12} />
              {role.location}
            </span>
            <span className="flex items-center gap-1.5 text-xs text-muted-foreground">
              <Clock size={12} />
              {role.type}
            </span>
            <span className="flex items-center gap-1.5 text-xs text-muted-foreground">
              <Wifi size={12} />
              {role.experience} experience
            </span>
            <span className="px-2.5 py-0.5 rounded-lg bg-secondary border border-border text-xs font-semibold text-foreground">
              {role.salary}
            </span>
          </div>
        </div>
      </button>

      <AnimatePresence initial={false}>
        {open && (
          <motion.div
            key="body"
            initial={{ height: 0, opacity: 0 }}
            animate={{ height: "auto", opacity: 1 }}
            exit={{ height: 0, opacity: 0 }}
            transition={{ duration: 0.28, ease: [0.22, 1, 0.36, 1] }}
            className="overflow-hidden"
          >
            <div className="px-6 sm:px-8 pb-8 pt-0 border-t border-border">
              <p className="text-muted-foreground mt-6 mb-8 leading-relaxed">{role.desc}</p>
              <div className="grid md:grid-cols-2 gap-8">
                <div>
                  <h4 className="text-xs font-bold uppercase tracking-widest text-muted-foreground mb-4">
                    What you'll do
                  </h4>
                  <ul className="space-y-3">
                    {role.responsibilities.map((r) => (
                      <li key={r} className="flex items-start gap-3 text-sm">
                        <TbCircleCheck size={16} className="text-foreground flex-shrink-0 mt-0.5" />
                        <span className="text-muted-foreground">{r}</span>
                      </li>
                    ))}
                  </ul>
                </div>
                <div>
                  <h4 className="text-xs font-bold uppercase tracking-widest text-muted-foreground mb-4">
                    What we're looking for
                  </h4>
                  <ul className="space-y-3">
                    {role.requirements.map((r) => (
                      <li key={r} className="flex items-start gap-3 text-sm">
                        <TbCircleCheck size={16} className="text-foreground flex-shrink-0 mt-0.5" />
                        <span className="text-muted-foreground">{r}</span>
                      </li>
                    ))}
                  </ul>
                </div>
              </div>
              <div className="mt-8 pt-6 border-t border-border flex flex-col sm:flex-row items-start sm:items-center justify-between gap-4">
                <p className="text-sm text-muted-foreground">
                  Interested? Send your résumé and a short note to{" "}
                  <a href="mailto:careers@forgestudio.io" className="text-primary underline underline-offset-2 hover:no-underline">
                    careers@forgestudio.io
                  </a>
                  , or use the button.
                </p>
                <Link href={`/contact?role=${role.id}`}>
                  <motion.button
                    whileHover={{ scale: 1.03, y: -1 }}
                    whileTap={{ scale: 0.97 }}
                    className="flex items-center gap-2 px-5 py-2.5 rounded-xl bg-primary text-primary-foreground font-semibold text-sm whitespace-nowrap"
                  >
                    Apply now
                    <ArrowRight size={14} />
                  </motion.button>
                </Link>
              </div>
            </div>
          </motion.div>
        )}
      </AnimatePresence>
    </motion.div>
  );
}

export default function Careers() {
  const breadcrumb = makeBreadcrumb([{ name: "Careers", href: "/careers" }]);

  return (
    <div className="min-h-screen bg-background pt-[104px]">
      <Seo
        title="Careers — Forge Studio"
        description="Join a small, senior team building real products for ambitious companies. Remote-first, deep work, and exceptional pay."
        jsonLd={breadcrumb}
      />

      {/* Hero */}
      <section className="py-20 sm:py-28 max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <motion.div initial="hidden" animate="visible" variants={stagger}>
          <motion.span
            variants={fadeUp}
            className="inline-block text-xs font-bold uppercase tracking-widest text-primary mb-6"
          >
            We're hiring
          </motion.span>
          <motion.h1
            variants={fadeUp}
            className="font-serif text-5xl sm:text-6xl lg:text-7xl font-bold leading-[1.05] tracking-tight mb-6 max-w-3xl"
          >
            Do the best work
            <br />
            <span className="text-muted-foreground/40">of your career.</span>
          </motion.h1>
          <motion.p
            variants={fadeUp}
            className="text-lg text-muted-foreground max-w-xl leading-relaxed mb-10"
          >
            Forge Studio is a small, senior team. No layers of management, no junior handoffs, no death-march sprints. Just hard problems, great people, and work worth putting in your portfolio.
          </motion.p>
          <motion.div variants={fadeUp} className="flex items-center gap-6 flex-wrap">
            <div className="flex items-center gap-2 text-sm text-muted-foreground">
              <TbRocket size={16} className="text-foreground" />
              <span>4 open roles</span>
            </div>
            <div className="flex items-center gap-2 text-sm text-muted-foreground">
              <Wifi size={14} className="text-foreground" />
              <span>Fully remote</span>
            </div>
            <div className="flex items-center gap-2 text-sm text-muted-foreground">
              <TbShieldCheck size={16} className="text-foreground" />
              <span>Senior team only</span>
            </div>
          </motion.div>
        </motion.div>
      </section>

      {/* Perks */}
      <section className="py-20 bg-secondary/20">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <motion.div initial="hidden" whileInView="visible" viewport={{ once: true }} variants={stagger}>
            <motion.span variants={fadeUp} className="inline-block text-xs font-bold uppercase tracking-widest text-primary mb-4">
              Life at Forge
            </motion.span>
            <motion.h2 variants={fadeUp} className="font-serif text-3xl sm:text-4xl font-bold mb-4 max-w-lg">
              Built for people who do deep work
            </motion.h2>
            <motion.p variants={fadeUp} className="text-muted-foreground mb-14 max-w-xl">
              We've designed the way we work around the kind of people who want to build great things — not the kind of people who want to seem busy.
            </motion.p>
            <div className="grid sm:grid-cols-2 lg:grid-cols-3 gap-5">
              {perks.map((perk) => (
                <motion.div
                  key={perk.title}
                  variants={fadeUp}
                  whileHover={{ y: -3, transition: { duration: 0.2 } }}
                  className="p-6 rounded-2xl bg-card border border-border"
                >
                  <div className="w-10 h-10 rounded-xl bg-secondary flex items-center justify-center mb-4">
                    <perk.icon size={20} className="text-foreground" />
                  </div>
                  <h3 className="font-semibold mb-2">{perk.title}</h3>
                  <p className="text-sm text-muted-foreground leading-relaxed">{perk.desc}</p>
                </motion.div>
              ))}
            </div>
          </motion.div>
        </div>
      </section>

      {/* Open Roles */}
      <section className="py-20">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <motion.div initial="hidden" whileInView="visible" viewport={{ once: true }} variants={stagger}>
            <motion.span variants={fadeUp} className="inline-block text-xs font-bold uppercase tracking-widest text-primary mb-4">
              Open positions
            </motion.span>
            <motion.h2 variants={fadeUp} className="font-serif text-3xl sm:text-4xl font-bold mb-4">
              4 roles, right now
            </motion.h2>
            <motion.p variants={fadeUp} className="text-muted-foreground mb-12 max-w-lg">
              Click any role to see the full description, responsibilities, and what we're looking for. All roles are open to remote candidates anywhere in India.
            </motion.p>
            <motion.div variants={stagger} className="flex flex-col gap-4">
              {roles.map((role) => (
                <RoleCard key={role.id} role={role} />
              ))}
            </motion.div>
          </motion.div>
        </div>
      </section>

      {/* Hiring Process */}
      <section className="py-20 bg-secondary/20">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <motion.div initial="hidden" whileInView="visible" viewport={{ once: true }} variants={stagger}>
            <motion.span variants={fadeUp} className="inline-block text-xs font-bold uppercase tracking-widest text-primary mb-4">
              The process
            </motion.span>
            <motion.h2 variants={fadeUp} className="font-serif text-3xl sm:text-4xl font-bold mb-4">
              No black boxes
            </motion.h2>
            <motion.p variants={fadeUp} className="text-muted-foreground mb-14 max-w-xl">
              We know hiring is stressful. Here's exactly what happens after you apply, step by step.
            </motion.p>
            <div className="relative">
              <div className="hidden md:block absolute left-[22px] top-0 bottom-0 w-px bg-border" />
              <div className="flex flex-col gap-8">
                {steps.map((step, i) => (
                  <motion.div
                    key={step.num}
                    variants={fadeUp}
                    custom={i}
                    className="flex items-start gap-6"
                  >
                    <div className="relative flex-shrink-0">
                      <div className="w-11 h-11 rounded-full border-2 border-border bg-background flex items-center justify-center z-10 relative">
                        <span className="font-mono text-xs font-bold text-muted-foreground">{step.num}</span>
                      </div>
                    </div>
                    <div className="pb-2 pt-1.5">
                      <h3 className="font-semibold mb-1.5">{step.title}</h3>
                      <p className="text-sm text-muted-foreground leading-relaxed max-w-lg">{step.desc}</p>
                    </div>
                  </motion.div>
                ))}
              </div>
            </div>
          </motion.div>
        </div>
      </section>

      {/* No matching role CTA */}
      <section className="py-20">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <motion.div
            initial="hidden"
            whileInView="visible"
            viewport={{ once: true }}
            variants={stagger}
            className="rounded-3xl border border-border bg-card p-10 sm:p-14 flex flex-col md:flex-row items-start md:items-center justify-between gap-8"
          >
            <div>
              <motion.h2 variants={fadeUp} className="font-serif text-2xl sm:text-3xl font-bold mb-3">
                Don't see a role that fits?
              </motion.h2>
              <motion.p variants={fadeUp} className="text-muted-foreground max-w-md leading-relaxed">
                We hire for potential and attitude, not just job titles. If you think you'd be a great fit, send a note to{" "}
                <a href="mailto:careers@forgestudio.io" className="text-primary underline underline-offset-2 hover:no-underline">
                  careers@forgestudio.io
                </a>{" "}
                with what you do and what you're looking for. We keep great résumés on file.
              </motion.p>
            </div>
            <motion.div variants={fadeUp}>
              <Link href="/contact">
                <motion.button
                  whileHover={{ scale: 1.04, y: -1 }}
                  whileTap={{ scale: 0.96 }}
                  className="flex items-center gap-2.5 px-6 py-3.5 rounded-xl bg-primary text-primary-foreground font-semibold text-sm whitespace-nowrap"
                >
                  Get in touch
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
