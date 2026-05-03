import { useRef } from "react";
import { Link } from "wouter";
import { motion, useInView } from "framer-motion";
import Seo from "@/components/Seo";
import { makeBreadcrumb } from "@/lib/seo-helpers";
import {
  ArrowRight,
  Zap,
  Heart,
  Shield,
  Users,
  Lightbulb,
  MessageSquare,
} from "lucide-react";
import Footer from "@/components/Footer";
import { fadeUp, stagger } from "@/lib/motion";

// ─── Data ─────────────────────────────────────────────────────────────────────

const team = [
  {
    name: "Sunayana Yakkala",
    role: "Co-founder & CEO",
    bio: "Visionary leader driving the company's strategy and client relationships. Passionate about turning bold ideas into market-ready products.",
    avatar: "SY",
    gradient: "from-zinc-700 to-zinc-900",
    twitter: "#",
    linkedin: "#",
  },
  {
    name: "Duggi Venkata Siva Lalitaaditya",
    role: "Co-founder & CTO",
    bio: "Full-stack architect with deep expertise in scalable systems and cloud platforms. Obsessed with clean code and elegant solutions.",
    avatar: "DL",
    gradient: "from-zinc-600 to-zinc-800",
    twitter: "#",
    linkedin: "#",
  },
  {
    name: "Rohiith Krishnan R",
    role: "Co-founder & Head of Engineering",
    bio: "Systems engineer who has shipped production software at scale. Leads the team with a focus on quality, speed, and reliability.",
    avatar: "RK",
    gradient: "from-zinc-300 to-zinc-600",
    twitter: "#",
    linkedin: "#",
  },
  {
    name: "Ganesh Siddhartha Duppala",
    role: "Co-founder & Head of Design",
    bio: "Creative force behind the studio's design direction. Crafts interfaces that are beautiful, intuitive, and grounded in user research.",
    avatar: "GD",
    gradient: "from-zinc-400 to-zinc-600",
    twitter: "#",
    linkedin: "#",
  },
];

const values = [
  {
    icon: Zap,
    title: "Bias for shipping",
    desc: "A working product in users' hands beats a perfect product in a Figma file. We move fast without leaving quality behind.",
    color: "text-zinc-400",
    bg: "bg-zinc-500/10",
  },
  {
    icon: Shield,
    title: "No surprises",
    desc: "Budgets, timelines, and trade-offs are discussed early and often. We never leave clients discovering problems at launch.",
    color: "text-zinc-400",
    bg: "bg-zinc-500/10",
  },
  {
    icon: Heart,
    title: "Care about the outcome",
    desc: "We're not just building what's in the spec. We're thinking about whether it will actually work for the users who will touch it.",
    color: "text-zinc-400",
    bg: "bg-zinc-500/10",
  },
  {
    icon: Lightbulb,
    title: "Challenge the brief",
    desc: "If we think you're solving the wrong problem, we'll tell you. Our job is not to be agreeable — it's to make your product succeed.",
    color: "text-zinc-400",
    bg: "bg-zinc-500/10",
  },
  {
    icon: Users,
    title: "Small team, full ownership",
    desc: "You work with the people actually building. No account managers, no hand-offs. The engineers you meet in week one ship in week eight.",
    color: "text-zinc-400",
    bg: "bg-zinc-500/10",
  },
  {
    icon: MessageSquare,
    title: "Asynchronous by default",
    desc: "We document decisions, write clearly, and respect your time. Meetings exist when async falls short — not as a default.",
    color: "text-zinc-400",
    bg: "bg-zinc-500/10",
  },
];

const milestones = [
  {
    year: "2019",
    title: "Founded in a spare bedroom",
    body: "Marcus and Sophia left their corporate jobs with two clients, one shared laptop, and a goal: build the agency they always wished they could hire. First project shipped in 6 weeks.",
    tag: "The beginning",
    accent: "from-zinc-600 to-zinc-800",
  },
  {
    year: "2020",
    title: "Remote-first from day one",
    body: "While the world scrambled to adapt, we were already built for it. We hired Daniel and Priya remotely, doubling the team while cutting overhead — and poured the savings into tooling and talent.",
    tag: "Team & culture",
    accent: "from-zinc-400 to-zinc-600",
  },
  {
    year: "2021",
    title: "First VC-backed client exit",
    body: "TradeSpark, our second client, was acquired for ₹200 Cr — 18 months after we shipped v1. The founders credited the engineering foundation as a key factor in due diligence. We learned that code quality has a direct monetary value.",
    tag: "First major win",
    accent: "from-zinc-300 to-zinc-500",
  },
  {
    year: "2022",
    title: "Opened a mobile practice",
    body: "Jake joined as lead mobile engineer, and we shipped our first React Native app — a FinTech product now used by 180,000 people. Mobile became 30% of revenue inside 12 months.",
    tag: "Expansion",
    accent: "from-zinc-600 to-zinc-800",
  },
  {
    year: "2023",
    title: "Crossed ₹42 Cr in client revenue",
    body: "A milestone we never publicly announced at the time. We reinvested heavily: open-sourced three internal tools, established a quarterly team offsite, and formalised our project guarantee policy.",
    tag: "Scale",
    accent: "from-zinc-700 to-zinc-900",
  },
  {
    year: "2024",
    title: "Launched the AI integration practice",
    body: "Every client started asking about AI. Instead of bolting on something trendy, we spent six months building genuine expertise. We now have four shipped AI-powered products in production.",
    tag: "New frontier",
    accent: "from-zinc-500 to-zinc-700",
  },
  {
    year: "2025",
    title: "Named top 10 dev agency by G2",
    body: "Third-party recognition we're proud of, but more meaningful is the stat behind it: 94% of clients have referred at least one other company to us. That's the number we actually care about.",
    tag: "Recognition",
    accent: "from-zinc-500 to-zinc-700",
  },
  {
    year: "2026",
    title: "Still 18 people. Still selective.",
    body: "We've had offers to scale to 50+. We've declined them all. The quality of work we produce at this size is impossible to maintain at 3×. We take on 6–8 new clients per year. That's intentional.",
    tag: "Today",
    accent: "from-zinc-500 to-zinc-800",
    active: true,
  },
];

const stats = [
  { value: "7", label: "Years in business", suffix: "" },
  { value: "94", label: "Client referral rate", suffix: "%" },
  { value: "18", label: "Team members", suffix: "" },
  { value: "₹350Cr", label: "Raised by our clients", suffix: "" },
];

// ─── Sub-components ───────────────────────────────────────────────────────────

function MobileTimelineItem({ item }: { item: (typeof milestones)[0] }) {
  const ref = useRef<HTMLDivElement>(null);
  const inView = useInView(ref, { once: true });
  return (
    <motion.div
      ref={ref}
      initial={{ opacity: 0, y: 24 }}
      animate={inView ? { opacity: 1, y: 0 } : {}}
      transition={{ duration: 0.5 }}
      className="flex gap-5"
    >
      <div className="flex flex-col items-center">
        <div
          className={`w-3 h-3 rounded-full bg-gradient-to-br flex-shrink-0 mt-1.5 ${item.accent} ${
            item.active ? "ring-2 ring-primary shadow-lg shadow-primary/30" : ""
          }`}
        />
        <div className="w-px flex-1 bg-border mt-2" />
      </div>
      <div className="pb-8">
        <div className="flex items-center gap-2 mb-2">
          <span
            className={`text-[10px] font-bold uppercase tracking-widest px-2 py-0.5 rounded-full bg-gradient-to-r ${item.accent} text-white`}
          >
            {item.tag}
          </span>
          <span className="font-serif text-xl font-bold text-muted-foreground/40">
            {item.year}
          </span>
        </div>
        <h3 className="font-serif text-lg font-bold mb-2">{item.title}</h3>
        <p className="text-sm text-muted-foreground leading-relaxed">{item.body}</p>
      </div>
    </motion.div>
  );
}

function TimelineItem({
  item,
  index,
}: {
  item: (typeof milestones)[0];
  index: number;
}) {
  const ref = useRef<HTMLDivElement>(null);
  const inView = useInView(ref, { once: true, margin: "-60px" });
  const isLeft = index % 2 === 0;

  return (
    <div ref={ref} className="relative grid grid-cols-[1fr_48px_1fr] gap-0 items-start">
      {/* Left content */}
      <motion.div
        initial={{ opacity: 0, x: -30 }}
        animate={inView ? { opacity: 1, x: 0 } : {}}
        transition={{ duration: 0.55, ease: "easeOut" as const, delay: 0.05 }}
        className={`py-6 pr-8 ${isLeft ? "" : "opacity-0 pointer-events-none"}`}
      >
        {isLeft && <TimelineCard item={item} align="right" />}
      </motion.div>

      {/* Center column: dot + line */}
      <div className="flex flex-col items-center">
        <div className="w-px flex-1 bg-border" style={{ minHeight: "24px" }} />
        <motion.div
          initial={{ scale: 0 }}
          animate={inView ? { scale: 1 } : {}}
          transition={{ type: "spring", stiffness: 300, damping: 20, delay: 0.1 }}
          className={`w-3.5 h-3.5 rounded-full bg-gradient-to-br flex-shrink-0 z-10 ring-2 ring-background ${item.active ? "ring-primary shadow-lg shadow-primary/40" : ""} ${item.accent}`}
        />
        <div className="w-px flex-1 bg-border" style={{ minHeight: "24px" }} />
      </div>

      {/* Right content */}
      <motion.div
        initial={{ opacity: 0, x: 30 }}
        animate={inView ? { opacity: 1, x: 0 } : {}}
        transition={{ duration: 0.55, ease: "easeOut" as const, delay: 0.05 }}
        className={`py-6 pl-8 ${!isLeft ? "" : "opacity-0 pointer-events-none"}`}
      >
        {!isLeft && <TimelineCard item={item} align="left" />}
      </motion.div>
    </div>
  );
}

function TimelineCard({
  item,
  align,
}: {
  item: (typeof milestones)[0];
  align: "left" | "right";
}) {
  return (
    <div className={`group ${align === "right" ? "text-right" : "text-left"}`}>
      <div
        className={`flex items-center gap-2 mb-2 ${align === "right" ? "justify-end" : "justify-start"}`}
      >
        <span
          className={`text-[10px] font-bold uppercase tracking-widest px-2 py-0.5 rounded-full bg-gradient-to-r ${item.accent} text-white`}
        >
          {item.tag}
        </span>
        <span className="font-serif text-2xl font-bold text-muted-foreground/40">
          {item.year}
        </span>
      </div>
      <h3 className="font-serif text-lg font-bold mb-2 leading-snug">{item.title}</h3>
      <p className="text-sm text-muted-foreground leading-relaxed">{item.body}</p>
    </div>
  );
}

// ─── Page ─────────────────────────────────────────────────────────────────────

export default function About() {
  return (
    <div className="min-h-screen bg-background">
      <Seo
        title="About Us"
        description="Meet the founding team behind Forge Studio — a senior engineering and design studio based in Bengaluru, India, building products for ambitious companies worldwide."
        path="/about"
        jsonLd={makeBreadcrumb([{ name: "About", href: "/about" }])}
      />

      {/* ── Hero ── */}
      <section className="relative pt-32 pb-20 overflow-hidden">
        <div className="absolute inset-0 -z-10">
          <div className="absolute top-0 right-1/4 w-[600px] h-[600px] rounded-full bg-primary/5 blur-[120px]" />
          <div className="absolute bottom-0 left-1/4 w-[400px] h-[400px] rounded-full bg-foreground/3 blur-[100px]" />
        </div>
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <motion.div
            initial="hidden"
            animate="visible"
            variants={stagger}
            className="max-w-4xl"
          >
            <motion.span variants={fadeUp} className="inline-block text-xs font-semibold uppercase tracking-widest text-primary mb-5">
              About Forge Studio
            </motion.span>
            <motion.h1
              variants={fadeUp}
              className="font-serif text-5xl md:text-7xl font-bold leading-[1.05] mb-8"
            >
              We exist to make
              <br />
              <span className="text-transparent bg-clip-text bg-gradient-to-r from-primary via-muted-foreground to-muted-foreground/60">
                great software
              </span>
              <br />
              the norm.
            </motion.h1>
            <motion.p
              variants={fadeUp}
              className="text-xl text-muted-foreground leading-relaxed max-w-2xl"
            >
              Forge Studio is a small, senior engineering and design team that partners with ambitious companies to build products worth using. We started because we were tired of agencies that over-promise, under-deliver, and disappear at the first complication.
            </motion.p>
          </motion.div>
        </div>
      </section>

      {/* ── Stats bar ── */}
      <section className="border-y border-border bg-secondary/30">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <motion.div
            initial="hidden"
            whileInView="visible"
            viewport={{ once: true }}
            variants={stagger}
            className="grid grid-cols-2 md:grid-cols-4"
          >
            {stats.map((s, i) => (
              <motion.div
                key={s.label}
                variants={fadeUp}
                className={`py-10 px-8 text-center border-border ${
                  i % 2 !== 0 ? "border-l" : ""
                } ${
                  i >= 2 ? "border-t md:border-t-0" : ""
                } md:border-l md:first:border-l-0`}
              >
                <div className="font-serif text-4xl font-bold text-primary mb-1">
                  {s.value}{s.suffix}
                </div>
                <div className="text-sm text-muted-foreground">{s.label}</div>
              </motion.div>
            ))}
          </motion.div>
        </div>
      </section>

      {/* ── Story & Mission ── */}
      <section className="py-24">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="grid grid-cols-1 lg:grid-cols-2 gap-16 items-start">
            {/* Story */}
            <motion.div
              initial="hidden"
              whileInView="visible"
              viewport={{ once: true, margin: "-60px" }}
              variants={stagger}
            >
              <motion.span variants={fadeUp} className="inline-block text-xs font-semibold uppercase tracking-widest text-primary mb-4">
                Our story
              </motion.span>
              <motion.h2 variants={fadeUp} className="font-serif text-3xl md:text-4xl font-bold mb-6 leading-tight">
                Built out of frustration. Sustained by results.
              </motion.h2>
              <div className="space-y-4 text-muted-foreground leading-relaxed">
                <motion.p variants={fadeUp}>
                  In 2019, Marcus was a VP of Engineering at a Series B startup, and Sophia was a senior engineer at Google. Both had hired agencies before. Both had been burned — over-promised timelines, rotating junior developers, code they were too embarrassed to open-source.
                </motion.p>
                <motion.p variants={fadeUp}>
                  They started Forge Studio with one guiding question: <em className="text-foreground">"What if an agency operated like a senior in-house team?"</em> No juniors on client work. No account managers playing telephone. Direct access to the people building your product.
                </motion.p>
                <motion.p variants={fadeUp}>
                  Six years later, that's still the model. We're 18 people. We've worked with pre-seed startups and publicly-traded companies. The work looks different. The approach doesn't.
                </motion.p>
              </div>
            </motion.div>

            {/* Mission */}
            <motion.div
              initial="hidden"
              whileInView="visible"
              viewport={{ once: true, margin: "-60px" }}
              variants={stagger}
            >
              <motion.span variants={fadeUp} className="inline-block text-xs font-semibold uppercase tracking-widest text-primary mb-4">
                Our mission
              </motion.span>
              <motion.h2 variants={fadeUp} className="font-serif text-3xl md:text-4xl font-bold mb-6 leading-tight">
                Ship things that matter.
              </motion.h2>
              <motion.p variants={fadeUp} className="text-muted-foreground leading-relaxed mb-8">
                We believe software quality is a business outcome, not a technical nicety. When your product is fast, reliable, and intuitive, users trust it — and trust converts. Our mission is to close the gap between what founders imagine and what users actually experience.
              </motion.p>

              {/* Mission pillars */}
              <motion.div variants={stagger} className="space-y-4">
                {[
                  { title: "Senior-only delivery", desc: "Every line of code, every design decision comes from someone with a decade of scars." },
                  { title: "Transparent partnership", desc: "You see everything: the repo, the roadmap, the trade-offs. No black boxes." },
                  { title: "Long-term thinking", desc: "We build things your team can maintain after the engagement ends." },
                ].map((p) => (
                  <motion.div
                    key={p.title}
                    variants={fadeUp}
                    className="flex gap-4 p-5 rounded-xl bg-secondary/50 border border-border"
                  >
                    <div className="w-1.5 rounded-full bg-foreground/30 flex-shrink-0 mt-1" />
                    <div>
                      <h4 className="font-semibold mb-1">{p.title}</h4>
                      <p className="text-sm text-muted-foreground">{p.desc}</p>
                    </div>
                  </motion.div>
                ))}
              </motion.div>
            </motion.div>
          </div>
        </div>
      </section>

      {/* ── Values ── */}
      <section className="py-24 bg-secondary/20 border-y border-border">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <motion.div
            initial="hidden"
            whileInView="visible"
            viewport={{ once: true }}
            variants={stagger}
            className="text-center max-w-2xl mx-auto mb-16"
          >
            <motion.span variants={fadeUp} className="inline-block text-xs font-semibold uppercase tracking-widest text-primary mb-4">
              What we believe
            </motion.span>
            <motion.h2 variants={fadeUp} className="font-serif text-4xl md:text-5xl font-bold">
              Six values we actually live by
            </motion.h2>
            <motion.p variants={fadeUp} className="mt-4 text-muted-foreground">
              Not aspirational words on a wall. Things that show up in how we price, communicate, and push back on ideas we disagree with.
            </motion.p>
          </motion.div>

          <motion.div
            initial="hidden"
            whileInView="visible"
            viewport={{ once: true, margin: "-40px" }}
            variants={stagger}
            className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-6"
          >
            {values.map((v) => (
              <motion.div
                key={v.title}
                variants={fadeUp}
                whileHover={{ y: -4, transition: { duration: 0.2 } }}
                className="group p-7 rounded-2xl bg-card border border-border hover:border-primary/30 transition-colors"
              >
                <div className={`w-11 h-11 rounded-xl ${v.bg} flex items-center justify-center mb-4`}>
                  <v.icon size={20} className={v.color} />
                </div>
                <h3 className="font-serif text-lg font-bold mb-2">{v.title}</h3>
                <p className="text-sm text-muted-foreground leading-relaxed">{v.desc}</p>
              </motion.div>
            ))}
          </motion.div>
        </div>
      </section>

      {/* ── Timeline ── */}
      <section className="py-24">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <motion.div
            initial="hidden"
            whileInView="visible"
            viewport={{ once: true }}
            variants={stagger}
            className="text-center max-w-2xl mx-auto mb-20"
          >
            <motion.span variants={fadeUp} className="inline-block text-xs font-semibold uppercase tracking-widest text-primary mb-4">
              Company history
            </motion.span>
            <motion.h2 variants={fadeUp} className="font-serif text-4xl md:text-5xl font-bold">
              Seven years, the honest version
            </motion.h2>
            <motion.p variants={fadeUp} className="mt-4 text-muted-foreground">
              No PR spin. Just what actually happened, what we learned, and where we are now.
            </motion.p>
          </motion.div>

          {/* Desktop: alternating timeline */}
          <div className="hidden md:block max-w-4xl mx-auto">
            {milestones.map((item, i) => (
              <TimelineItem key={item.year} item={item} index={i} />
            ))}
          </div>

          {/* Mobile: vertical list */}
          <div className="md:hidden space-y-8">
            {milestones.map((item) => (
              <MobileTimelineItem key={item.year} item={item} />
            ))}
          </div>
        </div>
      </section>

      {/* ── Team ── */}
      <section className="py-24 bg-secondary/20 border-y border-border">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <motion.div
            initial="hidden"
            whileInView="visible"
            viewport={{ once: true }}
            variants={stagger}
            className="text-center max-w-2xl mx-auto mb-16"
          >
            <motion.span variants={fadeUp} className="inline-block text-xs font-semibold uppercase tracking-widest text-primary mb-4">
              The team
            </motion.span>
            <motion.h2 variants={fadeUp} className="font-serif text-4xl md:text-5xl font-bold">
              18 people. Every one senior.
            </motion.h2>
            <motion.p variants={fadeUp} className="mt-4 text-muted-foreground">
              We don't have a growth team. We have the people who actually build your product.
            </motion.p>
          </motion.div>

          <motion.div
            initial="hidden"
            whileInView="visible"
            viewport={{ once: true, margin: "-40px" }}
            variants={stagger}
            className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-6"
          >
            {team.map((member) => (
              <motion.div
                key={member.name}
                variants={fadeUp}
                whileHover={{ y: -4 }}
                className="group p-7 rounded-2xl bg-card border border-border hover:border-primary/30 transition-colors"
              >
                {/* Avatar */}
                <div className={`w-14 h-14 rounded-2xl bg-gradient-to-br ${member.gradient} flex items-center justify-center text-white font-bold text-lg mb-5 shadow-lg`}>
                  {member.avatar}
                </div>
                <h3 className="font-serif text-lg font-bold leading-snug mb-0.5">{member.name}</h3>
                <p className="text-xs font-semibold text-primary mb-3">{member.role}</p>
                <p className="text-sm text-muted-foreground leading-relaxed mb-5">{member.bio}</p>
                <div className="flex gap-3">
                  <a
                    href={member.linkedin}
                    className="text-xs text-muted-foreground hover:text-foreground transition-colors font-medium"
                    data-cursor="link"
                  >
                    LinkedIn ↗
                  </a>
                  <a
                    href={member.twitter}
                    className="text-xs text-muted-foreground hover:text-foreground transition-colors font-medium"
                    data-cursor="link"
                  >
                    X ↗
                  </a>
                </div>
              </motion.div>
            ))}
          </motion.div>
        </div>
      </section>

      {/* ── We're Hiring Banner ── */}
      <section className="py-16 bg-secondary/20 border-y border-border">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <motion.div
            initial="hidden"
            whileInView="visible"
            viewport={{ once: true }}
            variants={stagger}
            className="flex flex-col sm:flex-row items-start sm:items-center justify-between gap-6"
          >
            <div>
              <motion.div variants={fadeUp} className="flex items-center gap-2 mb-3">
                <span className="relative flex h-2 w-2">
                  <motion.span
                    animate={{ scale: [1, 1.8, 1], opacity: [0.7, 0, 0.7] }}
                    transition={{ repeat: Infinity, duration: 1.8, ease: "easeInOut" }}
                    className="absolute inline-flex h-full w-full rounded-full bg-foreground/50"
                  />
                  <span className="relative inline-flex rounded-full h-2 w-2 bg-foreground/70" />
                </span>
                <span className="text-xs font-bold uppercase tracking-widest text-primary">We're hiring — 4 open roles</span>
              </motion.div>
              <motion.h2 variants={fadeUp} className="font-serif text-2xl sm:text-3xl font-bold mb-2">
                Do the best work of your career.
              </motion.h2>
              <motion.p variants={fadeUp} className="text-muted-foreground max-w-xl leading-relaxed">
                Senior Frontend, Backend, Product Designer, Engagement Manager. Fully remote, top-quartile pay. No junior devs, no death-march sprints.
              </motion.p>
            </div>
            <motion.div variants={fadeUp} className="flex-shrink-0">
              <Link href="/careers">
                <motion.button
                  whileHover={{ scale: 1.04, y: -1 }}
                  whileTap={{ scale: 0.96 }}
                  className="flex items-center gap-2.5 px-6 py-3.5 rounded-xl bg-primary text-primary-foreground font-semibold text-sm whitespace-nowrap"
                >
                  View open roles
                  <ArrowRight size={15} />
                </motion.button>
              </Link>
            </motion.div>
          </motion.div>
        </div>
      </section>

      {/* ── CTA ── */}
      <section className="py-24">
        <div className="max-w-3xl mx-auto px-4 sm:px-6 lg:px-8 text-center">
          <motion.div
            initial="hidden"
            whileInView="visible"
            viewport={{ once: true }}
            variants={stagger}
          >
            <motion.h2 variants={fadeUp} className="font-serif text-4xl md:text-5xl font-bold mb-5">
              Sound like the kind of team{" "}
              <span className="text-transparent bg-clip-text bg-gradient-to-r from-foreground to-muted-foreground">
                you want to work with?
              </span>
            </motion.h2>
            <motion.p variants={fadeUp} className="text-muted-foreground leading-relaxed mb-10 text-lg">
              We take 6–8 new projects per year. Tell us what you're building and we'll tell you honestly if we're a fit.
            </motion.p>
            <motion.div variants={fadeUp} className="flex flex-col sm:flex-row gap-4 justify-center">
              <Link href="/contact">
                <motion.button
                  whileHover={{ scale: 1.03, y: -2 }}
                  whileTap={{ scale: 0.97 }}
                  className="flex items-center gap-2 px-8 py-3.5 rounded-xl bg-primary text-primary-foreground font-semibold shadow-xl shadow-primary/25 text-base"
                  data-testid="about-cta-contact"
                >
                  Start a conversation
                  <ArrowRight size={16} />
                </motion.button>
              </Link>
              <Link href="/portfolio">
                <motion.button
                  whileHover={{ scale: 1.03, y: -2 }}
                  whileTap={{ scale: 0.97 }}
                  className="flex items-center gap-2 px-8 py-3.5 rounded-xl border border-border font-semibold text-base hover:bg-secondary transition-colors"
                >
                  See our work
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
