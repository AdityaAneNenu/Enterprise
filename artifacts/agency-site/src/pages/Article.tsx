import { useEffect, useRef, useState, useMemo } from "react";
import { Link, useParams } from "wouter";
import { motion, useScroll, useSpring } from "framer-motion";
import {
  ArrowLeft, Clock, Calendar, Twitter, Linkedin,
  Link2, Check, ArrowRight, ChevronRight
} from "lucide-react";
import Footer from "@/components/Footer";
import { articles, getReadTime, getRelatedArticles } from "@/data/articles";
import Seo from "@/components/Seo";
import { makeBreadcrumb, makeBlogPosting } from "@/lib/seo-helpers";

const fadeUp = {
  hidden: { opacity: 0, y: 24 },
  visible: { opacity: 1, y: 0, transition: { duration: 0.5, ease: "easeOut" as const } },
};
const stagger = { hidden: {}, visible: { transition: { staggerChildren: 0.07 } } };

// ─── Markdown-like renderer ──────────────────────────────────────────────────

function renderContent(raw: string): { html: string; headings: { id: string; text: string; level: number }[] } {
  const headings: { id: string; text: string; level: number }[] = [];

  const lines = raw.split("\n");
  let inCode = false;
  let html = "";

  for (let i = 0; i < lines.length; i++) {
    const line = lines[i];

    // Code blocks
    if (line.startsWith("```")) {
      inCode = !inCode;
      if (inCode) html += `<pre class="bg-secondary rounded-xl px-5 py-4 overflow-x-auto my-5 text-sm font-mono"><code>`;
      else html += `</code></pre>`;
      continue;
    }
    if (inCode) { html += escapeHtml(line) + "\n"; continue; }

    // Headings
    const h2 = line.match(/^## (.+)/);
    const h3 = line.match(/^### (.+)/);
    if (h2) {
      const text = h2[1];
      const id = slugify(text);
      headings.push({ id, text, level: 2 });
      html += `<h2 id="${id}" class="font-serif text-2xl md:text-3xl font-bold mt-12 mb-5 scroll-mt-24">${text}</h2>`;
      continue;
    }
    if (h3) {
      const text = h3[1];
      const id = slugify(text);
      headings.push({ id, text, level: 3 });
      html += `<h3 id="${id}" class="font-serif text-xl font-bold mt-8 mb-3 scroll-mt-24">${text}</h3>`;
      continue;
    }

    // Horizontal rule
    if (line.trim() === "---") { html += `<hr class="my-8 border-border" />`; continue; }

    // Unordered list
    if (line.match(/^[-*] /)) {
      // Collect consecutive list items
      let listHtml = `<ul class="my-5 space-y-2">`;
      while (i < lines.length && lines[i].match(/^[-*] /)) {
        const item = inlineFormat(lines[i].replace(/^[-*] /, ""));
        listHtml += `<li class="flex items-start gap-2.5 text-muted-foreground leading-relaxed"><span class="w-1.5 h-1.5 rounded-full bg-primary mt-2.5 flex-shrink-0"></span><span>${item}</span></li>`;
        i++;
      }
      i--;
      listHtml += `</ul>`;
      html += listHtml;
      continue;
    }

    // Ordered list
    if (line.match(/^\d+\. /)) {
      let listHtml = `<ol class="my-5 space-y-2 list-none counter-reset-item">`;
      let num = 1;
      while (i < lines.length && lines[i].match(/^\d+\. /)) {
        const item = inlineFormat(lines[i].replace(/^\d+\. /, ""));
        listHtml += `<li class="flex items-start gap-3 text-muted-foreground leading-relaxed"><span class="w-5 h-5 rounded-full bg-primary/20 text-primary text-xs font-bold flex items-center justify-center flex-shrink-0 mt-0.5">${num}</span><span>${item}</span></li>`;
        i++;
        num++;
      }
      i--;
      listHtml += `</ol>`;
      html += listHtml;
      continue;
    }

    // Blockquote
    if (line.startsWith("> ")) {
      const text = inlineFormat(line.replace(/^> /, ""));
      html += `<blockquote class="border-l-4 border-primary pl-5 my-6 italic text-muted-foreground">${text}</blockquote>`;
      continue;
    }

    // Empty line
    if (line.trim() === "") { html += `<div class="my-2"></div>`; continue; }

    // Paragraph
    html += `<p class="text-muted-foreground leading-relaxed my-4">${inlineFormat(line)}</p>`;
  }

  return { html, headings };
}

function slugify(text: string): string {
  return text.toLowerCase().replace(/[^a-z0-9]+/g, "-").replace(/(^-|-$)/g, "");
}

function escapeHtml(s: string): string {
  return s.replace(/&/g, "&amp;").replace(/</g, "&lt;").replace(/>/g, "&gt;");
}

function inlineFormat(text: string): string {
  return text
    .replace(/`([^`]+)`/g, `<code class="bg-secondary px-1.5 py-0.5 rounded text-sm font-mono text-foreground">$1</code>`)
    .replace(/\*\*([^*]+)\*\*/g, `<strong class="font-semibold text-foreground">$1</strong>`)
    .replace(/\*([^*]+)\*/g, `<em>$1</em>`)
    .replace(/\[([^\]]+)\]\(([^)]+)\)/g, `<a href="$2" class="text-primary underline underline-offset-2 hover:no-underline" target="_blank" rel="noopener">$1</a>`);
}

// ─── Reading progress bar ───────────────────────────────────────────────────

function ReadingProgressBar() {
  const { scrollYProgress } = useScroll();
  const scaleX = useSpring(scrollYProgress, { stiffness: 200, damping: 30 });
  return (
    <motion.div
      style={{ scaleX, transformOrigin: "left" }}
      className="fixed top-0 left-0 right-0 h-0.5 bg-primary z-50"
    />
  );
}

// ─── Table of contents ──────────────────────────────────────────────────────

function TableOfContents({ headings, activeId }: { headings: { id: string; text: string; level: number }[]; activeId: string }) {
  if (headings.length === 0) return null;
  return (
    <nav className="space-y-1" aria-label="Table of contents">
      <p className="text-xs font-bold uppercase tracking-widest text-muted-foreground mb-3">On this page</p>
      {headings.map((h) => (
        <a
          key={h.id}
          href={`#${h.id}`}
          className={`block text-sm py-1 border-l-2 transition-all ${
            h.level === 3 ? "pl-5" : "pl-3"
          } ${
            activeId === h.id
              ? "border-primary text-primary font-medium"
              : "border-transparent text-muted-foreground hover:text-foreground hover:border-border"
          }`}
        >
          {h.text}
        </a>
      ))}
    </nav>
  );
}

// ─── Share button ───────────────────────────────────────────────────────────

function ShareButton({ icon: Icon, label, onClick, testId }: { icon: React.ElementType; label: string; onClick: () => void; testId?: string }) {
  return (
    <motion.button
      whileHover={{ scale: 1.08 }}
      whileTap={{ scale: 0.95 }}
      onClick={onClick}
      title={label}
      data-testid={testId}
      className="w-9 h-9 rounded-full bg-secondary border border-border flex items-center justify-center text-muted-foreground hover:text-foreground hover:border-primary/40 transition-all"
    >
      <Icon size={15} />
    </motion.button>
  );
}

// ─── Main component ─────────────────────────────────────────────────────────

export default function Article() {
  const params = useParams<{ slug: string }>();
  const article = articles.find((a) => a.slug === params.slug);
  const [copied, setCopied] = useState(false);
  const [activeId, setActiveId] = useState("");
  const contentRef = useRef<HTMLDivElement>(null);

  const { html, headings } = useMemo(
    () => (article ? renderContent(article.content) : { html: "", headings: [] }),
    [article]
  );

  const readTime = article ? getReadTime(article.content) : 0;
  const related = article ? getRelatedArticles(article, 3) : [];

  // Intersection observer for active heading
  useEffect(() => {
    if (!contentRef.current || headings.length === 0) return;
    const observer = new IntersectionObserver(
      (entries) => {
        const visible = entries.filter((e) => e.isIntersecting);
        if (visible.length > 0) {
          setActiveId(visible[0].target.id);
        }
      },
      { rootMargin: "-20% 0% -70% 0%", threshold: 0 }
    );
    headings.forEach(({ id }) => {
      const el = document.getElementById(id);
      if (el) observer.observe(el);
    });
    return () => observer.disconnect();
  }, [headings]);

  const copyLink = () => {
    navigator.clipboard.writeText(window.location.href);
    setCopied(true);
    setTimeout(() => setCopied(false), 2000);
  };

  const shareTwitter = () => {
    if (!article) return;
    window.open(`https://twitter.com/intent/tweet?text=${encodeURIComponent(article.title)}&url=${encodeURIComponent(window.location.href)}`, "_blank");
  };

  const shareLinkedIn = () => {
    window.open(`https://www.linkedin.com/sharing/share-offsite/?url=${encodeURIComponent(window.location.href)}`, "_blank");
  };

  if (!article) {
    return (
      <div className="min-h-screen bg-background flex flex-col">
        <div className="flex-1 flex items-center justify-center flex-col gap-4">
          <p className="text-muted-foreground">Article not found.</p>
          <Link href="/blog">
            <button className="text-primary text-sm underline">← Back to blog</button>
          </Link>
        </div>
        <Footer />
      </div>
    );
  }

  return (
    <div className="min-h-screen bg-background">
      <Seo
        title={article.title}
        description={article.excerpt}
        path={`/blog/${article.slug}`}
        type="article"
        jsonLd={[
          makeBreadcrumb([
            { name: "Blog", href: "/blog" },
            { name: article.title, href: `/blog/${article.slug}` },
          ]),
          makeBlogPosting(article),
        ]}
      />
      <ReadingProgressBar />

      {/* Cover hero */}
      <section className={`pt-24 pb-0 bg-gradient-to-br ${article.coverGradient} relative overflow-hidden`}>
        <div className="absolute inset-0 bg-black/40" />
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 relative z-10">
          <motion.div initial="hidden" animate="visible" variants={stagger} className="max-w-3xl py-16">
            {/* Breadcrumb */}
            <motion.div variants={fadeUp} className="flex items-center gap-2 text-white/60 text-xs mb-6">
              <Link href="/blog" className="hover:text-white transition-colors">Blog</Link>
              <ChevronRight size={12} />
              <span className="text-white/80">{article.category}</span>
            </motion.div>

            {/* Category badge */}
            <motion.div variants={fadeUp}>
              <span className="inline-block px-3 py-1 rounded-full bg-white/20 backdrop-blur-sm text-white text-xs font-semibold mb-5">
                {article.category}
              </span>
            </motion.div>

            {/* Title */}
            <motion.h1 variants={fadeUp} className="font-serif text-3xl md:text-5xl font-bold text-white leading-tight mb-6">
              {article.title}
            </motion.h1>

            {/* Meta row */}
            <motion.div variants={fadeUp} className="flex flex-wrap items-center gap-4">
              {/* Author */}
              <div className="flex items-center gap-2.5">
                <div className={`w-9 h-9 rounded-full ${article.author.color} flex items-center justify-center text-white text-xs font-bold flex-shrink-0`}>
                  {article.author.initials}
                </div>
                <div>
                  <p className="text-white text-sm font-semibold leading-none">{article.author.name}</p>
                  <p className="text-white/60 text-xs mt-0.5">{article.author.role}</p>
                </div>
              </div>

              <div className="w-px h-8 bg-white/20" />

              {/* Published */}
              <div className="flex items-center gap-1.5 text-white/70 text-sm">
                <Calendar size={13} />
                <span>{article.publishedAt}</span>
              </div>

              <div className="w-px h-8 bg-white/20" />

              {/* Read time */}
              <div className="flex items-center gap-1.5 text-white/70 text-sm">
                <Clock size={13} />
                <span>{readTime} min read</span>
              </div>
            </motion.div>
          </motion.div>
        </div>
      </section>

      {/* Body */}
      <section className="py-16">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="grid grid-cols-1 lg:grid-cols-[1fr_260px] gap-12 items-start">

            {/* Article content */}
            <div>
              {/* Tags */}
              <div className="flex flex-wrap gap-2 mb-8">
                {article.tags.map((tag) => (
                  <span key={tag} className="px-2.5 py-1 rounded-full bg-secondary border border-border text-xs text-muted-foreground">
                    {tag}
                  </span>
                ))}
              </div>

              {/* Prose */}
              <div
                ref={contentRef}
                className="prose-article max-w-2xl"
                dangerouslySetInnerHTML={{ __html: html }}
              />

              {/* Tags + share */}
              <div className="mt-12 pt-8 border-t border-border flex flex-col sm:flex-row items-start sm:items-center justify-between gap-6">
                <div className="flex flex-wrap gap-2">
                  {article.tags.map((tag) => (
                    <span key={tag} className="px-2.5 py-1 rounded-full bg-secondary border border-border text-xs text-muted-foreground">
                      {tag}
                    </span>
                  ))}
                </div>
                <div className="flex items-center gap-2">
                  <span className="text-xs text-muted-foreground mr-1">Share</span>
                  <ShareButton icon={Twitter} label="Share on X" onClick={shareTwitter} testId="share-twitter" />
                  <ShareButton icon={Linkedin} label="Share on LinkedIn" onClick={shareLinkedIn} testId="share-linkedin" />
                  <motion.button
                    whileHover={{ scale: 1.08 }}
                    whileTap={{ scale: 0.95 }}
                    onClick={copyLink}
                    title="Copy link"
                    data-testid="share-copy"
                    className="w-9 h-9 rounded-full bg-secondary border border-border flex items-center justify-center text-muted-foreground hover:text-foreground hover:border-primary/40 transition-all"
                  >
                    {copied ? <Check size={15} className="text-foreground" /> : <Link2 size={15} />}
                  </motion.button>
                </div>
              </div>

              {/* Author bio card */}
              <motion.div
                initial={{ opacity: 0, y: 24 }}
                whileInView={{ opacity: 1, y: 0 }}
                viewport={{ once: true }}
                transition={{ duration: 0.5 }}
                className="mt-10 p-6 rounded-2xl bg-card border border-border flex gap-5"
                data-testid="author-card"
              >
                <div className={`w-14 h-14 rounded-2xl ${article.author.color} flex items-center justify-center text-white font-bold text-lg flex-shrink-0`}>
                  {article.author.initials}
                </div>
                <div className="flex-1 min-w-0">
                  <div className="flex flex-wrap items-start justify-between gap-2 mb-2">
                    <div>
                      <p className="font-semibold text-base leading-none">{article.author.name}</p>
                      <p className="text-sm text-muted-foreground mt-1">{article.author.role}</p>
                    </div>
                    <div className="flex items-center gap-2">
                      {article.author.twitter && (
                        <a href={article.author.twitter} target="_blank" rel="noopener noreferrer"
                          className="w-8 h-8 rounded-lg bg-secondary flex items-center justify-center text-muted-foreground hover:text-foreground transition-colors"
                          data-testid="author-twitter">
                          <Twitter size={14} />
                        </a>
                      )}
                      {article.author.linkedin && (
                        <a href={article.author.linkedin} target="_blank" rel="noopener noreferrer"
                          className="w-8 h-8 rounded-lg bg-secondary flex items-center justify-center text-muted-foreground hover:text-foreground transition-colors"
                          data-testid="author-linkedin">
                          <Linkedin size={14} />
                        </a>
                      )}
                    </div>
                  </div>
                  <p className="text-sm text-muted-foreground leading-relaxed">{article.author.bio}</p>
                </div>
              </motion.div>

              {/* Back to blog */}
              <div className="mt-8">
                <Link href="/blog">
                  <motion.button
                    whileHover={{ x: -3 }}
                    className="flex items-center gap-2 text-sm text-muted-foreground hover:text-foreground transition-colors"
                    data-testid="back-to-blog"
                  >
                    <ArrowLeft size={15} />
                    Back to all articles
                  </motion.button>
                </Link>
              </div>
            </div>

            {/* Sidebar */}
            <aside className="hidden lg:block sticky top-[112px] space-y-8">
              {/* Table of contents */}
              {headings.length > 0 && (
                <div className="p-5 rounded-2xl bg-card border border-border" data-testid="table-of-contents">
                  <TableOfContents headings={headings} activeId={activeId} />
                </div>
              )}

              {/* Author mini card */}
              <div className="p-5 rounded-2xl bg-card border border-border" data-testid="author-mini-card">
                <p className="text-xs font-bold uppercase tracking-widest text-muted-foreground mb-4">Written by</p>
                <div className="flex items-center gap-3 mb-3">
                  <div className={`w-10 h-10 rounded-xl ${article.author.color} flex items-center justify-center text-white text-sm font-bold flex-shrink-0`}>
                    {article.author.initials}
                  </div>
                  <div>
                    <p className="text-sm font-semibold leading-tight">{article.author.name}</p>
                    <p className="text-xs text-muted-foreground">{article.author.role}</p>
                  </div>
                </div>
                <p className="text-xs text-muted-foreground leading-relaxed line-clamp-4">{article.author.bio}</p>
              </div>

              {/* Reading progress context */}
              <div className="p-5 rounded-2xl bg-card border border-border">
                <p className="text-xs font-bold uppercase tracking-widest text-muted-foreground mb-3">Article info</p>
                <div className="space-y-2.5 text-sm">
                  <div className="flex items-center justify-between">
                    <span className="text-muted-foreground">Read time</span>
                    <span className="font-semibold flex items-center gap-1">
                      <Clock size={12} className="text-primary" />
                      {readTime} min
                    </span>
                  </div>
                  <div className="flex items-center justify-between">
                    <span className="text-muted-foreground">Published</span>
                    <span className="font-semibold text-xs">{article.publishedAt}</span>
                  </div>
                  <div className="flex items-center justify-between">
                    <span className="text-muted-foreground">Category</span>
                    <span className="px-2 py-0.5 rounded-full bg-primary/10 text-primary text-xs font-semibold">{article.category}</span>
                  </div>
                </div>
              </div>
            </aside>
          </div>
        </div>
      </section>

      {/* Related articles */}
      {related.length > 0 && (
        <section className="py-20 bg-secondary/30">
          <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
            <motion.div
              initial="hidden"
              whileInView="visible"
              viewport={{ once: true }}
              variants={stagger}
            >
              <motion.div variants={fadeUp} className="flex items-center justify-between mb-10">
                <div>
                  <span className="block text-xs font-semibold uppercase tracking-widest text-primary mb-2">Keep reading</span>
                  <h2 className="font-serif text-2xl font-bold">Related articles</h2>
                </div>
                <Link href="/blog">
                  <motion.button
                    whileHover={{ x: 3 }}
                    className="hidden sm:flex items-center gap-1.5 text-sm text-muted-foreground hover:text-primary transition-colors"
                  >
                    View all <ArrowRight size={14} />
                  </motion.button>
                </Link>
              </motion.div>

              <div className="grid grid-cols-1 md:grid-cols-3 gap-6">
                {related.map((rel) => (
                  <motion.div key={rel.slug} variants={fadeUp}>
                    <Link href={`/blog/${rel.slug}`}>
                      <motion.div
                        whileHover={{ y: -4 }}
                        className="group h-full flex flex-col rounded-2xl overflow-hidden border border-border bg-card cursor-pointer"
                        data-testid={`related-${rel.slug}`}
                      >
                        <div className={`h-36 bg-gradient-to-br ${rel.coverGradient} flex items-end p-4`}>
                          <span className="px-2.5 py-1 rounded-full bg-white/20 text-white text-xs font-semibold">{rel.category}</span>
                        </div>
                        <div className="p-5 flex flex-col flex-1">
                          <div className="flex items-center gap-2 mb-3">
                            <div className={`w-6 h-6 rounded-full ${rel.author.color} flex items-center justify-center text-white text-[9px] font-bold flex-shrink-0`}>
                              {rel.author.initials}
                            </div>
                            <span className="text-xs text-muted-foreground truncate">{rel.author.name}</span>
                            <span className="ml-auto flex items-center gap-1 text-xs text-muted-foreground whitespace-nowrap">
                              <Clock size={10} />
                              {getReadTime(rel.content)} min
                            </span>
                          </div>
                          <h3 className="font-serif text-base font-bold leading-snug group-hover:text-primary transition-colors flex-1">
                            {rel.title}
                          </h3>
                        </div>
                      </motion.div>
                    </Link>
                  </motion.div>
                ))}
              </div>
            </motion.div>
          </div>
        </section>
      )}

      <Footer />
    </div>
  );
}
