import { motion } from "framer-motion";
import { ArrowRight } from "lucide-react";
import { TbCode, TbDeviceMobile, TbPalette, TbCloud, TbChartBar, TbShieldCheck, TbCircleCheck } from "react-icons/tb";
import { Link } from "wouter";
import Footer from "@/components/Footer";
import VisitorCounter from "@/components/VisitorCounter";
import Seo from "@/components/Seo";
import { makeBreadcrumb, makeServiceSchema } from "@/lib/seo-helpers";
import { fadeUp, stagger } from "@/lib/motion";

const services = [
  {
    icon: TbCode,
    title: "Web Development",
    tagline: "Modern, fast, and maintainable",
    priceFrom: "From ₹6.5L",
    desc: "We build web applications that scale from day one. Our engineering team uses modern frameworks and battle-tested patterns to deliver software you won't need to rewrite in two years.",
    features: ["React, Next.js, TypeScript", "API design and integration", "Performance optimization", "Accessible, semantic markup", "SEO best practices"],
    idealFor: ["Post-seed SaaS founders moving fast", "B2B platforms replacing legacy software", "E-commerce businesses scaling beyond Shopify"],
  },
  {
    icon: TbDeviceMobile,
    title: "Mobile Apps",
    tagline: "Native experiences, cross-platform reach",
    priceFrom: "From ₹12.5L",
    desc: "From iOS and Android to React Native and Expo, we build mobile apps that feel at home on every device. We care about performance, gestures, and the small details that make apps delightful.",
    features: ["iOS & Android native", "React Native / Expo", "Push notifications", "Offline-first architecture", "App Store submissions"],
    idealFor: ["Consumer products where UX is the differentiator", "Field teams needing offline-capable tools", "Marketplace businesses with mobile-first users"],
  },
  {
    icon: TbPalette,
    title: "UI/UX Design",
    tagline: "Design that solves real problems",
    priceFrom: "From ₹4L",
    desc: "Great design is invisible. We create interfaces that guide users naturally toward their goals, backed by research and refined through iteration. Every pixel is intentional.",
    features: ["User research & interviews", "Wireframing & prototyping", "Design systems", "Usability testing", "Handoff-ready Figma files"],
    idealFor: ["Companies with engineers but no design team", "Products with high churn or low activation rates", "Rebrand and design system consolidation projects"],
  },
  {
    icon: TbCloud,
    title: "Cloud & DevOps",
    tagline: "Infrastructure that lets you sleep",
    priceFrom: "From ₹2.5L / mo",
    desc: "Reliable, observable, and easy to manage. We set up cloud infrastructure, CI/CD pipelines, and monitoring that give you confidence every time you ship.",
    features: ["AWS, GCP, Vercel, Railway", "CI/CD pipelines", "Docker & containerization", "Monitoring & alerting", "Cost optimization"],
    idealFor: ["Scale-ups hitting infrastructure ceilings", "Teams still deploying manually to production", "Cloud cost reduction and architecture audits"],
  },
  {
    icon: TbChartBar,
    title: "Data & Analytics",
    tagline: "From raw data to clear decisions",
    priceFrom: "From ₹8L",
    desc: "We design and build data pipelines, custom dashboards, and reporting systems that surface the metrics that matter. No more export-to-spreadsheet workflows.",
    features: ["Custom dashboards", "ETL pipelines", "PostgreSQL, BigQuery", "Real-time analytics", "Business intelligence integrations"],
    idealFor: ["Operations-heavy businesses drowning in spreadsheets", "Series A+ companies building internal analytics", "Teams making decisions on stale or incomplete data"],
  },
  {
    icon: TbShieldCheck,
    title: "Security & QA",
    tagline: "Ship with confidence",
    priceFrom: "Add-on from ₹1.6L",
    desc: "Bugs in production are expensive. Our QA process — automated testing, code reviews, and security audits — catches issues before they reach your users.",
    features: ["Automated test suites", "End-to-end testing", "Security audits", "Performance profiling", "Accessibility reviews"],
    idealFor: ["Companies preparing for enterprise or government sales", "Regulated industries (BFSI, healthtech, edtech)", "Products going live after a major rebuild"],
  },
];

const techStack = [
  "React", "Next.js", "TypeScript", "Node.js", "PostgreSQL",
  "React Native", "AWS", "Vercel", "Docker", "Figma",
  "GraphQL", "Tailwind CSS",
];

export default function Services() {
  return (
    <div className="min-h-screen bg-background">
      <Seo
        title="Services"
        description="Web development, mobile apps, UI/UX design, cloud infrastructure, data analytics, and security QA. Fixed-fee engagements with a senior team — no outsourcing, no juniors."
        path="/services"
        jsonLd={[
          makeBreadcrumb([{ name: "Services", href: "/services" }]),
          makeServiceSchema(services.map((s) => ({ name: s.title, description: s.desc }))),
        ]}
      />

      {/* Hero */}
      <section className="pt-32 pb-20 bg-secondary/30 relative overflow-hidden">
        <div className="absolute inset-0 -z-10">
          <div className="absolute top-0 right-0 w-96 h-96 rounded-full bg-primary/5 blur-3xl" />
        </div>
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <motion.div
            initial="hidden"
            animate="visible"
            variants={stagger}
            className="max-w-3xl"
          >
            <motion.span variants={fadeUp} className="inline-block text-xs font-semibold uppercase tracking-widest text-primary mb-4">
              Our Services
            </motion.span>
            <motion.h1 variants={fadeUp} className="font-serif text-5xl md:text-6xl font-bold leading-tight mb-6">
              Everything you need to{" "}
              <span className="text-transparent bg-clip-text bg-gradient-to-r from-foreground to-muted-foreground">
                ship great software
              </span>
            </motion.h1>
            <motion.p variants={fadeUp} className="text-lg text-muted-foreground leading-relaxed max-w-2xl mb-6">
              We offer end-to-end digital product services — from the first whiteboard sketch to a production system handling millions of users.
            </motion.p>
            <motion.div variants={fadeUp}>
              <VisitorCounter base={11} message="people are browsing our services" variant="pill" />
            </motion.div>
          </motion.div>
        </div>
      </section>

      {/* Services List */}
      <section className="py-24">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="space-y-8">
            {services.map((s, i) => (
              <motion.div
                key={s.title}
                initial="hidden"
                whileInView="visible"
                viewport={{ once: true, margin: "-80px" }}
                variants={fadeUp}
                className="group p-8 rounded-2xl bg-card border border-border hover:border-primary/30 hover:shadow-xl transition-all duration-300"
                data-testid={`card-service-${i}`}
              >
                <div className="flex flex-col md:flex-row gap-8">
                  <div className="md:w-1/2">
                    <motion.div
                      whileHover={{ scale: 1.15, rotate: 6 }}
                      whileTap={{ scale: 0.9 }}
                      className="w-12 h-12 rounded-xl bg-secondary flex items-center justify-center mb-5 text-muted-foreground hover:bg-foreground hover:text-background transition-all duration-200 cursor-pointer"
                    >
                      <s.icon size={24} />
                    </motion.div>
                    <p className="text-xs font-semibold uppercase tracking-widest mb-2 text-muted-foreground">{s.tagline}</p>
                    <h2 className="font-serif text-2xl font-bold mb-4">{s.title}</h2>
                    <p className="text-muted-foreground leading-relaxed mb-5">{s.desc}</p>
                    <div className="flex items-center gap-3 flex-wrap">
                      <span className="px-3 py-1 rounded-lg bg-secondary border border-border text-xs font-semibold text-muted-foreground">
                        {s.priceFrom}
                      </span>
                      <Link href="/pricing">
                        <span className="text-xs font-semibold text-primary hover:underline cursor-pointer flex items-center gap-1">
                          See full pricing <ArrowRight size={11} />
                        </span>
                      </Link>
                    </div>
                  </div>
                  <div className="md:w-1/2 space-y-6">
                    <div>
                      <h4 className="text-sm font-semibold text-muted-foreground uppercase tracking-wider mb-4">What's included</h4>
                      <ul className="space-y-3">
                        {s.features.map((f) => (
                          <li key={f} className="flex items-center gap-3 text-sm">
                            <TbCircleCheck size={16} className="text-foreground" />
                            <span>{f}</span>
                          </li>
                        ))}
                      </ul>
                    </div>
                    <div className="pt-4 border-t border-border">
                      <h4 className="text-sm font-semibold text-muted-foreground uppercase tracking-wider mb-3">Ideal for</h4>
                      <ul className="space-y-2">
                        {s.idealFor.map((f) => (
                          <li key={f} className="flex items-start gap-2.5 text-sm text-muted-foreground">
                            <span className="mt-1.5 w-1 h-1 rounded-full bg-muted-foreground/50 shrink-0" />
                            {f}
                          </li>
                        ))}
                      </ul>
                    </div>
                  </div>
                </div>
              </motion.div>
            ))}
          </div>
        </div>
      </section>

      {/* Tech Stack */}
      <section className="py-20 bg-secondary/30">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 text-center">
          <motion.div
            initial="hidden"
            whileInView="visible"
            viewport={{ once: true }}
            variants={stagger}
          >
            <motion.span variants={fadeUp} className="inline-block text-xs font-semibold uppercase tracking-widest text-primary mb-4">
              Technology
            </motion.span>
            <motion.h2 variants={fadeUp} className="font-serif text-3xl font-bold mb-10">
              Tools we trust
            </motion.h2>
            <motion.div variants={fadeUp} className="flex flex-wrap justify-center gap-3">
              {techStack.map((tech) => (
                <motion.span
                  key={tech}
                  whileHover={{ scale: 1.08, y: -2 }}
                  className="px-4 py-2 rounded-xl border border-border bg-card text-sm font-medium hover:border-primary/50 hover:text-primary transition-all cursor-default"
                  data-testid={`badge-tech-${tech.toLowerCase().replace(".", "")}`}
                >
                  {tech}
                </motion.span>
              ))}
            </motion.div>
          </motion.div>
        </div>
      </section>

      {/* CTA */}
      <section className="py-24">
        <div className="max-w-3xl mx-auto px-4 sm:px-6 lg:px-8 text-center">
          <motion.div initial="hidden" whileInView="visible" viewport={{ once: true }} variants={stagger}>
            <motion.h2 variants={fadeUp} className="font-serif text-4xl font-bold mb-6">
              Not sure where to start?
            </motion.h2>
            <motion.p variants={fadeUp} className="text-muted-foreground mb-8">
              Use our Project Estimator to get a rough scope and pricing, then book a free 30-minute discovery call.
            </motion.p>
            <motion.div variants={fadeUp} className="flex flex-col sm:flex-row gap-4 justify-center">
              <Link href="/contact">
                <motion.button
                  whileHover={{ scale: 1.03, y: -2 }}
                  whileTap={{ scale: 0.97 }}
                  className="flex items-center gap-2 px-6 py-3 rounded-xl bg-primary text-primary-foreground font-semibold"
                  data-testid="button-get-estimate"
                >
                  Get a Free Estimate
                  <ArrowRight size={16} />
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
