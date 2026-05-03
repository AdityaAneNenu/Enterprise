import { useRef, useEffect, useState } from "react";
import { Link } from "wouter";
import { motion, useInView, useMotionValue, useSpring } from "framer-motion";
import { ArrowRight, ChevronRight, Code2, Smartphone, Palette, Cloud, BarChart3, Shield, Star, HelpCircle, Layers } from "lucide-react";
import Footer from "@/components/Footer";
import VisitorCounter from "@/components/VisitorCounter";
import VideoTestimonialModal from "@/components/VideoTestimonialModal";
import Seo from "@/components/Seo";

const fadeUp = {
  hidden: { opacity: 0, y: 20 },
  visible: { opacity: 1, y: 0, transition: { duration: 0.6, ease: "easeOut" as const } },
};

const stagger = {
  hidden: {},
  visible: { transition: { staggerChildren: 0.1 } },
};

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

const services = [
  { icon: Code2, title: "Web Development", desc: "Scalable web applications built with modern frameworks and best practices.", color: "text-blue-500" },
  { icon: Smartphone, title: "Mobile Apps", desc: "Native and cross-platform mobile experiences that users love.", color: "text-green-500" },
  { icon: Palette, title: "UI/UX Design", desc: "Beautiful, intuitive interfaces backed by user research and design systems.", color: "text-purple-500" },
  { icon: Cloud, title: "Cloud & DevOps", desc: "Reliable infrastructure, CI/CD pipelines, and scalable cloud architecture.", color: "text-primary" },
  { icon: BarChart3, title: "Data & Analytics", desc: "Custom dashboards and data pipelines that turn information into insight.", color: "text-yellow-500" },
  { icon: Shield, title: "Security & QA", desc: "Comprehensive testing and security reviews for production-grade software.", color: "text-red-500" },
];

const portfolioItems = [
  { title: "HealthFlow", category: "Web App", desc: "A patient management platform serving 200+ clinics.", gradient: "from-blue-600 to-indigo-800" },
  { title: "TradeSpark", category: "FinTech", desc: "Real-time trading dashboard with advanced analytics.", gradient: "from-emerald-600 to-teal-800" },
  { title: "CreatorHub", category: "SaaS", desc: "Content creator monetization platform with 50k+ users.", gradient: "from-purple-600 to-pink-800" },
  { title: "LogiTrack", category: "Mobile App", desc: "Fleet management app processing 1M+ daily events.", gradient: "from-orange-600 to-red-800" },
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
  { name: "Sunayana Yakkala", role: "Co-founder & CEO", bio: "Visionary leader driving the company's strategy and client relationships. Passionate about turning bold ideas into market-ready products.", initials: "SY", color: "bg-purple-500" },
  { name: "Duggi Venkata Siva Lalitaaditya", role: "Co-founder & CTO", bio: "Full-stack architect with deep expertise in scalable systems and cloud platforms. Obsessed with clean code and elegant solutions.", initials: "DL", color: "bg-blue-500" },
  { name: "Rohiith Krishnan R", role: "Co-founder & Head of Engineering", bio: "Systems engineer who has shipped production software at scale. Leads the team with a focus on quality, speed, and reliability.", initials: "RK", color: "bg-primary" },
  { name: "Ganesh Siddhartha Duppala", role: "Co-founder & Head of Design", bio: "Creative force behind the studio's design direction. Crafts interfaces that are beautiful, intuitive, and grounded in user research.", initials: "GD", color: "bg-emerald-500" },
];

function SectionTitle({ tag, title, sub }: { tag: string; title: string; sub?: string }) {
  return (
    <motion.div variants={fadeUp} className="text-center max-w-2xl mx-auto mb-14">
      <span className="inline-block text-xs font-semibold uppercase tracking-widest text-primary mb-3">{tag}</span>
      <h2 className="font-serif text-3xl md:text-4xl font-bold text-foreground mb-4">{title}</h2>
      {sub && <p className="text-muted-foreground leading-relaxed">{sub}</p>}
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
    gradient: "from-blue-600 to-indigo-800",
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
    gradient: "from-emerald-600 to-teal-800",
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
    gradient: "from-amber-600 to-orange-700",
    avatar: "JC",
    duration: "2:41",
  },
];

export default function Home() {
  const [activeVideo, setActiveVideo] = useState<(typeof videoTestimonials)[0] | null>(null);

  return (
    <div className="min-h-screen bg-background">
      <Seo
        title="Forge Studio"
        description="We build web apps, mobile apps, and SaaS products for ambitious companies. Fixed-fee engagements, senior engineers, and no black boxes. Based in Bengaluru, India."
        path="/"
      />

      {/* Hero */}
      <section className="relative min-h-screen flex items-center overflow-hidden">
        {/* Animated background */}
        <div className="absolute inset-0 -z-10">
          <div className="absolute top-1/4 left-1/4 w-96 h-96 rounded-full bg-primary/10 blur-3xl animate-pulse" />
          <div className="absolute bottom-1/4 right-1/4 w-80 h-80 rounded-full bg-blue-500/10 blur-3xl animate-pulse" style={{ animationDelay: "1s" }} />
          <div className="absolute top-1/2 left-1/2 -translate-x-1/2 -translate-y-1/2 w-[600px] h-[600px] rounded-full bg-purple-500/5 blur-3xl" />
          <div className="absolute inset-0 bg-[linear-gradient(to_right,hsl(var(--border))_1px,transparent_1px),linear-gradient(to_bottom,hsl(var(--border))_1px,transparent_1px)] bg-[size:4rem_4rem] opacity-20" />
        </div>

        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 pt-24 pb-16">
          <motion.div
            initial="hidden"
            animate="visible"
            variants={stagger}
            className="max-w-4xl"
          >
            <motion.div variants={fadeUp} className="flex flex-wrap items-center gap-3 mb-8">
              <div className="inline-flex items-center gap-2 px-3 py-1.5 rounded-full border border-primary/40 bg-primary/10 text-xs font-semibold text-primary">
                <motion.span
                  animate={{ scale: [1, 1.4, 1], opacity: [1, 0.6, 1] }}
                  transition={{ repeat: Infinity, duration: 1.4, ease: "easeInOut" }}
                  className="w-1.5 h-1.5 rounded-full bg-primary block"
                />
                Only 2 slots left this quarter
              </div>
              <div className="inline-flex items-center gap-2 px-3 py-1.5 rounded-full border border-border bg-card text-xs text-muted-foreground">
                <span className="w-1.5 h-1.5 rounded-full bg-green-500 animate-pulse" />
                Next availability: Q3 2026
              </div>
            </motion.div>

            <motion.h1
              variants={fadeUp}
              className="font-serif text-5xl md:text-7xl font-bold leading-[1.05] tracking-tight mb-6"
            >
              We build{" "}
              <span className="text-transparent bg-clip-text bg-gradient-to-r from-primary via-orange-400 to-amber-300">
                digital products
              </span>{" "}
              that move the needle
            </motion.h1>

            <motion.p
              variants={fadeUp}
              className="text-lg md:text-xl text-muted-foreground leading-relaxed max-w-2xl mb-10"
            >
              Forge Studio partners with ambitious companies to design and engineer web applications, mobile apps, and software platforms. We turn your vision into something people actually want to use.
            </motion.p>

            <motion.div variants={fadeUp} className="flex flex-col sm:flex-row gap-4">
              <Link href="/contact">
                <motion.button
                  whileHover={{ scale: 1.03, y: -2 }}
                  whileTap={{ scale: 0.97 }}
                  className="flex items-center gap-2 px-6 py-3 rounded-xl bg-primary text-primary-foreground font-semibold shadow-lg hover:shadow-primary/30 transition-all"
                  data-testid="button-start-project"
                >
                  Start a Project
                  <ArrowRight size={18} />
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
                {["bg-blue-500", "bg-purple-500", "bg-primary", "bg-emerald-500"].map((c, i) => (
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

      {/* Services */}
      <section className="py-24 bg-secondary/30">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <motion.div initial="hidden" whileInView="visible" viewport={{ once: true, margin: "-100px" }} variants={stagger}>
            <SectionTitle
              tag="What We Do"
              title="Services built for scale"
              sub="From initial concept to production deployment, we cover every phase of digital product development."
            />
            <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6">
              {services.map((s, i) => (
                <motion.div
                  key={s.title}
                  variants={fadeUp}
                  whileHover={{ y: -6 }}
                  transition={{ type: "spring", stiffness: 300 }}
                  className="group p-6 rounded-2xl bg-card border border-border hover:border-primary/40 hover:shadow-xl transition-all duration-300 cursor-pointer"
                  data-testid={`card-service-${i}`}
                >
                  <div className={`w-10 h-10 rounded-xl bg-secondary flex items-center justify-center mb-4 group-hover:scale-110 transition-transform ${s.color}`}>
                    <s.icon size={20} />
                  </div>
                  <h3 className="font-serif text-lg font-semibold mb-2">{s.title}</h3>
                  <p className="text-sm text-muted-foreground leading-relaxed">{s.desc}</p>
                  <div className="mt-4 flex items-center gap-1 text-xs font-medium text-primary opacity-0 group-hover:opacity-100 transition-opacity">
                    Learn more <ChevronRight size={12} />
                  </div>
                </motion.div>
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

      {/* Process */}
      <section className="py-24 bg-secondary/30">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <motion.div initial="hidden" whileInView="visible" viewport={{ once: true, margin: "-100px" }} variants={stagger}>
            <SectionTitle
              tag="How We Work"
              title="A process that delivers"
              sub="Four clear stages. No surprises, no scope creep. Just a reliable path from idea to launch."
            />
            <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-6">
              {processSteps.map((step, i) => (
                <motion.div
                  key={step.step}
                  variants={fadeUp}
                  className="relative p-6 rounded-2xl bg-card border border-border"
                  data-testid={`card-process-${i}`}
                >
                  <div className="text-5xl font-serif font-bold text-primary/20 mb-4">{step.step}</div>
                  <h3 className="font-serif text-lg font-semibold mb-2">{step.title}</h3>
                  <p className="text-sm text-muted-foreground leading-relaxed">{step.desc}</p>
                  {i < processSteps.length - 1 && (
                    <div className="hidden lg:block absolute -right-3 top-1/2 -translate-y-1/2 w-6 h-px bg-border" />
                  )}
                </motion.div>
              ))}
            </div>
          </motion.div>
        </div>
      </section>

      {/* Stats */}
      <section className="py-24 bg-foreground dark:bg-secondary text-background dark:text-foreground">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <motion.div
            initial="hidden"
            whileInView="visible"
            viewport={{ once: true, margin: "-100px" }}
            variants={stagger}
            className="grid grid-cols-2 md:grid-cols-4 gap-8"
          >
            {stats.map((s, i) => (
              <motion.div key={s.label} variants={fadeUp} className="text-center" data-testid={`stat-${i}`}>
                <div className="font-serif text-5xl md:text-6xl font-bold text-primary mb-2">
                  <AnimatedCounter to={s.value} suffix={s.suffix} />
                </div>
                <p className="text-sm font-medium opacity-70">{s.label}</p>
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
                { slug: "custom-software-vs-saas", title: "Custom Software vs. SaaS: How to Know Which One Your Business Actually Needs", category: "Strategy", gradient: "from-purple-700 via-indigo-700 to-blue-800", initials: "SY", color: "bg-purple-500", author: "Sunayana Yakkala", mins: 5 },
                { slug: "react-performance-patterns", title: "The 5 React Performance Patterns We Use on Every Production App", category: "Engineering", gradient: "from-blue-700 via-cyan-700 to-teal-800", initials: "RK", color: "bg-amber-500", author: "Rohiith Krishnan R", mins: 5 },
                { slug: "design-system-from-scratch", title: "How We Build a Design System for a New Client in 2 Weeks", category: "Design", gradient: "from-emerald-700 via-teal-700 to-cyan-800", initials: "GD", color: "bg-emerald-500", author: "Ganesh Siddhartha Duppala", mins: 5 },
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
                <div className="w-11 h-11 rounded-xl bg-primary/10 flex items-center justify-center flex-shrink-0">
                  <BarChart3 size={20} className="text-primary" />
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
                <div className="w-11 h-11 rounded-xl bg-blue-500/10 flex items-center justify-center flex-shrink-0">
                  <Layers size={20} className="text-blue-400" />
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
                  className="flex items-center gap-2 px-5 py-2.5 rounded-xl border border-border text-muted-foreground font-semibold text-sm hover:border-blue-400 hover:text-blue-400 transition-all whitespace-nowrap"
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
                <div className="w-11 h-11 rounded-xl bg-purple-500/10 flex items-center justify-center flex-shrink-0">
                  <HelpCircle size={20} className="text-purple-500" />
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
                <div className="absolute bottom-0 left-1/4 w-64 h-64 rounded-full bg-amber-400/5 blur-3xl" />
              </div>
              <div className="flex flex-col md:flex-row items-start md:items-center justify-between gap-8">
                <div className="max-w-xl">
                  <span className="inline-block text-xs font-semibold uppercase tracking-widest text-primary mb-3">Free Tool</span>
                  <h2 className="font-serif text-3xl md:text-4xl font-bold mb-4">
                    How much is manual work{" "}
                    <span className="text-transparent bg-clip-text bg-gradient-to-r from-primary to-amber-300">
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
              <span className="text-transparent bg-clip-text bg-gradient-to-r from-primary to-amber-300">
                great?
              </span>
            </motion.h2>
            <motion.p variants={fadeUp} className="text-muted-foreground text-lg mb-10 max-w-xl mx-auto">
              Tell us about your project. We'll come back within 24 hours with an honest assessment and a clear path forward.
            </motion.p>
            <motion.div variants={fadeUp} className="flex flex-col sm:flex-row gap-4 justify-center">
              <Link href="/contact">
                <motion.button
                  whileHover={{ scale: 1.03, y: -2 }}
                  whileTap={{ scale: 0.97 }}
                  className="flex items-center gap-2 px-8 py-3 rounded-xl bg-primary text-primary-foreground font-semibold shadow-lg hover:shadow-primary/30 transition-all"
                  data-testid="button-cta-contact"
                >
                  Start a Project
                  <ArrowRight size={18} />
                </motion.button>
              </Link>
              <Link href="/contact">
                <motion.button
                  whileHover={{ scale: 1.03, y: -2 }}
                  whileTap={{ scale: 0.97 }}
                  className="flex items-center gap-2 px-8 py-3 rounded-xl border border-border font-semibold hover:bg-card transition-all"
                  data-testid="button-cta-schedule"
                >
                  Schedule a Call
                </motion.button>
              </Link>
            </motion.div>
          </motion.div>
        </div>
      </section>

      <Footer />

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
