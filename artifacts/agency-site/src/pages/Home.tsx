import { useRef, useEffect, useState } from "react";
import { Link } from "wouter";
import { motion, AnimatePresence, useInView, useMotionValue, useSpring } from "framer-motion";
import { ArrowRight, ChevronRight, Star, X } from "lucide-react";
import { TbCode, TbDeviceMobile, TbPalette, TbCloud, TbChartBar, TbShieldCheck, TbStack, TbHelp } from "react-icons/tb";
import Footer from "@/components/Footer";
import VisitorCounter from "@/components/VisitorCounter";
import VideoTestimonialModal from "@/components/VideoTestimonialModal";
import Seo from "@/components/Seo";
import { fadeUp, stagger } from "@/lib/motion";

function AnimatedCounter({ to, suffix = "" }: { to: number; suffix?: string }) {
  const ref = useRef<HTMLSpanElement>(null);
  const inView = useInView(ref, { once: true, margin: "-50px" });
  const motionVal = useMotionValue(0);
  const spring = useSpring(motionVal, { damping: 40, stiffness: 120 });
  const [display, setDisplay] = useState(0);

  useEffect(() => {
    if (inView) motionVal.set(to);
  }, [inView, to, motionVal]);

  useEffect(() => {
    const unsubscribe = spring.on("change", (v) => setDisplay(Math.round(v)));
    return unsubscribe;
  }, [spring]);

  return (
    <span ref={ref} className="tabular-nums">
      {display}{suffix}
    </span>
  );
}

const CYCLED_PHRASES = ["digital products", "mobile apps", "SaaS products", "e-commerce stores"];

function useTypewriter(phrases: string[], typingMs = 62, deletingMs = 32, pauseMs = 2400) {
  const [phraseIdx, setPhraseIdx] = useState(0);
  const [displayed, setDisplayed] = useState(phrases[0]);
  const [phase, setPhase] = useState<"typing" | "pausing" | "deleting">("pausing");

  useEffect(() => {
    const target = phrases[phraseIdx];
    if (phase === "pausing") {
      const t = setTimeout(() => setPhase("deleting"), pauseMs);
      return () => clearTimeout(t);
    }
    if (phase === "deleting") {
      if (displayed.length === 0) {
        setPhraseIdx((i) => (i + 1) % phrases.length);
        setPhase("typing");
        return;
      }
      const t = setTimeout(() => setDisplayed((d) => d.slice(0, -1)), deletingMs);
      return () => clearTimeout(t);
    }
    if (displayed === target) { setPhase("pausing"); return; }
    const t = setTimeout(() => setDisplayed(target.slice(0, displayed.length + 1)), typingMs);
    return () => clearTimeout(t);
  }, [displayed, phase, phraseIdx, phrases, typingMs, deletingMs, pauseMs]);

  return displayed;
}

const services = [
  { icon: TbCode, title: "Web Development", desc: "Scalable web applications built with modern frameworks and best practices." },
  { icon: TbDeviceMobile, title: "Mobile Apps", desc: "Native and cross-platform mobile experiences that users love." },
  { icon: TbPalette, title: "UI/UX Design", desc: "Beautiful, intuitive interfaces backed by user research and design systems." },
  { icon: TbCloud, title: "Cloud & DevOps", desc: "Reliable infrastructure, CI/CD pipelines, and scalable cloud architecture." },
  { icon: TbChartBar, title: "Data & Analytics", desc: "Custom dashboards and data pipelines that turn information into insight." },
  { icon: TbShieldCheck, title: "Security & QA", desc: "Comprehensive testing and security reviews for production-grade software." },
];

const portfolioItems = [
  { title: "HealthFlow", category: "Web App", desc: "A patient management platform serving 200+ clinics.", gradient: "from-zinc-600 to-zinc-900" },
  { title: "TradeSpark", category: "FinTech", desc: "Real-time trading dashboard with advanced analytics.", gradient: "from-zinc-500 to-zinc-800" },
  { title: "CreatorHub", category: "SaaS", desc: "Content creator monetization platform with 50k+ users.", gradient: "from-zinc-700 to-zinc-950" },
  { title: "LogiTrack", category: "Mobile App", desc: "Fleet management app processing 1M+ daily events.", gradient: "from-zinc-600 to-zinc-800" },
];

const processSteps = [
  { step: "01", title: "Discovery", desc: "We dive deep into your goals, users, and constraints to define the right problem to solve." },
  { step: "02", title: "Strategy", desc: "Architecture planning, technology selection, and a clear roadmap with milestones." },
  { step: "03", title: "Build", desc: "Iterative development with weekly demos, continuous testing, and transparent progress." },
  { step: "04", title: "Launch", desc: "Smooth deployment, performance optimization, and post-launch support to ensure success." },
];

const stats = [
  { label: "Projects Completed", value: 150, suffix: "+" },
  { label: "Happy Clients", value: 80, suffix: "+" },
  { label: "Years of Experience", value: 6, suffix: "yr" },
  { label: "Client Satisfaction", value: 98, suffix: "%" },
];

const team = [
  { name: "Sunayana Yakkala", role: "Co-founder & CEO", bio: "Visionary leader driving the company's strategy and client relationships. Passionate about turning bold ideas into market-ready products.", initials: "SY", color: "bg-zinc-600" },
  { name: "Duggi Venkata Siva Lalitaaditya", role: "Co-founder & CTO", bio: "Full-stack architect with deep expertise in scalable systems and cloud platforms. Obsessed with clean code and elegant solutions.", initials: "DL", color: "bg-zinc-500" },
  { name: "Rohiith Krishnan R", role: "Co-founder & Head of Engineering", bio: "Systems engineer who has shipped production software at scale. Leads the team with a focus on quality, speed, and reliability.", initials: "RK", color: "bg-zinc-700" },
  { name: "Ganesh Siddhartha Duppala", role: "Co-founder & Head of Design", bio: "Creative force behind the studio's design direction. Crafts interfaces that are beautiful, intuitive, and grounded in user research.", initials: "GD", color: "bg-zinc-400" },
];


const clientLogos = [
  "HealthFlow", "TradeSpark", "NomadCard", "LogiTrack", "CreatorHub",
  "Mintify", "Stackr", "Zenloop", "Paragon AI", "Buildwise",
];

const pressFeatures = [
  { name: "YourStory", note: "Top 25 Tech Studios" },
  { name: "Inc42", note: "Agencies to Watch" },
  { name: "Economic Times", note: "Startups to Watch" },
  { name: "Product Hunt", note: "#1 of the Day" },
  { name: "The Ken", note: "B2B Deep Dive" },
];

const writtenTestimonials = [
  {
    quote: "We were 3 weeks from running out of runway. Forge shipped our MVP in 6 weeks. We closed our seed round on the back of it.",
    name: "Arjun Mehta",
    role: "Founder",
    company: "Mintify",
    initials: "AM",
    color: "bg-zinc-600",
  },
  {
    quote: "Most agencies say yes to everything. Forge said no twice in our first call. That's when I knew they were the right partner.",
    name: "Priya Shankar",
    role: "Chief Product Officer",
    company: "Zenloop",
    initials: "PS",
    color: "bg-zinc-500",
  },
  {
    quote: "They built a data pipeline that replaced 4 full-time analysts. The ROI paid for the engagement in 11 weeks.",
    name: "Vikram Nair",
    role: "COO",
    company: "LogiTrack",
    initials: "VN",
    color: "bg-zinc-700",
  },
];

const ctaGuarantees = [
  "Free discovery call",
  "No commitment required",
  "Honest fit assessment",
  "Reply within 24 hrs",
];

const marqueeItems = ["Strategy", "Design", "Development", "Mobile Apps", "Branding", "Analytics", "SEO", "E-Commerce"];

function MarqueeStrip() {
  const items = [...marqueeItems, ...marqueeItems];
  return (
    <div className="border-y border-border overflow-hidden bg-background select-none" aria-hidden>
      <div className="flex animate-marquee py-[18px] whitespace-nowrap">
        {items.map((item, i) => (
          <span key={i} className="inline-flex items-center gap-4 mx-5 shrink-0">
            <span className="text-[10px] font-black uppercase tracking-[0.28em] text-muted-foreground/55">{item}</span>
            <span className="w-[3px] h-[3px] rounded-full bg-foreground/20 shrink-0" />
          </span>
        ))}
      </div>
    </div>
  );
}


function ClientLogosStrip() {
  return (
    <section className="py-10 border-b border-border">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <motion.div
          initial={{ opacity: 0, y: 12 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true }}
          transition={{ duration: 0.55, ease: [0.22, 1, 0.36, 1] }}
        >
          <p className="text-center text-[10px] font-bold uppercase tracking-[0.3em] text-muted-foreground/40 mb-7">Trusted by product teams at</p>
          <div className="flex flex-wrap items-center justify-center gap-x-10 gap-y-4">
            {clientLogos.map((name) => (
              <span
                key={name}
                className="font-serif font-bold text-sm md:text-base text-muted-foreground/25 hover:text-muted-foreground/55 transition-colors duration-300 tracking-tight select-none"
              >
                {name}
              </span>
            ))}
          </div>
        </motion.div>
      </div>
    </section>
  );
}

function StickyScrollCTA() {
  const [visible, setVisible] = useState(false);
  const [dismissed, setDismissed] = useState(false);

  useEffect(() => {
    const onScroll = () => {
      if (dismissed) return;
      const pct = window.scrollY / Math.max(1, document.body.scrollHeight - window.innerHeight);
      setVisible(pct > 0.35);
    };
    window.addEventListener("scroll", onScroll, { passive: true });
    return () => window.removeEventListener("scroll", onScroll);
  }, [dismissed]);

  if (dismissed) return null;

  return (
    <AnimatePresence>
      {visible && (
        <motion.div
          initial={{ y: 90, opacity: 0 }}
          animate={{ y: 0, opacity: 1 }}
          exit={{ y: 90, opacity: 0 }}
          transition={{ type: "spring", stiffness: 420, damping: 36 }}
          className="fixed bottom-6 left-1/2 z-50 -translate-x-1/2 flex items-center gap-3 px-5 py-3 rounded-2xl bg-foreground text-background shadow-2xl border border-foreground/10 whitespace-nowrap"
        >
          <motion.span
            animate={{ opacity: [1, 0.25, 1] }}
            transition={{ repeat: Infinity, duration: 1.6, ease: "easeInOut" }}
            className="w-2 h-2 rounded-full bg-background/50 flex-shrink-0"
          />
          <span className="text-sm font-semibold">Only 2 project slots left this quarter</span>
          <span className="w-px h-4 bg-background/20 flex-shrink-0" />
          <Link href="/contact">
            <motion.span
              whileHover={{ x: 2 }}
              className="text-sm font-bold text-background/70 hover:text-background flex items-center gap-1 transition-colors cursor-pointer"
            >
              Claim yours <ArrowRight size={13} />
            </motion.span>
          </Link>
          <button
            onClick={() => setDismissed(true)}
            className="ml-1 p-0.5 rounded text-background/30 hover:text-background/70 transition-colors flex-shrink-0"
            aria-label="Dismiss"
          >
            <X size={13} />
          </button>
        </motion.div>
      )}
    </AnimatePresence>
  );
}

function SpotlightCard({
  children,
  className = "",
  ...rest
}: Omit<React.ComponentPropsWithoutRef<typeof motion.div>, "children"> & { children?: React.ReactNode }) {
  const ref = useRef<HTMLDivElement>(null);
  const [spot, setSpot] = useState({ x: 0, y: 0, active: false });

  return (
    <motion.div
      ref={ref}
      className={`relative ${className}`}
      onMouseMove={(e) => {
        const r = ref.current?.getBoundingClientRect();
        if (r) setSpot({ x: e.clientX - r.left, y: e.clientY - r.top, active: true });
      }}
      onMouseLeave={() => setSpot((s) => ({ ...s, active: false }))}
      {...rest}
    >
      <span
        aria-hidden
        className="pointer-events-none absolute inset-0 rounded-[inherit]"
        style={{
          opacity: spot.active ? 1 : 0,
          background: `radial-gradient(280px circle at ${spot.x}px ${spot.y}px, rgba(255,255,255,0.065), transparent 55%)`,
          transition: "opacity 0.35s",
        }}
      />
      {children}
    </motion.div>
  );
}

function SectionTitle({ tag, title, sub }: { tag: string; title: string; sub?: string }) {
  return (
    <motion.div variants={fadeUp} className="text-center max-w-2xl mx-auto mb-14">
      <div className="inline-flex items-center gap-1.5 rounded-full border border-border bg-card px-3 py-1 text-[10px] font-bold uppercase tracking-[0.2em] text-muted-foreground mb-5">
        {tag}
      </div>
      <h2 className="font-serif text-3xl md:text-[2.75rem] font-bold text-foreground leading-tight tracking-tight text-balance mb-4">{title}</h2>
      {sub && <p className="text-muted-foreground leading-relaxed text-balance">{sub}</p>}
    </motion.div>
  );
}

const videoTestimonials = [
  {
    videoId: "qp0HIF3SfI4",
    name: "Marcus Webb",
    role: "CEO",
    company: "HealthFlow",
    quote: "Forge Studio didn't just build what we asked for — they pushed back on two features that would have hurt our onboarding. That saved us months.",
    result: "40% reduction in admin time",
    gradient: "from-zinc-700 to-zinc-900",
    avatar: "MW",
    duration: "2:14",
  },
  {
    videoId: "4pKly2JojMw",
    name: "Sarah Kim",
    role: "CTO",
    company: "TradeSpark",
    quote: "I've worked with four agencies. Forge is the first one where I didn't have to explain things twice. They came in asking better questions than our internal team.",
    result: "Acquired for ₹200 Cr, 18 months post-launch",
    gradient: "from-zinc-600 to-zinc-800",
    avatar: "SK",
    duration: "3:07",
  },
  {
    videoId: "UF8uR6Z6KLc",
    name: "James Chen",
    role: "Founder",
    company: "NomadCard",
    quote: "They shipped our v1 in 9 weeks. The code quality was so good our Series A investors specifically called it out in due diligence.",
    result: "180K users in first year",
    gradient: "from-zinc-800 to-zinc-950",
    avatar: "JC",
    duration: "2:41",
  },
];

export default function Home() {
  const [activeVideo, setActiveVideo] = useState<(typeof videoTestimonials)[0] | null>(null);
  const typedPhrase = useTypewriter(CYCLED_PHRASES);

  return (
    <div className="min-h-screen bg-background">
      <Seo
        title="Forge Studio"
        description="We build web apps, mobile apps, and SaaS products for ambitious companies. Fixed-fee engagements, senior engineers, and no black boxes. Based in Bengaluru, India."
        path="/"
      />

      {/* Hero */}
      <section className="relative min-h-screen flex items-center overflow-hidden">
        {/* Dot-grid hero bg */}
        <div className="absolute inset-0 -z-10 overflow-hidden">
          <div
            className="absolute inset-0"
            style={{
              backgroundImage: "radial-gradient(rgba(255,255,255,0.09) 1px, transparent 1px)",
              backgroundSize: "28px 28px",
            }}
          />
          <div
            className="absolute inset-0"
            style={{
              background: "radial-gradient(ellipse 80% 70% at 0% 50%, transparent 30%, hsl(var(--background)) 85%)",
            }}
          />
          <div className="absolute bottom-0 left-0 right-0 h-px bg-border" />
        </div>

        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 pt-24 pb-16">
          <motion.div
            initial="hidden"
            animate="visible"
            variants={stagger}
            className="max-w-5xl"
          >
            <motion.div variants={fadeUp} className="flex flex-wrap items-center gap-2 mb-8">
              <div className="inline-flex items-center gap-2 rounded-full border border-border bg-card px-3 py-1 text-[11px] font-semibold text-foreground/80">
                <motion.span
                  animate={{ opacity: [1, 0.3, 1] }}
                  transition={{ repeat: Infinity, duration: 1.2, ease: "easeInOut" }}
                  className="w-1.5 h-1.5 rounded-full bg-foreground/70 block shrink-0"
                />
                Only 2 slots left this quarter
              </div>
              <div className="inline-flex items-center gap-2 rounded-full border border-border bg-card px-3 py-1 text-[11px] text-muted-foreground">
                <span className="w-1 h-1 rounded-full bg-foreground/30 shrink-0" />
                Next availability: Q3 2026
              </div>
              <Link href="/careers">
                <div className="inline-flex items-center gap-2 rounded-full border border-border bg-card px-3 py-1 text-[11px] text-muted-foreground hover:text-foreground hover:border-foreground/30 transition-colors cursor-pointer">
                  <span className="relative flex h-1.5 w-1.5">
                    <motion.span
                      animate={{ scale: [1, 1.8, 1], opacity: [0.7, 0, 0.7] }}
                      transition={{ repeat: Infinity, duration: 1.8, ease: "easeInOut" }}
                      className="absolute inline-flex h-full w-full rounded-full bg-foreground/40"
                    />
                    <span className="relative inline-flex rounded-full h-1.5 w-1.5 bg-foreground/60" />
                  </span>
                  We're hiring — 4 open roles
                </div>
              </Link>
            </motion.div>

            <motion.h1
              variants={fadeUp}
              className="font-serif font-black text-[clamp(2.8rem,8vw,7.5rem)] leading-[0.95] tracking-[-0.02em] mb-8"
            >
              We build{" "}
              <span
                className="italic"
                style={{
                  WebkitTextStroke: "1.5px rgba(255,255,255,0.85)",
                  color: "transparent",
                } as React.CSSProperties}
              >
                {typedPhrase}
              </span>
              <motion.span
                animate={{ opacity: [1, 1, 0, 0] }}
                transition={{ repeat: Infinity, duration: 1, ease: "linear", times: [0, 0.48, 0.5, 1] }}
                className="inline-block w-[0.06em] h-[0.82em] bg-foreground/50 ml-[0.08em] -mb-[0.05em] align-middle"
                aria-hidden
              />
              <br className="hidden sm:block" />
              that move the needle
            </motion.h1>

            <motion.p
              variants={fadeUp}
              className="text-lg md:text-xl text-muted-foreground leading-relaxed max-w-2xl mb-10"
            >
              We partner with ambitious companies to design, engineer, and ship digital products people actually love. From concept to production — no fluff, just results.
            </motion.p>

            <motion.div variants={fadeUp} className="flex flex-col sm:flex-row gap-4">
              <Link href="/contact">
                <motion.button
                  whileHover={{ scale: 1.03, y: -2 }}
                  whileTap={{ scale: 0.97 }}
                  className="group relative overflow-hidden flex items-center gap-2 px-6 py-3 rounded-xl bg-primary text-primary-foreground font-semibold shadow-lg transition-all"
                  data-testid="button-start-project"
                >
                  <span className="relative z-10 flex items-center gap-2">
                    Start a Project
                    <ArrowRight size={18} />
                  </span>
                  <span className="absolute inset-0 -skew-x-12 bg-white/20 -translate-x-full group-hover:translate-x-full transition-transform duration-500 ease-in-out" />
                </motion.button>
              </Link>
              <Link href="/portfolio">
                <motion.button
                  whileHover={{ scale: 1.03, y: -2 }}
                  whileTap={{ scale: 0.97 }}
                  className="flex items-center gap-2 px-6 py-3 rounded-xl border border-border text-foreground font-semibold hover:bg-secondary transition-all"
                  data-testid="button-view-work"
                >
                  View Our Work
                  <ChevronRight size={18} />
                </motion.button>
              </Link>
            </motion.div>

            <motion.div variants={fadeUp} className="mt-6">
              <VisitorCounter base={19} message="people are viewing this page" variant="pill" />
            </motion.div>

            <motion.div variants={fadeUp} className="flex items-center gap-6 mt-12 pt-8 border-t border-border">
              <div className="flex -space-x-2">
                {["bg-zinc-600", "bg-zinc-500", "bg-zinc-700", "bg-zinc-400"].map((c, i) => (
                  <div key={i} className={`w-8 h-8 rounded-full ${c} border-2 border-background flex items-center justify-center text-white text-xs font-bold`}>
                    {["A", "S", "M", "P"][i]}
                  </div>
                ))}
              </div>
              <div>
                <div className="flex items-center gap-1 mb-0.5">
                  {[...Array(5)].map((_, i) => <Star key={i} size={12} className="text-primary fill-primary" />)}
                </div>
                <p className="text-xs text-muted-foreground">Trusted by 80+ companies worldwide</p>
              </div>
            </motion.div>
          </motion.div>
        </div>
      </section>

      {/* Marquee ticker */}
      <MarqueeStrip />

      {/* Client logos trust strip */}
      <ClientLogosStrip />

      {/* Services */}
      <section className="py-24 relative overflow-hidden" style={{ backgroundColor: "hsl(var(--secondary) / 0.25)" }}>
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <motion.div initial="hidden" whileInView="visible" viewport={{ once: true, margin: "-100px" }} variants={stagger}>
            <SectionTitle
              tag="What We Do"
              title="Services built for scale"
              sub="From initial concept to production deployment, we cover every phase of digital product development."
            />
            <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-5">
              {services.map((s, i) => (
                <SpotlightCard
                  key={s.title}
                  variants={fadeUp}
                  whileHover={{ y: i === 0 ? -3 : -6 }}
                  transition={{ type: "spring", stiffness: 300 }}
                  className={`group p-6 rounded-2xl bg-card border border-border hover:border-foreground/20 hover:shadow-2xl transition-all duration-300 cursor-pointer${i === 0 ? " md:col-span-2 flex gap-5 items-start" : ""}`}
                  data-testid={`card-service-${i}`}
                >
                  <motion.div
                    whileHover={{ scale: 1.15 }}
                    whileTap={{ scale: 0.9 }}
                    className={`flex-shrink-0 rounded-xl bg-secondary flex items-center justify-center text-muted-foreground group-hover:bg-foreground group-hover:text-background transition-all duration-200${i === 0 ? " w-14 h-14" : " w-10 h-10 mb-4"}`}
                  >
                    <s.icon size={i === 0 ? 26 : 20} />
                  </motion.div>
                  <div>
                    <h3 className={`font-serif font-semibold mb-2 transition-colors group-hover:text-foreground${i === 0 ? " text-xl mb-3" : " text-lg"}`}>{s.title}</h3>
                    <p className="text-sm text-muted-foreground leading-relaxed">{s.desc}</p>
                    <div className="mt-4 flex items-center gap-1 text-xs font-semibold text-foreground/40 opacity-0 group-hover:opacity-100 transition-opacity">
                      Learn more <ChevronRight size={12} />
                    </div>
                  </div>
                </SpotlightCard>
              ))}
            </div>
          </motion.div>
        </div>
      </section>

      {/* Portfolio Preview */}
      <section className="py-24">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <motion.div initial="hidden" whileInView="visible" viewport={{ once: true, margin: "-100px" }} variants={stagger}>
            <SectionTitle
              tag="Our Work"
              title="Products we're proud of"
              sub="A selection of projects that challenged us to do our best work."
            />
            <div className="grid grid-cols-1 md:grid-cols-2 gap-6 mb-10">
              {portfolioItems.map((item, i) => (
                <motion.div
                  key={item.title}
                  variants={fadeUp}
                  whileHover={{ y: -4 }}
                  className={`relative overflow-hidden rounded-2xl h-64 bg-gradient-to-br ${item.gradient} cursor-pointer group`}
                  data-testid={`card-portfolio-${i}`}
                >
                  <div className="absolute inset-0 bg-black/20 group-hover:bg-black/10 transition-colors" />
                  <div className="absolute inset-0 p-8 flex flex-col justify-end">
                    <span className="text-xs font-semibold uppercase tracking-widest text-white/70 mb-2">{item.category}</span>
                    <h3 className="font-serif text-2xl font-bold text-white mb-1">{item.title}</h3>
                    <p className="text-sm text-white/80">{item.desc}</p>
                  </div>
                  <div className="absolute top-6 right-6 opacity-0 group-hover:opacity-100 transition-opacity">
                    <div className="w-8 h-8 rounded-full bg-white/20 backdrop-blur-sm flex items-center justify-center">
                      <ArrowRight size={14} className="text-white" />
                    </div>
                  </div>
                </motion.div>
              ))}
            </div>
            <motion.div variants={fadeUp} className="text-center">
              <Link href="/portfolio">
                <motion.button
                  whileHover={{ scale: 1.03, y: -2 }}
                  whileTap={{ scale: 0.97 }}
                  className="px-6 py-3 rounded-xl border border-border font-semibold hover:bg-secondary transition-all"
                  data-testid="button-view-all-work"
                >
                  View All Work
                </motion.button>
              </Link>
            </motion.div>
          </motion.div>
        </div>
      </section>

      {/* Press / "As featured in" */}
      <section className="py-9 border-b border-border" style={{ backgroundColor: "hsl(var(--secondary) / 0.15)" }}>
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <motion.div
            initial={{ opacity: 0 }}
            whileInView={{ opacity: 1 }}
            viewport={{ once: true }}
            transition={{ duration: 0.6 }}
            className="flex flex-col sm:flex-row items-center gap-5 sm:gap-10"
          >
            <p className="text-[10px] font-bold uppercase tracking-[0.3em] text-muted-foreground/35 whitespace-nowrap flex-shrink-0">As featured in</p>
            <div className="w-px h-6 bg-border hidden sm:block flex-shrink-0" />
            <div className="flex flex-wrap items-center justify-center sm:justify-start gap-7">
              {pressFeatures.map((item) => (
                <div key={item.name} className="flex flex-col items-center sm:items-start gap-0.5">
                  <span className="font-serif font-bold text-sm text-muted-foreground/30 hover:text-muted-foreground/60 transition-colors tracking-tight">{item.name}</span>
                  <span className="text-[9px] text-muted-foreground/25 uppercase tracking-wider">{item.note}</span>
                </div>
              ))}
            </div>
          </motion.div>
        </div>
      </section>

      {/* Process */}
      <section className="py-24 border-y border-border relative overflow-hidden">
        <div
          className="absolute inset-0 -z-10"
          style={{
            backgroundImage: "linear-gradient(to right, hsl(var(--border) / 0.5) 1px, transparent 1px), linear-gradient(to bottom, hsl(var(--border) / 0.5) 1px, transparent 1px)",
            backgroundSize: "48px 48px",
          }}
        />
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <motion.div initial="hidden" whileInView="visible" viewport={{ once: true, margin: "-100px" }} variants={stagger}>
            <SectionTitle
              tag="How We Work"
              title="A process that delivers"
              sub="Four clear stages. No surprises, no scope creep. Just a reliable path from idea to launch."
            />
            <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-5">
              {processSteps.map((step, i) => (
                <motion.div
                  key={step.step}
                  variants={fadeUp}
                  className="relative p-6 rounded-xl bg-card/80 backdrop-blur-sm border border-border hover:border-foreground/20 hover:shadow-lg transition-all duration-300"
                  data-testid={`card-process-${i}`}
                >
                  <div className="w-8 h-8 rounded-lg border border-border flex items-center justify-center text-xs font-bold text-muted-foreground mb-5 font-mono">{step.step}</div>
                  <h3 className="font-serif text-lg font-semibold mb-2 tracking-tight">{step.title}</h3>
                  <p className="text-sm text-muted-foreground leading-relaxed">{step.desc}</p>
                  {i < processSteps.length - 1 && (
                    <div className="hidden lg:block absolute -right-3 top-10 w-6 h-px bg-border" />
                  )}
                </motion.div>
              ))}
            </div>
          </motion.div>
        </div>
      </section>

      {/* Stats — bordered panel */}
      <section className="border-y border-border">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <motion.div
            initial="hidden"
            whileInView="visible"
            viewport={{ once: true, margin: "-100px" }}
            variants={stagger}
            className="grid grid-cols-2 md:grid-cols-4 divide-x divide-border"
          >
            {stats.map((s, i) => (
              <motion.div key={s.label} variants={fadeUp} className="flex flex-col items-center justify-center py-12 px-6 text-center group" data-testid={`stat-${i}`}>
                <div className="font-serif font-black text-[clamp(3rem,6vw,5.5rem)] leading-none text-foreground mb-3 group-hover:scale-105 transition-transform duration-300 origin-bottom">
                  <AnimatedCounter to={s.value} suffix={s.suffix} />
                </div>
                <p className="text-[10px] uppercase tracking-[0.22em] font-bold text-muted-foreground/70">{s.label}</p>
              </motion.div>
            ))}
          </motion.div>
        </div>
      </section>

      {/* Video Testimonials */}
      <section className="py-24">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <motion.div initial="hidden" whileInView="visible" viewport={{ once: true, margin: "-80px" }} variants={stagger}>
            <SectionTitle
              tag="Client Stories"
              title="Hear it from the people who shipped with us"
              sub="Short, honest videos from founders and CTOs about working with Forge Studio."
            />
            <div className="grid grid-cols-1 md:grid-cols-3 gap-6">
              {videoTestimonials.map((t, i) => (
                <motion.div
                  key={t.name}
                  variants={fadeUp}
                  whileHover={{ y: -6 }}
                  transition={{ type: "spring", stiffness: 300 }}
                  className="group relative rounded-2xl overflow-hidden border border-border bg-card hover:border-primary/30 hover:shadow-xl transition-all duration-300"
                  data-testid={`card-video-testimonial-${i}`}
                >
                  {/* Thumbnail */}
                  <div className="relative overflow-hidden">
                    <div className={`h-48 bg-gradient-to-br ${t.gradient} relative`}>
                      {/* Noise texture overlay */}
                      <div className="absolute inset-0 opacity-20"
                        style={{ backgroundImage: "url(\"data:image/svg+xml,%3Csvg viewBox='0 0 256 256' xmlns='http://www.w3.org/2000/svg'%3E%3Cfilter id='noise'%3E%3CfeTurbulence type='fractalNoise' baseFrequency='0.9' numOctaves='4' stitchTiles='stitch'/%3E%3C/filter%3E%3Crect width='100%25' height='100%25' filter='url(%23noise)' opacity='1'/%3E%3C/svg%3E\")", backgroundSize: "128px" }} />
                      {/* Gradient overlay */}
                      <div className="absolute inset-0 bg-gradient-to-t from-black/60 via-black/10 to-transparent" />
                      {/* Avatar initials */}
                      <div className="absolute top-4 left-4 w-10 h-10 rounded-xl bg-white/15 backdrop-blur-sm border border-white/20 flex items-center justify-center text-white font-bold text-sm">
                        {t.avatar}
                      </div>
                      {/* Duration badge */}
                      <div className="absolute top-4 right-4 px-2 py-0.5 rounded-md bg-black/50 backdrop-blur-sm text-white text-[10px] font-mono">
                        {t.duration}
                      </div>
                      {/* Play button — centered */}
                      <button
                        onClick={() => setActiveVideo(t)}
                        className="absolute inset-0 flex items-center justify-center"
                        aria-label={`Play ${t.name}'s testimonial`}
                        data-cursor="link"
                      >
                        <motion.div
                          whileHover={{ scale: 1.1 }}
                          whileTap={{ scale: 0.93 }}
                          className="relative"
                        >
                          {/* Pulsing ring */}
                          <motion.div
                            animate={{ scale: [1, 1.35, 1], opacity: [0.4, 0, 0.4] }}
                            transition={{ repeat: Infinity, duration: 2.2, ease: "easeOut" as const }}
                            className="absolute inset-0 rounded-full bg-white/30"
                          />
                          {/* Play circle */}
                          <div className="relative w-14 h-14 rounded-full bg-white/20 backdrop-blur-sm border border-white/40 flex items-center justify-center shadow-xl group-hover:bg-white/35 transition-colors">
                            {/* Triangle play icon */}
                            <svg viewBox="0 0 24 24" fill="white" className="w-5 h-5 ml-0.5">
                              <path d="M8 5v14l11-7z" />
                            </svg>
                          </div>
                        </motion.div>
                      </button>
                    </div>
                  </div>

                  {/* Card content */}
                  <div className="p-5">
                    <div className="flex items-center gap-0.5 mb-3">
                      {[...Array(5)].map((_, si) => (
                        <Star key={si} size={11} className="text-primary fill-primary" />
                      ))}
                    </div>
                    <p className="text-sm text-muted-foreground leading-relaxed mb-4 line-clamp-3 italic">
                      "{t.quote}"
                    </p>
                    <div className="flex items-center justify-between pt-3 border-t border-border">
                      <div>
                        <p className="text-sm font-semibold">{t.name}</p>
                        <p className="text-xs text-muted-foreground">{t.role} · {t.company}</p>
                      </div>
                      <button
                        onClick={() => setActiveVideo(t)}
                        className="flex items-center gap-1.5 text-xs font-semibold text-primary hover:underline"
                        data-cursor="link"
                      >
                        Watch
                        <svg viewBox="0 0 24 24" fill="currentColor" className="w-3 h-3 ml-0.5"><path d="M8 5v14l11-7z" /></svg>
                      </button>
                    </div>
                    {/* Result metric */}
                    <div className="mt-3 px-3 py-2 rounded-lg bg-primary/8 border border-primary/15">
                      <p className="text-[10px] font-bold text-primary uppercase tracking-wider mb-0.5">Result</p>
                      <p className="text-xs text-foreground font-medium">{t.result}</p>
                    </div>
                  </div>
                </motion.div>
              ))}
            </div>
          </motion.div>
        </div>
      </section>

      {/* Team */}
      <section className="py-24">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <motion.div initial="hidden" whileInView="visible" viewport={{ once: true, margin: "-100px" }} variants={stagger}>
            <SectionTitle
              tag="The Team"
              title="People who care about craft"
              sub="Small enough to be nimble, experienced enough to handle anything."
            />
            <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-6">
              {team.map((member, i) => (
                <motion.div
                  key={member.name}
                  variants={fadeUp}
                  whileHover={{ y: -6 }}
                  transition={{ type: "spring", stiffness: 300 }}
                  className="p-6 rounded-2xl bg-card border border-border text-center"
                  data-testid={`card-team-${i}`}
                >
                  <div className={`w-16 h-16 rounded-2xl ${member.color} flex items-center justify-center text-white font-bold text-xl font-serif mx-auto mb-4`}>
                    {member.initials}
                  </div>
                  <h3 className="font-serif font-semibold text-lg mb-0.5">{member.name}</h3>
                  <p className="text-xs text-primary font-semibold mb-3">{member.role}</p>
                  <p className="text-xs text-muted-foreground leading-relaxed">{member.bio}</p>
                </motion.div>
              ))}
            </div>
          </motion.div>
        </div>
      </section>

      {/* Blog Teaser */}
      <section className="py-20 bg-secondary/30">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <motion.div
            initial="hidden"
            whileInView="visible"
            viewport={{ once: true, margin: "-80px" }}
            variants={stagger}
          >
            <motion.div variants={fadeUp} className="flex items-end justify-between mb-10">
              <div>
                <span className="block text-xs font-semibold uppercase tracking-widest text-primary mb-3">From the team</span>
                <h2 className="font-serif text-3xl md:text-4xl font-bold">Ideas worth reading</h2>
              </div>
              <Link href="/blog">
                <motion.button
                  whileHover={{ x: 3 }}
                  className="hidden sm:flex items-center gap-1.5 text-sm text-muted-foreground hover:text-primary transition-colors"
                >
                  All articles <ArrowRight size={14} />
                </motion.button>
              </Link>
            </motion.div>

            <div className="grid grid-cols-1 md:grid-cols-3 gap-6">
              {[
                { slug: "custom-software-vs-saas", title: "Custom Software vs. SaaS: How to Know Which One Your Business Actually Needs", category: "Strategy", gradient: "from-zinc-700 to-zinc-900", initials: "SY", color: "bg-zinc-600", author: "Sunayana Yakkala", mins: 5 },
                { slug: "react-performance-patterns", title: "The 5 React Performance Patterns We Use on Every Production App", category: "Engineering", gradient: "from-zinc-600 to-zinc-800", initials: "RK", color: "bg-zinc-500", author: "Rohiith Krishnan R", mins: 5 },
                { slug: "design-system-from-scratch", title: "How We Build a Design System for a New Client in 2 Weeks", category: "Design", gradient: "from-zinc-800 to-zinc-950", initials: "GD", color: "bg-zinc-700", author: "Ganesh Siddhartha Duppala", mins: 5 },
              ].map((post) => (
                <motion.div key={post.slug} variants={fadeUp}>
                  <Link href={`/blog/${post.slug}`}>
                    <motion.div whileHover={{ y: -4 }} className="group rounded-2xl overflow-hidden border border-border bg-card cursor-pointer">
                      <div className={`h-36 bg-gradient-to-br ${post.gradient} flex items-end p-4`}>
                        <span className="px-2.5 py-1 rounded-full bg-white/20 text-white text-xs font-semibold">{post.category}</span>
                      </div>
                      <div className="p-5">
                        <div className="flex items-center gap-2 mb-3">
                          <div className={`w-6 h-6 rounded-full ${post.color} flex items-center justify-center text-white text-[9px] font-bold`}>{post.initials}</div>
                          <span className="text-xs text-muted-foreground truncate">{post.author}</span>
                          <span className="ml-auto text-xs text-muted-foreground whitespace-nowrap">{post.mins} min</span>
                        </div>
                        <h3 className="font-serif text-sm font-bold leading-snug group-hover:text-primary transition-colors">{post.title}</h3>
                      </div>
                    </motion.div>
                  </Link>
                </motion.div>
              ))}
            </div>
          </motion.div>
        </div>
      </section>

      {/* Comparison Teaser */}
      <section className="py-12 border-b border-border">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <motion.div
            initial="hidden"
            whileInView="visible"
            viewport={{ once: true, margin: "-60px" }}
            variants={stagger}
          >
            <motion.div variants={fadeUp} className="flex flex-col sm:flex-row items-start sm:items-center justify-between gap-6 p-7 rounded-2xl bg-card border border-border">
              <div className="flex items-start gap-4">
                <div className="w-11 h-11 rounded-xl bg-secondary flex items-center justify-center flex-shrink-0">
                  <TbChartBar size={20} className="text-muted-foreground" />
                </div>
                <div>
                  <h3 className="font-semibold text-base mb-1">Forge Studio vs. In-House vs. Freelancer</h3>
                  <p className="text-sm text-muted-foreground">Side-by-side breakdown of cost, speed, risk, and quality across 19 features.</p>
                </div>
              </div>
              <Link href="/compare">
                <motion.button
                  whileHover={{ scale: 1.04, x: 3 }}
                  whileTap={{ scale: 0.97 }}
                  className="flex items-center gap-2 px-5 py-2.5 rounded-xl border border-primary text-primary font-semibold text-sm hover:bg-primary/10 transition-all whitespace-nowrap"
                  data-testid="button-compare-teaser"
                >
                  See Comparison
                  <ArrowRight size={15} />
                </motion.button>
              </Link>
            </motion.div>

            {/* Tech stack teaser */}
            <motion.div variants={fadeUp} className="flex flex-col sm:flex-row items-start sm:items-center justify-between gap-6 p-7 rounded-2xl bg-card border border-border">
              <div className="flex items-start gap-4">
                <div className="w-11 h-11 rounded-xl bg-secondary flex items-center justify-center flex-shrink-0">
                  <TbStack size={20} className="text-muted-foreground" />
                </div>
                <div>
                  <h3 className="font-semibold text-base mb-1">Our tech stack</h3>
                  <p className="text-sm text-muted-foreground">React, TypeScript, Node, PostgreSQL, AWS and more — click any tool to see exactly why we use it.</p>
                </div>
              </div>
              <Link href="/tech-stack">
                <motion.button
                  whileHover={{ scale: 1.04, x: 3 }}
                  whileTap={{ scale: 0.97 }}
                  className="flex items-center gap-2 px-5 py-2.5 rounded-xl border border-border text-muted-foreground font-semibold text-sm hover:border-foreground hover:text-foreground transition-all whitespace-nowrap"
                  data-testid="button-tech-stack-teaser"
                >
                  Explore Stack
                  <ArrowRight size={15} />
                </motion.button>
              </Link>
            </motion.div>

            {/* FAQ teaser */}
            <motion.div variants={fadeUp} className="flex flex-col sm:flex-row items-start sm:items-center justify-between gap-6 p-7 rounded-2xl bg-card border border-border">
              <div className="flex items-start gap-4">
                <div className="w-11 h-11 rounded-xl bg-secondary flex items-center justify-center flex-shrink-0">
                  <TbHelp size={20} className="text-muted-foreground" />
                </div>
                <div>
                  <h3 className="font-semibold text-base mb-1">Frequently asked questions</h3>
                  <p className="text-sm text-muted-foreground">Pricing, process, IP ownership, timelines — 28 honest answers before you even reach out.</p>
                </div>
              </div>
              <Link href="/faq">
                <motion.button
                  whileHover={{ scale: 1.04, x: 3 }}
                  whileTap={{ scale: 0.97 }}
                  className="flex items-center gap-2 px-5 py-2.5 rounded-xl border border-border text-muted-foreground font-semibold text-sm hover:border-primary hover:text-primary transition-all whitespace-nowrap"
                  data-testid="button-faq-teaser"
                >
                  Browse FAQ
                  <ArrowRight size={15} />
                </motion.button>
              </Link>
            </motion.div>
          </motion.div>
        </div>
      </section>

      {/* ROI Calculator Teaser */}
      <section className="py-20">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <motion.div
            initial="hidden"
            whileInView="visible"
            viewport={{ once: true, margin: "-80px" }}
            variants={stagger}
          >
            <motion.div
              variants={fadeUp}
              className="relative overflow-hidden rounded-3xl bg-gradient-to-br from-primary/20 via-primary/5 to-transparent border border-primary/20 p-10 md:p-14"
            >
              <div className="absolute inset-0 -z-10">
                <div className="absolute top-0 right-0 w-80 h-80 rounded-full bg-primary/10 blur-3xl" />
                <div className="absolute bottom-0 left-1/4 w-64 h-64 rounded-full bg-foreground/3 blur-3xl" />
              </div>
              <div className="flex flex-col md:flex-row items-start md:items-center justify-between gap-8">
                <div className="max-w-xl">
                  <span className="inline-block text-xs font-semibold uppercase tracking-widest text-primary mb-3">Free Tool</span>
                  <h2 className="font-serif text-3xl md:text-4xl font-bold mb-4">
                    How much is manual work{" "}
                    <span className="text-transparent bg-clip-text bg-gradient-to-r from-foreground to-muted-foreground">
                      costing you?
                    </span>
                  </h2>
                  <p className="text-muted-foreground leading-relaxed">
                    Our ROI Calculator shows you exactly how much time and money your team spends on tasks a custom app could automate — and when it would pay for itself.
                  </p>
                  <div className="flex flex-wrap gap-4 mt-6 text-sm text-muted-foreground">
                    {["Labor cost analysis", "Break-even timeline", "5-year projection"].map((t) => (
                      <span key={t} className="flex items-center gap-1.5">
                        <span className="w-1.5 h-1.5 rounded-full bg-primary" />{t}
                      </span>
                    ))}
                  </div>
                </div>
                <Link href="/roi-calculator">
                  <motion.button
                    whileHover={{ scale: 1.05, y: -2 }}
                    whileTap={{ scale: 0.97 }}
                    className="flex-shrink-0 flex items-center gap-2 px-8 py-4 rounded-xl bg-primary text-primary-foreground font-semibold text-lg shadow-xl hover:shadow-primary/30 transition-all"
                    data-testid="button-roi-calculator"
                  >
                    Calculate My ROI
                    <ArrowRight size={20} />
                  </motion.button>
                </Link>
              </div>
            </motion.div>
          </motion.div>
        </div>
      </section>

      {/* Written Testimonials */}
      <section className="py-20 border-t border-border">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <motion.div initial="hidden" whileInView="visible" viewport={{ once: true, margin: "-80px" }} variants={stagger}>
            <motion.p variants={fadeUp} className="text-center text-[10px] font-bold uppercase tracking-[0.3em] text-muted-foreground/50 mb-10">What our clients say</motion.p>
            <div className="grid grid-cols-1 md:grid-cols-3 gap-6">
              {writtenTestimonials.map((t) => (
                <motion.div
                  key={t.name}
                  variants={fadeUp}
                  className="p-7 rounded-2xl bg-card border border-border flex flex-col gap-5 hover:border-foreground/20 hover:shadow-lg transition-all duration-300"
                >
                  <div className="flex gap-0.5">
                    {[...Array(5)].map((_, si) => <Star key={si} size={12} className="text-primary fill-primary" />)}
                  </div>
                  <p className="text-sm leading-relaxed text-foreground/90 italic flex-1">"{t.quote}"</p>
                  <div className="flex items-center gap-3 pt-4 border-t border-border">
                    <div className={`w-9 h-9 rounded-full ${t.color} flex items-center justify-center text-white text-xs font-bold flex-shrink-0`}>
                      {t.initials}
                    </div>
                    <div>
                      <p className="text-sm font-semibold">{t.name}</p>
                      <p className="text-xs text-muted-foreground">{t.role} · {t.company}</p>
                    </div>
                  </div>
                </motion.div>
              ))}
            </div>
          </motion.div>
        </div>
      </section>

      {/* Contact CTA */}
      <section className="py-24 bg-secondary/30">
        <div className="max-w-4xl mx-auto px-4 sm:px-6 lg:px-8 text-center">
          <motion.div
            initial="hidden"
            whileInView="visible"
            viewport={{ once: true, margin: "-100px" }}
            variants={stagger}
          >
            <motion.span variants={fadeUp} className="inline-block text-xs font-semibold uppercase tracking-widest text-primary mb-4">
              Get Started
            </motion.span>
            <motion.h2 variants={fadeUp} className="font-serif text-4xl md:text-5xl font-bold mb-6">
              Ready to build something{" "}
              <span className="text-transparent bg-clip-text bg-gradient-to-r from-foreground to-muted-foreground">
                great?
              </span>
            </motion.h2>
            <motion.p variants={fadeUp} className="text-muted-foreground text-lg mb-8 max-w-xl mx-auto">
              Tell us about your project. We'll come back within 24 hours with an honest assessment and a clear path forward.
            </motion.p>

            {/* Risk reversal */}
            <motion.div variants={fadeUp} className="flex flex-wrap items-center justify-center gap-5 mb-10">
              {ctaGuarantees.map((item) => (
                <span key={item} className="flex items-center gap-2 text-xs text-muted-foreground">
                  <span className="w-4 h-4 rounded-full border border-border flex items-center justify-center flex-shrink-0">
                    <span className="w-1.5 h-1.5 rounded-full bg-primary/60 block" />
                  </span>
                  {item}
                </span>
              ))}
            </motion.div>

            <motion.div variants={fadeUp} className="flex flex-col sm:flex-row gap-4 justify-center">
              <Link href="/contact">
                <motion.button
                  whileHover={{ scale: 1.03, y: -2 }}
                  whileTap={{ scale: 0.97 }}
                  className="group relative overflow-hidden flex items-center gap-2 px-8 py-3 rounded-xl bg-primary text-primary-foreground font-semibold shadow-lg transition-all"
                  data-testid="button-cta-contact"
                >
                  <span className="relative z-10 flex items-center gap-2">
                    Start My Project
                    <ArrowRight size={18} />
                  </span>
                  <span className="absolute inset-0 -skew-x-12 bg-white/20 -translate-x-full group-hover:translate-x-full transition-transform duration-500 ease-in-out" />
                </motion.button>
              </Link>
              <Link href="/contact">
                <motion.button
                  whileHover={{ scale: 1.03, y: -2 }}
                  whileTap={{ scale: 0.97 }}
                  className="flex items-center gap-2 px-8 py-3 rounded-xl border border-border font-semibold hover:bg-card transition-all"
                  data-testid="button-cta-schedule"
                >
                  Book a Free Call
                </motion.button>
              </Link>
            </motion.div>
            <motion.p variants={fadeUp} className="mt-6 text-xs text-muted-foreground/50">
              Not ready yet?{" "}
              <Link href="/faq"><span className="underline underline-offset-2 hover:text-foreground transition-colors cursor-pointer">Read our FAQs</span></Link>
              {" "}or{" "}
              <Link href="/portfolio"><span className="underline underline-offset-2 hover:text-foreground transition-colors cursor-pointer">browse case studies</span></Link>
              {" "}first.
            </motion.p>
          </motion.div>
        </div>
      </section>

      <Footer />

      {/* Sticky urgency bar */}
      <StickyScrollCTA />

      {/* Video modal */}
      {activeVideo && (
        <VideoTestimonialModal
          isOpen={!!activeVideo}
          onClose={() => setActiveVideo(null)}
          videoId={activeVideo.videoId}
          name={activeVideo.name}
          role={activeVideo.role}
          company={activeVideo.company}
        />
      )}
    </div>
  );
}
