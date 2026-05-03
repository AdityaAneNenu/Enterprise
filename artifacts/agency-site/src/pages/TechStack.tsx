import { useState, type ReactNode } from "react";
import { motion, AnimatePresence } from "framer-motion";
import { Link } from "wouter";
import { ArrowRight, X, ExternalLink, Layers, Zap } from "lucide-react";
import Footer from "@/components/Footer";
import Seo from "@/components/Seo";
import { makeBreadcrumb } from "@/lib/seo-helpers";

const fadeUp = {
  hidden: { opacity: 0, y: 24 },
  visible: { opacity: 1, y: 0, transition: { duration: 0.45, ease: "easeOut" as const } },
};
const stagger = { hidden: {}, visible: { transition: { staggerChildren: 0.06 } } };

interface Tech {
  id: string;
  name: string;
  logo: ReactNode;
  color: string;
  bg: string;
  border: string;
  tagline: string;
  description: string;
  usedFor: string[];
  tier: "primary" | "secondary";
  url: string;
}

interface Layer {
  id: string;
  label: string;
  sublabel: string;
  color: string;
  accent: string;
  techs: Tech[];
}

function SI({ slug, hex }: { slug: string; hex: string }) {
  return (
    <img
      src={`https://cdn.simpleicons.org/${slug}/${hex}`}
      alt=""
      className="w-5 h-5 object-contain"
      loading="lazy"
      onError={(e) => { (e.target as HTMLImageElement).style.display = "none"; }}
    />
  );
}

function LM({ letter, bg, fg = "#fff" }: { letter: string; bg: string; fg?: string }) {
  return (
    <div className="w-5 h-5 rounded flex items-center justify-center text-[8px] font-black leading-none tracking-tight" style={{ background: bg, color: fg }}>
      {letter}
    </div>
  );
}

const layers: Layer[] = [
  {
    id: "frontend",
    label: "Frontend",
    sublabel: "What users see & interact with",
    color: "from-blue-600/20 to-blue-600/5",
    accent: "text-blue-400 bg-blue-500/10 border-blue-500/30",
    techs: [
      {
        id: "react",
        name: "React",
        logo: <SI slug="react" hex="61DAFB" />,
        color: "text-blue-400",
        bg: "bg-blue-500/10",
        border: "border-blue-500/30",
        tagline: "UI Component Library",
        description: "We build all web frontends with React. Its component model lets us build complex interfaces from small, reusable pieces — keeping code predictable and teams productive.",
        usedFor: ["Web application UIs", "Component libraries", "Server-rendered apps", "Single-page applications"],
        tier: "primary",
        url: "https://react.dev",
      },
      {
        id: "typescript",
        name: "TypeScript",
        logo: <SI slug="typescript" hex="3178C6" />,
        color: "text-blue-500",
        bg: "bg-blue-600/10",
        border: "border-blue-600/30",
        tagline: "Type-Safe JavaScript",
        description: "TypeScript catches entire classes of bugs before they reach production. On every project we ship, TypeScript is non-negotiable — it's the difference between a codebase that scales and one that collapses under its own weight.",
        usedFor: ["Every project we build", "API contracts", "Shared type definitions", "Refactoring safety net"],
        tier: "primary",
        url: "https://typescriptlang.org",
      },
      {
        id: "vite",
        name: "Vite",
        logo: <SI slug="vite" hex="646CFF" />,
        color: "text-purple-400",
        bg: "bg-purple-500/10",
        border: "border-purple-500/30",
        tagline: "Build Tool & Dev Server",
        description: "Vite gives us near-instant dev server startup and lightning-fast hot module replacement. It replaced Create React App across all our projects — the difference in developer experience is enormous.",
        usedFor: ["Development server", "Production bundling", "Code splitting", "Asset optimization"],
        tier: "primary",
        url: "https://vitejs.dev",
      },
      {
        id: "tailwind",
        name: "Tailwind CSS",
        logo: <SI slug="tailwindcss" hex="06B6D4" />,
        color: "text-cyan-400",
        bg: "bg-cyan-500/10",
        border: "border-cyan-500/30",
        tagline: "Utility-First CSS",
        description: "Tailwind lets us style components directly in JSX without context-switching to CSS files. With a design system built on Tailwind tokens, every project stays visually consistent from component to component.",
        usedFor: ["All styling", "Design token system", "Responsive layouts", "Dark/light mode"],
        tier: "primary",
        url: "https://tailwindcss.com",
      },
      {
        id: "framer",
        name: "Framer Motion",
        logo: <SI slug="framer" hex="ffffff" />,
        color: "text-pink-400",
        bg: "bg-pink-500/10",
        border: "border-pink-500/30",
        tagline: "Animation Library",
        description: "Framer Motion handles all our declarative UI animations — page transitions, list animations, gesture-driven interactions. It makes the difference between a UI that feels inert and one that feels alive.",
        usedFor: ["Page transitions", "Micro-interactions", "Gesture handling", "Layout animations"],
        tier: "primary",
        url: "https://framer.com/motion",
      },
      {
        id: "tanstack-query",
        name: "TanStack Query",
        logo: <SI slug="reactquery" hex="FF4154" />,
        color: "text-orange-400",
        bg: "bg-orange-500/10",
        border: "border-orange-500/30",
        tagline: "Server State Management",
        description: "TanStack Query manages everything related to server state: fetching, caching, refetching, and synchronization. It eliminates an entire class of data-fetching bugs and makes loading/error states first-class citizens.",
        usedFor: ["API data fetching", "Cache management", "Optimistic updates", "Background refetching"],
        tier: "primary",
        url: "https://tanstack.com/query",
      },
    ],
  },
  {
    id: "mobile",
    label: "Mobile",
    sublabel: "iOS & Android applications",
    color: "from-emerald-600/20 to-emerald-600/5",
    accent: "text-emerald-400 bg-emerald-500/10 border-emerald-500/30",
    techs: [
      {
        id: "react-native",
        name: "React Native",
        logo: <SI slug="react" hex="61DAFB" />,
        color: "text-emerald-400",
        bg: "bg-emerald-500/10",
        border: "border-emerald-500/30",
        tagline: "Cross-Platform Mobile",
        description: "React Native lets us ship to both iOS and Android from a single TypeScript codebase. Shared logic with our web apps means faster development, fewer bugs, and a team that can work across platforms.",
        usedFor: ["iOS apps", "Android apps", "Shared business logic", "Native module access"],
        tier: "primary",
        url: "https://reactnative.dev",
      },
      {
        id: "expo",
        name: "Expo",
        logo: <SI slug="expo" hex="ffffff" />,
        color: "text-teal-400",
        bg: "bg-teal-500/10",
        border: "border-teal-500/30",
        tagline: "Mobile Dev Platform",
        description: "Expo accelerates mobile development with OTA updates, a rich native API library, and a streamlined build pipeline. It lets us focus on product features rather than native toolchain configuration.",
        usedFor: ["OTA app updates", "Push notifications", "Camera & sensors", "App store builds"],
        tier: "primary",
        url: "https://expo.dev",
      },
    ],
  },
  {
    id: "backend",
    label: "Backend",
    sublabel: "APIs, business logic & server infrastructure",
    color: "from-violet-600/20 to-violet-600/5",
    accent: "text-violet-400 bg-violet-500/10 border-violet-500/30",
    techs: [
      {
        id: "nodejs",
        name: "Node.js",
        logo: <SI slug="nodedotjs" hex="5FA04E" />,
        color: "text-green-400",
        bg: "bg-green-500/10",
        border: "border-green-500/30",
        tagline: "JavaScript Runtime",
        description: "Node.js is our default backend runtime. Sharing TypeScript across frontend and backend means a single language, shared types, and engineers who can move fluidly between layers.",
        usedFor: ["REST APIs", "Real-time apps", "Background jobs", "WebSocket servers"],
        tier: "primary",
        url: "https://nodejs.org",
      },
      {
        id: "python",
        name: "Python",
        logo: <SI slug="python" hex="3776AB" />,
        color: "text-yellow-400",
        bg: "bg-yellow-500/10",
        border: "border-yellow-500/30",
        tagline: "Data & AI Backend",
        description: "For data pipelines, machine learning, and LLM-powered features, Python is the right tool. Its ecosystem for data science and AI is unmatched, and we use it alongside Node.js in projects that require both.",
        usedFor: ["ML & AI integration", "Data processing pipelines", "Analytics backends", "ETL workflows"],
        tier: "primary",
        url: "https://python.org",
      },
      {
        id: "express",
        name: "Express",
        logo: <SI slug="express" hex="ffffff" />,
        color: "text-gray-400",
        bg: "bg-gray-500/10",
        border: "border-gray-500/30",
        tagline: "Node.js Web Framework",
        description: "Express provides the routing, middleware, and HTTP handling layer for our Node.js APIs. It's minimal by design, giving us control over the architecture without framework opinions getting in the way.",
        usedFor: ["REST API routing", "Middleware composition", "Auth & session handling", "Request validation"],
        tier: "secondary",
        url: "https://expressjs.com",
      },
      {
        id: "graphql",
        name: "GraphQL",
        logo: <SI slug="graphql" hex="E10098" />,
        color: "text-pink-400",
        bg: "bg-pink-500/10",
        border: "border-pink-500/30",
        tagline: "Flexible API Query Layer",
        description: "When clients need to compose their own data requirements — especially across mobile and web — GraphQL eliminates over-fetching and lets the frontend drive what data it needs without new API endpoints.",
        usedFor: ["Complex data graphs", "Multi-client APIs", "Real-time subscriptions", "API composition"],
        tier: "secondary",
        url: "https://graphql.org",
      },
    ],
  },
  {
    id: "data",
    label: "Data",
    sublabel: "Storage, caching & search",
    color: "from-amber-600/20 to-amber-600/5",
    accent: "text-amber-400 bg-amber-500/10 border-amber-500/30",
    techs: [
      {
        id: "postgres",
        name: "PostgreSQL",
        logo: <SI slug="postgresql" hex="4169E1" />,
        color: "text-blue-400",
        bg: "bg-blue-500/10",
        border: "border-blue-500/30",
        tagline: "Primary Relational Database",
        description: "PostgreSQL is our default database for every project that has structured data. It's battle-tested, extremely capable, and ACID-compliant. We've never outgrown it at any scale we've hit.",
        usedFor: ["Primary application data", "Complex queries", "JSON storage", "Full-text search"],
        tier: "primary",
        url: "https://postgresql.org",
      },
      {
        id: "redis",
        name: "Redis",
        logo: <SI slug="redis" hex="FF4438" />,
        color: "text-red-400",
        bg: "bg-red-500/10",
        border: "border-red-500/30",
        tagline: "Caching & Session Storage",
        description: "Redis sits in front of expensive operations — database queries, API calls, computed results. It also handles session storage and pub/sub messaging. If something needs to be fast and temporary, it's in Redis.",
        usedFor: ["Response caching", "Session management", "Real-time pub/sub", "Rate limiting"],
        tier: "primary",
        url: "https://redis.io",
      },
      {
        id: "drizzle",
        name: "Drizzle ORM",
        logo: <LM letter="DZ" bg="#C5F74F" fg="#000" />,
        color: "text-cyan-400",
        bg: "bg-cyan-500/10",
        border: "border-cyan-500/30",
        tagline: "TypeScript ORM",
        description: "Drizzle gives us type-safe database queries that map directly to SQL — no magic, no surprising performance characteristics. Our schema is defined in TypeScript and migrations are generated automatically.",
        usedFor: ["Type-safe DB queries", "Schema migrations", "Query building", "Multi-DB support"],
        tier: "primary",
        url: "https://orm.drizzle.team",
      },
      {
        id: "pinecone",
        name: "Pinecone",
        logo: <LM letter="PC" bg="#1B1F2E" fg="#7CF5C9" />,
        color: "text-green-400",
        bg: "bg-green-500/10",
        border: "border-green-500/30",
        tagline: "Vector Database",
        description: "For AI-powered search, recommendations, and RAG pipelines, Pinecone stores and retrieves high-dimensional vector embeddings at production scale. Used in any project with semantic search or LLM context retrieval.",
        usedFor: ["Semantic search", "RAG pipelines", "Recommendation engines", "Similarity matching"],
        tier: "secondary",
        url: "https://pinecone.io",
      },
    ],
  },
  {
    id: "ai",
    label: "AI & ML",
    sublabel: "Language models, embeddings & automation",
    color: "from-fuchsia-600/20 to-fuchsia-600/5",
    accent: "text-fuchsia-400 bg-fuchsia-500/10 border-fuchsia-500/30",
    techs: [
      {
        id: "openai",
        name: "OpenAI",
        logo: <LM letter="AI" bg="#10A37F" fg="#fff" />,
        color: "text-green-300",
        bg: "bg-green-500/10",
        border: "border-green-500/30",
        tagline: "GPT Models & Embeddings",
        description: "We use OpenAI's GPT-4o for text generation, analysis, and chat interfaces, and their embedding models for semantic search. Most production AI features we build start here.",
        usedFor: ["Chat & Q&A features", "Document summarization", "Code generation tools", "Text embeddings"],
        tier: "primary",
        url: "https://openai.com",
      },
      {
        id: "anthropic",
        name: "Anthropic",
        logo: <SI slug="anthropic" hex="D4A27F" />,
        color: "text-orange-300",
        bg: "bg-orange-500/10",
        border: "border-orange-500/30",
        tagline: "Claude Models",
        description: "Claude excels at long-context document analysis, nuanced reasoning tasks, and applications where safety and reliability are critical. We use it when the task demands careful, extended reasoning.",
        usedFor: ["Long-document analysis", "Complex reasoning", "Code review automation", "Safety-critical AI"],
        tier: "primary",
        url: "https://anthropic.com",
      },
      {
        id: "langchain",
        name: "LangChain",
        logo: <LM letter="LC" bg="#1C3C3C" fg="#6FCF97" />,
        color: "text-yellow-400",
        bg: "bg-yellow-500/10",
        border: "border-yellow-500/30",
        tagline: "LLM Orchestration",
        description: "LangChain provides the primitives for building multi-step AI workflows — chains, agents, memory, and tool use. It's the scaffolding that connects LLMs to real data and real actions.",
        usedFor: ["AI agent workflows", "RAG pipelines", "LLM chaining", "Tool-augmented AI"],
        tier: "secondary",
        url: "https://langchain.com",
      },
    ],
  },
  {
    id: "infra",
    label: "Infrastructure",
    sublabel: "Cloud, CI/CD & deployment",
    color: "from-slate-600/20 to-slate-600/5",
    accent: "text-slate-400 bg-slate-500/10 border-slate-500/30",
    techs: [
      {
        id: "aws",
        name: "AWS",
        logo: <LM letter="AWS" bg="#232F3E" fg="#FF9900" />,
        color: "text-orange-400",
        bg: "bg-orange-500/10",
        border: "border-orange-500/30",
        tagline: "Primary Cloud Platform",
        description: "AWS is our default cloud platform for backend-heavy applications. EC2, RDS, S3, Lambda, ECS — we use the right services for the job and set up infrastructure-as-code so it's reproducible and auditable.",
        usedFor: ["Server hosting", "Managed databases", "File & media storage", "Serverless functions"],
        tier: "primary",
        url: "https://aws.amazon.com",
      },
      {
        id: "vercel",
        name: "Vercel",
        logo: <SI slug="vercel" hex="ffffff" />,
        color: "text-white",
        bg: "bg-white/10",
        border: "border-white/20",
        tagline: "Frontend Deployment",
        description: "Vercel handles our frontend deployments with zero-config builds, automatic preview deployments on every pull request, and global edge caching. It removes the entire problem of frontend ops.",
        usedFor: ["React app hosting", "Preview environments", "Edge functions", "CDN distribution"],
        tier: "primary",
        url: "https://vercel.com",
      },
      {
        id: "docker",
        name: "Docker",
        logo: <SI slug="docker" hex="2496ED" />,
        color: "text-blue-400",
        bg: "bg-blue-500/10",
        border: "border-blue-500/30",
        tagline: "Containerization",
        description: "Docker ensures that what runs on a developer's machine is identical to what runs in production. Every service we deploy is containerized, making deployments predictable and environment parity a non-issue.",
        usedFor: ["Local dev environments", "Production containers", "Service isolation", "Environment parity"],
        tier: "primary",
        url: "https://docker.com",
      },
      {
        id: "github-actions",
        name: "GitHub Actions",
        logo: <SI slug="githubactions" hex="2088FF" />,
        color: "text-gray-300",
        bg: "bg-gray-500/10",
        border: "border-gray-500/30",
        tagline: "CI/CD Pipeline",
        description: "GitHub Actions runs our test suite, linting, type checks, and deployment pipeline on every push. Nothing gets to production without passing the full pipeline — automated quality gates that never forget.",
        usedFor: ["Automated testing", "Type checking", "Deployment automation", "Security scanning"],
        tier: "primary",
        url: "https://github.com/features/actions",
      },
      {
        id: "terraform",
        name: "Terraform",
        logo: <SI slug="terraform" hex="7B42BC" />,
        color: "text-violet-400",
        bg: "bg-violet-500/10",
        border: "border-violet-500/30",
        tagline: "Infrastructure as Code",
        description: "Infrastructure defined in Terraform can be version-controlled, reviewed, and reproduced exactly. Spinning up a new environment — staging, QA, a client's own AWS account — is a matter of running one command.",
        usedFor: ["Cloud resource provisioning", "Multi-environment setup", "Infrastructure versioning", "Disaster recovery"],
        tier: "secondary",
        url: "https://terraform.io",
      },
    ],
  },
];

function TechCard({ tech, isActive, onClick }: { tech: Tech; isActive: boolean; onClick: () => void }) {
  return (
    <motion.button
      onClick={onClick}
      whileHover={{ scale: 1.06, y: -3 }}
      whileTap={{ scale: 0.97 }}
      className={`relative flex flex-col items-center gap-2 px-4 py-4 rounded-2xl border-2 transition-all cursor-pointer text-center min-w-[90px] ${
        isActive
          ? `${tech.border} ${tech.bg} shadow-lg`
          : "border-border bg-card hover:border-border/80"
      }`}
      data-testid={`tech-${tech.id}`}
      aria-pressed={isActive}
    >
      {/* Active glow */}
      {isActive && (
        <motion.div
          layoutId="tech-glow"
          className={`absolute inset-0 rounded-2xl ${tech.bg} blur-md -z-10`}
          transition={{ type: "spring", stiffness: 300, damping: 30 }}
        />
      )}
      <div className="w-6 h-6 flex items-center justify-center" role="img" aria-label={tech.name}>
        {tech.logo}
      </div>
      <span className={`text-xs font-semibold leading-tight ${isActive ? tech.color : "text-muted-foreground"}`}>
        {tech.name}
      </span>
      {tech.tier === "primary" && (
        <span className={`absolute -top-1.5 -right-1.5 w-3 h-3 rounded-full border-2 border-background ${isActive ? "bg-primary" : "bg-muted-foreground/40"}`} />
      )}
    </motion.button>
  );
}

function DetailPanel({ tech, onClose }: { tech: Tech; onClose: () => void }) {
  return (
    <motion.div
      initial={{ opacity: 0, x: 20, scale: 0.97 }}
      animate={{ opacity: 1, x: 0, scale: 1 }}
      exit={{ opacity: 0, x: 20, scale: 0.97 }}
      transition={{ duration: 0.25, ease: "easeOut" as const }}
      className="sticky top-[112px] p-6 rounded-2xl bg-card border border-border shadow-xl overflow-hidden"
      data-testid="tech-detail-panel"
    >
      {/* Accent strip */}
      <div className={`absolute top-0 left-0 right-0 h-0.5 ${tech.bg.replace("/10", "/60")}`} />

      {/* Header */}
      <div className="flex items-start justify-between gap-3 mb-4">
        <div className="flex items-center gap-3">
          <div className={`w-11 h-11 rounded-xl ${tech.bg} border ${tech.border} flex items-center justify-center`}>
            <div className="w-6 h-6 flex items-center justify-center">{tech.logo}</div>
          </div>
          <div>
            <h3 className={`font-serif font-bold text-lg leading-tight ${tech.color}`}>{tech.name}</h3>
            <p className="text-xs text-muted-foreground">{tech.tagline}</p>
          </div>
        </div>
        <button
          onClick={onClose}
          className="w-7 h-7 rounded-lg bg-secondary flex items-center justify-center text-muted-foreground hover:text-foreground transition-colors flex-shrink-0 mt-0.5"
          data-testid="detail-close"
        >
          <X size={14} />
        </button>
      </div>

      {/* Description */}
      <p className="text-sm text-muted-foreground leading-relaxed mb-5">{tech.description}</p>

      {/* Use cases */}
      <div className="mb-5">
        <p className="text-xs font-bold uppercase tracking-widest text-muted-foreground mb-2.5">
          <Zap size={11} className="inline mr-1 text-primary" />
          We use it for
        </p>
        <div className="space-y-1.5">
          {tech.usedFor.map((u) => (
            <div key={u} className="flex items-center gap-2 text-sm">
              <span className={`w-1.5 h-1.5 rounded-full ${tech.bg.replace("bg-", "bg-").replace("/10", "")} flex-shrink-0`} style={{ background: "currentColor" }} />
              <span className="text-foreground">{u}</span>
            </div>
          ))}
        </div>
      </div>

      {/* Primary badge */}
      <div className="flex items-center justify-between">
        <span className={`px-2.5 py-1 rounded-full text-xs font-semibold border ${tech.tier === "primary" ? `${tech.color} ${tech.bg} ${tech.border}` : "text-muted-foreground bg-secondary border-border"}`}>
          {tech.tier === "primary" ? "Core stack" : "Situational"}
        </span>
        <a
          href={tech.url}
          target="_blank"
          rel="noopener noreferrer"
          className="flex items-center gap-1 text-xs text-muted-foreground hover:text-primary transition-colors"
          data-testid="tech-external-link"
        >
          Visit site <ExternalLink size={11} />
        </a>
      </div>
    </motion.div>
  );
}

export default function TechStack() {
  const [activeTech, setActiveTech] = useState<Tech | null>(null);

  const toggle = (tech: Tech) => {
    setActiveTech((prev) => (prev?.id === tech.id ? null : tech));
  };

  const allTechs = layers.flatMap((l) => l.techs);
  const primaryCount = allTechs.filter((t) => t.tier === "primary").length;

  return (
    <div className="min-h-screen bg-background">
      <Seo
        title="Our Tech Stack"
        description="Explore the technologies Forge Studio uses to build modern web apps, mobile products, and cloud infrastructure — React, TypeScript, Node.js, AWS, and more."
        path="/tech-stack"
        jsonLd={makeBreadcrumb([{ name: "Tech Stack", href: "/tech-stack" }])}
      />

      {/* Hero */}
      <section className="pt-32 pb-16 bg-secondary/30 relative overflow-hidden">
        <div className="absolute inset-0 -z-10">
          <div className="absolute top-0 right-1/3 w-96 h-96 rounded-full bg-primary/5 blur-3xl" />
          <div className="absolute bottom-0 left-1/4 w-64 h-64 rounded-full bg-blue-500/5 blur-3xl" />
        </div>
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <motion.div initial="hidden" animate="visible" variants={stagger} className="max-w-3xl">
            <motion.span variants={fadeUp} className="inline-block text-xs font-semibold uppercase tracking-widest text-primary mb-4">
              Tech Stack
            </motion.span>
            <motion.h1 variants={fadeUp} className="font-serif text-5xl md:text-6xl font-bold leading-tight mb-6">
              The tools we{" "}
              <span className="text-transparent bg-clip-text bg-gradient-to-r from-primary to-amber-300">
                actually use
              </span>
            </motion.h1>
            <motion.p variants={fadeUp} className="text-lg text-muted-foreground leading-relaxed max-w-2xl mb-8">
              Every technology here has earned its place through shipping real production products. Click any tool to learn exactly what role it plays.
            </motion.p>

            {/* Quick stats */}
            <motion.div variants={fadeUp} className="flex flex-wrap gap-4">
              {[
                { label: "Technologies", value: allTechs.length },
                { label: "Core stack", value: primaryCount },
                { label: "Layers", value: layers.length },
              ].map((s) => (
                <div key={s.label} className="flex items-center gap-2.5 px-4 py-2 rounded-xl bg-card border border-border">
                  <span className="font-serif font-bold text-xl text-primary">{s.value}</span>
                  <span className="text-sm text-muted-foreground">{s.label}</span>
                </div>
              ))}
              <div className="flex items-center gap-2 px-4 py-2 rounded-xl bg-card border border-border text-xs text-muted-foreground">
                <span className="w-2.5 h-2.5 rounded-full bg-primary" />
                Core stack
                <span className="w-2.5 h-2.5 rounded-full bg-muted-foreground/40 ml-2" />
                Situational
              </div>
            </motion.div>
          </motion.div>
        </div>
      </section>

      {/* Diagram */}
      <section className="py-16">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="grid grid-cols-1 xl:grid-cols-[1fr_300px] gap-10 items-start">

            {/* Stack layers */}
            <motion.div initial="hidden" animate="visible" variants={stagger} className="space-y-4">
              {layers.map((layer) => (
                <motion.div
                  key={layer.id}
                  variants={fadeUp}
                  className={`relative rounded-2xl bg-gradient-to-r ${layer.color} border border-border overflow-hidden`}
                  data-testid={`layer-${layer.id}`}
                >
                  {/* Left label stripe */}
                  <div className="flex flex-col sm:flex-row items-start sm:items-center gap-4 sm:gap-6 p-5">
                    {/* Layer label */}
                    <div className="flex-shrink-0 w-full sm:w-36">
                      <div className={`inline-flex items-center gap-1.5 px-2.5 py-1 rounded-lg text-xs font-bold border ${layer.accent} mb-1`}>
                        <Layers size={11} />
                        {layer.label}
                      </div>
                      <p className="text-[11px] text-muted-foreground leading-tight hidden sm:block">{layer.sublabel}</p>
                    </div>

                    {/* Divider */}
                    <div className="hidden sm:block w-px self-stretch bg-border/60 flex-shrink-0" />

                    {/* Tech cards */}
                    <div className="flex flex-wrap gap-2.5">
                      {layer.techs.map((tech) => (
                        <TechCard
                          key={tech.id}
                          tech={tech}
                          isActive={activeTech?.id === tech.id}
                          onClick={() => toggle(tech)}
                        />
                      ))}
                    </div>
                  </div>
                </motion.div>
              ))}
            </motion.div>

            {/* Detail panel */}
            <div className="xl:sticky xl:top-[112px]">
              <AnimatePresence mode="wait">
                {activeTech ? (
                  <DetailPanel
                    key={activeTech.id}
                    tech={activeTech}
                    onClose={() => setActiveTech(null)}
                  />
                ) : (
                  <motion.div
                    key="empty"
                    initial={{ opacity: 0 }}
                    animate={{ opacity: 1 }}
                    exit={{ opacity: 0 }}
                    className="p-8 rounded-2xl border border-dashed border-border text-center"
                    data-testid="tech-detail-empty"
                  >
                    <div className="w-12 h-12 rounded-xl bg-secondary flex items-center justify-center mx-auto mb-4">
                      <Layers size={20} className="text-muted-foreground" />
                    </div>
                    <p className="text-sm font-medium mb-1">Select a technology</p>
                    <p className="text-xs text-muted-foreground leading-relaxed">
                      Click any tool in the diagram to see exactly what it does and why we use it.
                    </p>
                  </motion.div>
                )}
              </AnimatePresence>

              {/* All techs quick-jump (desktop) */}
              {!activeTech && (
                <motion.div
                  initial={{ opacity: 0, y: 12 }}
                  animate={{ opacity: 1, y: 0 }}
                  transition={{ delay: 0.3 }}
                  className="mt-4 p-5 rounded-2xl bg-card border border-border"
                >
                  <p className="text-xs font-bold uppercase tracking-widest text-muted-foreground mb-3">All technologies</p>
                  <div className="flex flex-wrap gap-1.5">
                    {allTechs.map((tech) => (
                      <button
                        key={tech.id}
                        onClick={() => toggle(tech)}
                        className="px-2.5 py-1 rounded-lg bg-secondary border border-border text-xs text-muted-foreground hover:text-foreground hover:border-primary/40 transition-all"
                      >
                        <span className="inline-flex items-center gap-1.5"><span className="w-3 h-3 inline-flex items-center justify-center flex-shrink-0">{tech.logo}</span>{tech.name}</span>
                      </button>
                    ))}
                  </div>
                </motion.div>
              )}
            </div>
          </div>
        </div>
      </section>

      {/* "Why these tools" philosophy section */}
      <section className="py-20 bg-secondary/30">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <motion.div
            initial="hidden"
            whileInView="visible"
            viewport={{ once: true }}
            variants={stagger}
          >
            <motion.div variants={fadeUp} className="text-center mb-12">
              <span className="inline-block text-xs font-semibold uppercase tracking-widest text-primary mb-3">Our Philosophy</span>
              <h2 className="font-serif text-3xl md:text-4xl font-bold mb-4">Why these tools, not others</h2>
              <p className="text-muted-foreground max-w-xl mx-auto text-sm leading-relaxed">
                We're not wedded to any stack. These are the tools that have earned their place through production results across 150+ projects.
              </p>
            </motion.div>

            <div className="grid grid-cols-1 md:grid-cols-3 gap-6">
              {[
                {
                  title: "Boring is good",
                  desc: "We deliberately avoid bleeding-edge technology in production. The tools we use have large communities, predictable behavior, and engineers who already know them. New technology has its place — production software for clients isn't usually that place.",
                  icon: "🏛️",
                },
                {
                  title: "TypeScript everywhere",
                  desc: "A shared language across frontend, backend, and mobile means smaller context switches, shared type definitions, and engineers who can move between layers without re-learning a mental model. The strictness pays for itself within the first sprint.",
                  icon: "🔷",
                },
                {
                  title: "Your team can maintain it",
                  desc: "We choose tools that are widely adopted, well-documented, and have a deep talent pool. The code we deliver should be maintainable by any competent engineer — not just ours. Exotic choices create single points of failure.",
                  icon: "🤝",
                },
              ].map((item) => (
                <motion.div
                  key={item.title}
                  variants={fadeUp}
                  whileHover={{ y: -4 }}
                  className="p-6 rounded-2xl bg-card border border-border"
                >
                  <div className="text-3xl mb-4">{item.icon}</div>
                  <h3 className="font-serif font-bold text-lg mb-2">{item.title}</h3>
                  <p className="text-sm text-muted-foreground leading-relaxed">{item.desc}</p>
                </motion.div>
              ))}
            </div>
          </motion.div>
        </div>
      </section>

      {/* CTA */}
      <section className="py-20">
        <div className="max-w-3xl mx-auto px-4 sm:px-6 lg:px-8 text-center">
          <motion.div
            initial="hidden"
            whileInView="visible"
            viewport={{ once: true }}
            variants={stagger}
          >
            <motion.h2 variants={fadeUp} className="font-serif text-3xl md:text-4xl font-bold mb-4">
              Have a specific stack requirement?
            </motion.h2>
            <motion.p variants={fadeUp} className="text-muted-foreground mb-8 leading-relaxed">
              We can work within an existing codebase or adopt your preferred tools. Tell us about your constraints and we'll be honest about fit.
            </motion.p>
            <motion.div variants={fadeUp} className="flex flex-col sm:flex-row gap-4 justify-center">
              <Link href="/contact">
                <motion.button
                  whileHover={{ scale: 1.03, y: -2 }}
                  whileTap={{ scale: 0.97 }}
                  className="flex items-center gap-2 px-8 py-3 rounded-xl bg-primary text-primary-foreground font-semibold shadow-lg hover:shadow-primary/30 transition-all"
                  data-testid="cta-contact"
                >
                  Discuss your project
                  <ArrowRight size={16} />
                </motion.button>
              </Link>
              <Link href="/faq">
                <motion.button
                  whileHover={{ scale: 1.03 }}
                  whileTap={{ scale: 0.97 }}
                  className="flex items-center gap-2 px-8 py-3 rounded-xl border border-border font-semibold hover:bg-secondary transition-all"
                  data-testid="cta-faq"
                >
                  Browse the FAQ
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
