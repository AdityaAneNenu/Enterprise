export interface Author {
  name: string;
  role: string;
  initials: string;
  color: string;
  bio: string;
  twitter?: string;
  linkedin?: string;
}

export interface Article {
  slug: string;
  title: string;
  excerpt: string;
  category: string;
  tags: string[];
  publishedAt: string;
  author: Author;
  coverGradient: string;
  content: string;
}

export const authors: Record<string, Author> = {
  sunayana: {
    name: "Sunayana Yakkala",
    role: "Co-founder & CEO",
    initials: "SY",
    color: "bg-purple-500",
    bio: "Sunayana leads Forge Studio's strategy and client partnerships. She's spent over a decade helping companies translate complex ideas into software that scales. She writes about product thinking, agency operations, and building client relationships that last.",
    twitter: "https://twitter.com",
    linkedin: "https://linkedin.com",
  },
  duggi: {
    name: "Duggi Venkata Siva Lalitaaditya",
    role: "Co-founder & CTO",
    initials: "DL",
    color: "bg-blue-500",
    bio: "Duggi architects the technical backbone of every product Forge Studio ships. With deep expertise in distributed systems and cloud platforms, he writes about engineering culture, system design, and the tradeoffs that define great software.",
    twitter: "https://twitter.com",
    linkedin: "https://linkedin.com",
  },
  rohiith: {
    name: "Rohiith Krishnan R",
    role: "Co-founder & Head of Engineering",
    initials: "RK",
    color: "bg-amber-500",
    bio: "Rohiith leads the engineering team and obsesses over code quality, delivery speed, and developer experience. He writes about software craftsmanship, team building, and the practical realities of shipping production-grade software.",
    twitter: "https://twitter.com",
    linkedin: "https://linkedin.com",
  },
  ganesh: {
    name: "Ganesh Siddhartha Duppala",
    role: "Co-founder & Head of Design",
    initials: "GD",
    color: "bg-emerald-500",
    bio: "Ganesh drives the design direction at Forge Studio, creating interfaces grounded in user research and systems thinking. He writes about design systems, accessibility, and the craft of making complex software feel simple.",
    twitter: "https://twitter.com",
    linkedin: "https://linkedin.com",
  },
};

export const articles: Article[] = [
  {
    slug: "custom-software-vs-saas",
    title: "Custom Software vs. SaaS: How to Know Which One Your Business Actually Needs",
    excerpt: "Most businesses default to SaaS because it's familiar. But that familiarity often hides a slow, expensive mismatch between the tool and the work. Here's a decision framework we use with every client.",
    category: "Strategy",
    tags: ["Product Strategy", "SaaS", "Custom Software"],
    publishedAt: "April 28, 2026",
    author: authors.sunayana,
    coverGradient: "from-purple-700 via-indigo-700 to-blue-800",
    content: `
## The default trap

When companies need a new tool, the first instinct is almost always to find a SaaS product that does something close enough. It's understandable — off-the-shelf software is immediate, familiar, and carries a predictable monthly cost.

But "close enough" has a compounding price. Every workaround you build around a tool's limitations, every manual step that fills the gap between two platforms, every report you can't quite get the way you need it — these costs are real, they're recurring, and they're invisible on your P&L.

## When SaaS is the right call

SaaS wins when your problem is **well-defined and common**. If thousands of other businesses have the same problem, someone has probably solved it well. CRM, email marketing, HR platforms, accounting software — these categories are mature, competitive, and constantly improving.

Use SaaS when:
- Your workflow matches the tool's assumptions closely
- The problem domain is not your competitive edge
- You need to move fast and the limitations are acceptable short-term
- Your team is small and configuration beats customization

## When custom software is worth it

Custom software earns its cost when the process it automates or enables **is central to how you compete**. If your business logic is genuinely different — if how you manage orders, serve clients, or process data is part of your value proposition — then fitting that into a generic tool will always be a compromise.

Custom makes sense when:
- You're stitching together 3+ SaaS tools with manual steps in between
- Your team has built workarounds that take 10+ hours a week
- A competitor's speed or quality advantage traces back to their internal tooling
- You have data that needs to flow between systems and it doesn't

## The hybrid case

Most mature companies end up with both. They use Salesforce for CRM (solved problem, huge ecosystem) and a custom-built operations dashboard (unique logic, real competitive value). The skill is knowing which category each problem falls into.

A useful test: **Would a competitor using the same SaaS tool have the same capability?** If yes, the SaaS is table stakes. If no, you might be looking at a moat worth building.

## A framework for the decision

Before you choose, answer these:

1. **How many manual hours does this problem cost per week?** If it's more than 15 hours across the team, the math usually favors custom.
2. **How often does your process change?** Configuring SaaS around a changing process is a hamster wheel. Custom software can evolve with you.
3. **Is your data in one place?** If you're exporting CSVs between tools, that's a sign.
4. **What does this workflow cost you in errors or missed opportunities?** The hidden cost of imprecision is often larger than the visible cost of the tool.

There's no universal answer. But teams that ask the question carefully — rather than defaulting to whichever solution is most familiar — almost always end up with a better outcome.
    `.trim(),
  },
  {
    slug: "react-performance-patterns",
    title: "The 5 React Performance Patterns We Use on Every Production App",
    excerpt: "Most React performance problems aren't about the framework — they're about how you structure state, components, and data fetching. Here are the patterns we've shipped across 100+ apps.",
    category: "Engineering",
    tags: ["React", "Performance", "Frontend"],
    publishedAt: "April 14, 2026",
    author: authors.rohiith,
    coverGradient: "from-blue-700 via-cyan-700 to-teal-800",
    content: `
## Why most React performance advice misses the point

You'll find plenty of articles about \`useMemo\`, \`React.memo\`, and \`useCallback\`. Most of them focus on micro-optimizations that move performance metrics by fractions of a millisecond. The real wins — the ones that make an app feel fast — come from structural decisions made early in the design phase.

Here are the five patterns we apply to every production app we ship.

## 1. Collocate state with the component that owns it

The most common performance problem in React apps isn't slow renders — it's unnecessary renders caused by state that lives too high in the tree. When state changes at the top level, every component below it re-renders unless you've added explicit memoization.

The fix is simple: state should live as close to its consumer as possible. If only one component needs a piece of state, it shouldn't be in a shared context or a global store.

## 2. Virtualize long lists — always

Rendering 500 rows to the DOM is expensive regardless of how lean your row component is. We use \`@tanstack/react-virtual\` on any list that might exceed 50–100 items. The setup takes 30 minutes and the performance difference is dramatic.

This is one of those patterns where most teams know they should do it but skip it because "the list probably won't get that long." It always gets that long.

## 3. Separate data-fetching from rendering

Components that both fetch and render are fragile and slow. The fetching logic causes cascading waterfalls (each child waits for its parent to fetch before rendering), and the rendering logic can't be optimized independently.

We use React Query for all server state. Data is prefetched at the route level, cached aggressively, and shared across the component tree without prop drilling or context re-renders.

## 4. Lazy-load routes, not just components

Code splitting at the component level is common. Code splitting at the route level is essential. Most users will never visit most routes — there's no reason to ship the JavaScript for those routes on first load.

Every route in our apps is wrapped with \`React.lazy\` and \`Suspense\`. Combined with route-level prefetching (fetch data before the component loads), this gives you a first meaningful paint that feels immediate.

## 5. Measure before you optimize

This one isn't a pattern — it's a prerequisite. We profile every app with React DevTools Profiler before shipping. Not because we expect problems, but because our assumptions about what's slow are almost always wrong.

The profiler shows you exactly which components render, how often, and why. In two hours of profiling, you'll find the three things that account for 80% of your performance budget. Fix those and stop there.

## The real lesson

Performance optimization is a product decision. A fast app feels more trustworthy, more professional, and more worth paying for. The patterns above aren't tricks — they're expressions of a design philosophy that treats performance as a feature, not a polish step.
    `.trim(),
  },
  {
    slug: "design-system-from-scratch",
    title: "How We Build a Design System for a New Client in 2 Weeks",
    excerpt: "Every project we take on starts with a design system. Not a Figma component library — a real, token-based system that connects design decisions directly to shipped code. Here's the exact process.",
    category: "Design",
    tags: ["Design Systems", "Figma", "CSS", "Process"],
    publishedAt: "March 31, 2026",
    author: authors.ganesh,
    coverGradient: "from-emerald-700 via-teal-700 to-cyan-800",
    content: `
## Why we start with the system, not the screens

Most design processes start with wireframes. You sketch the key screens, get feedback, refine, and eventually produce a UI that gets handed to engineering. The problem: by the time you're in production, inconsistency has crept in everywhere. Buttons that look slightly different. Spacing that's off by 4px. Colors that are close but not the same.

We start with the design system because it forces every decision to be explicit and reusable. By the time we draw the first screen, we already know exactly which tokens, components, and patterns are available.

## Week 1: Foundations

The first week is entirely about decisions, not pixels.

**Day 1–2: Audit and intent.** We talk to the client about what the product should feel like — not what it should look like. Professional and clinical, or warm and approachable? Bold and direct, or subtle and refined? These aren't aesthetic preferences; they're brand communication decisions that drive every visual choice downstream.

**Day 3–4: Token architecture.** We define the primitive tokens first — the 6–8 colors in the palette, the type scale (usually 6 sizes), the spacing scale (multiples of 4), the border radii, and the shadow levels. These primitives then map to semantic tokens: \`color.text.primary\`, \`spacing.component.padding\`, \`radius.interactive\`. The semantic layer is what design and engineering both work against.

**Day 5: Typography system.** We choose two typefaces maximum: one for headings (usually something with character), one for body and UI (something neutral and readable at small sizes). We define line heights, letter spacing, and weight pairings for every scale step.

## Week 2: Components and documentation

With tokens locked, we move into components.

**Component hierarchy matters.** We start with atoms (Button, Input, Badge, Icon), then compose them into molecules (Form Field, Card, Modal), then organisms (Navigation, Data Table, Form). Every component is built in Figma first, then translated directly to code.

**The translation step is critical.** Figma components map 1:1 to React components. Variable names match. Variants match. This isn't accidental — it's enforced by the token architecture. When a designer changes \`color.primary\`, it changes everywhere: in Figma through variables, and in code through CSS custom properties.

**Documentation ships with the system.** Every component has a usage note: when to use it, when not to, and what to do instead. This prevents the most common design system failure mode — teams building around the system because they don't know how to use it.

## What this buys you

Two weeks sounds like a lot upfront. But the alternative is paying for inconsistency forever — in design revisions, engineering rework, and the quiet friction of a product that doesn't quite feel coherent.

The design system pays back that investment within the first sprint. After that, every new screen takes a fraction of the time because all the decisions are already made.
    `.trim(),
  },
  {
    slug: "api-design-principles",
    title: "API Design Principles We Enforce on Every Project",
    excerpt: "A bad API is a tax on every engineer who touches it forever. Here are the non-negotiable principles we apply when designing any API — internal, external, or third-party.",
    category: "Engineering",
    tags: ["API Design", "Backend", "Engineering"],
    publishedAt: "March 18, 2026",
    author: authors.duggi,
    coverGradient: "from-orange-700 via-red-700 to-rose-800",
    content: `
## APIs are interfaces, not implementations

The most important shift in thinking about API design is recognizing that an API is a contract, not code. The implementation can change completely — different database, different framework, different language — as long as the contract holds. This means API design decisions have a longer shelf life and a higher stakes profile than most architectural choices.

Get it wrong, and you'll pay for it in every integration, every client library, and every debugging session for years.

## Principle 1: Make the happy path obvious

The most common use case for your API should require the least amount of work. This sounds obvious, but it's violated constantly. If calling your most-used endpoint requires reading 6 pages of documentation and constructing a specific header combination, you've inverted the design.

Good API design means the simple case is simple, and the complex case is possible.

## Principle 2: Errors should be more informative than successes

A 200 response just means things worked. Error responses are where users spend most of their debugging time, which means error design has outsized leverage on developer experience.

Every error response in our APIs includes: a machine-readable error code, a human-readable message, and — for validation errors — a field-level breakdown of what failed and why. An error that says \`"invalid_input"\` on a 12-field form is useless. An error that says \`{"field": "email", "code": "invalid_format", "message": "Expected a valid email address"}\` saves 20 minutes.

## Principle 3: Version from day one

No API survives contact with users unchanged. Requirements evolve, mistakes get corrected, and better patterns emerge. The question isn't whether you'll need to make breaking changes — it's whether you planned for them.

We version all APIs from the first endpoint: \`/v1/...\`. When we need to break the contract, we add \`/v2/...\` and deprecate \`/v1\` on a published schedule. Clients never get broken without warning.

## Principle 4: Be consistent above all else

Inconsistency in an API is a cognitive tax on every engineer who uses it. If some endpoints use \`snake_case\` and some use \`camelCase\`, every developer has to remember the exception. If some paginated endpoints use \`page\`/\`per_page\` and some use \`offset\`/\`limit\`, developers have to re-learn pagination for each endpoint.

Pick a convention and apply it everywhere. The specific choice matters much less than consistency.

## Principle 5: Design for the consumer, not the data model

The worst APIs are direct exposures of the database schema. They force every consumer to understand your internal data model, perform multiple requests to assemble related data, and handle normalization themselves.

Good API design thinks about what consumers actually need: what data appears together in a UI, what operations happen together in a workflow, what information is optional vs required. The result often looks nothing like the database — and that's correct.

## The meta-principle

Every principle above is an expression of a single idea: an API is a product. It has users (developers), a user experience (developer experience), and a quality bar that should be as high as your end-user product. Teams that treat API design as an afterthought create systems that resist extension, frustrate integrators, and accumulate technical debt faster than almost any other architectural decision.
    `.trim(),
  },
  {
    slug: "client-communication-agency",
    title: "How We Communicate With Clients So Projects Don't Go Off the Rails",
    excerpt: "Most project failures aren't technical. They're communication failures. Here's the exact rhythm, rituals, and tools we use to keep clients informed, aligned, and confident — from kickoff to launch.",
    category: "Process",
    tags: ["Client Communication", "Project Management", "Process"],
    publishedAt: "March 5, 2026",
    author: authors.sunayana,
    coverGradient: "from-violet-700 via-purple-700 to-fuchsia-800",
    content: `
## The root cause of most project failures

We've worked on projects that failed, and we've studied why other agencies' projects fail. The pattern is almost never technical. It's almost always some version of: the client expected one thing, the team built another, and neither side realized it until far too late.

This failure mode has a name: the expectation gap. And the only reliable way to close it is structured, rhythmic communication that keeps both sides calibrated.

## The kickoff isn't a meeting — it's a document

Our kickoff process starts before the first meeting. Before anyone gets on a call, we send a kickoff brief that captures what we understand about the project: the goal, the users, the success metrics, the constraints, and the open questions.

The brief does two things: it surfaces misalignments before they become expensive, and it signals to the client that we're rigorous. Clients who see a detailed kickoff brief relax. They can see that we're thinking carefully, not winging it.

## Weekly demos, not status reports

Status reports are a relic. Nobody reads them. What people actually want is to see the work.

Every week, we run a 30-minute demo where we show exactly what was built since the last demo. No slides, no summaries — the actual product, running. Clients can click around, ask questions, and give feedback in real time.

This rhythm has three effects: it creates accountability (there's nowhere to hide if you haven't built anything), it surfaces scope issues early (clients often realize they want something different when they see it), and it builds confidence (steady progress is visible and tangible).

## The single source of truth

We use a shared project space — usually Notion or Linear — where the current sprint, backlog, decisions, and open questions all live. Clients have full access. Nothing is hidden.

The key discipline: every decision gets written down. Not just "we decided to use PostgreSQL" — but why, what alternatives we considered, and what constraints drove the choice. When a client asks "why did we do it this way?" six months later, the answer is findable in 30 seconds.

## Over-communicate bad news

This is the hardest one. When something is behind schedule, when a technical assumption turned out to be wrong, when a feature is going to take longer than estimated — the instinct is to wait until you have a solution before you say anything.

This instinct is wrong. Clients forgive delays. They don't forgive surprises. The moment you know there's a problem, you communicate it — with context, with impact, and with your plan to address it.

## The relationship is the product

Technical quality is table stakes. What separates agencies clients refer and return to is how it feels to work with them. The communication rhythm above isn't just project management — it's trust infrastructure. Every consistent demo, every prompt response, every candid update is a deposit in the relationship account.

Projects end. The relationship doesn't have to.
    `.trim(),
  },
];

export function getReadTime(content: string): number {
  const words = content.trim().split(/\s+/).length;
  return Math.max(1, Math.ceil(words / 200));
}

export function getRelatedArticles(current: Article, count = 3): Article[] {
  return articles
    .filter((a) => a.slug !== current.slug)
    .sort((a, b) => {
      const aShared = a.tags.filter((t) => current.tags.includes(t)).length;
      const bShared = b.tags.filter((t) => current.tags.includes(t)).length;
      return bShared - aShared;
    })
    .slice(0, count);
}
