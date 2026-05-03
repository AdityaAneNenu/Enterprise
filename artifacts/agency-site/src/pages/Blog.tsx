import { useState } from "react";
import { Link } from "wouter";
import { motion } from "framer-motion";
import { ArrowRight, Clock, Mail } from "lucide-react";
import Footer from "@/components/Footer";
import { articles, getReadTime } from "@/data/articles";
import Seo from "@/components/Seo";
import { makeBreadcrumb } from "@/lib/seo-helpers";

import { fadeUp, stagger } from "@/lib/motion";

function NewsletterCapture() {
  const [email, setEmail] = useState("");
  const [done, setDone] = useState(false);

  const handleSubmit = (e: React.FormEvent) => {
    e.preventDefault();
    if (email.trim()) setDone(true);
  };

  return (
    <section className="py-20 bg-secondary/30">
      <div className="max-w-2xl mx-auto px-4 sm:px-6 lg:px-8 text-center">
        <motion.div initial="hidden" whileInView="visible" viewport={{ once: true }} variants={stagger}>
          <motion.div variants={fadeUp} className="w-12 h-12 rounded-2xl bg-primary/10 border border-primary/20 flex items-center justify-center mx-auto mb-6">
            <Mail size={20} className="text-primary" />
          </motion.div>
          <motion.span variants={fadeUp} className="inline-block text-xs font-semibold uppercase tracking-widest text-primary mb-4">
            Stay in the loop
          </motion.span>
          <motion.h2 variants={fadeUp} className="font-serif text-3xl font-bold mb-4">
            New articles, straight to your inbox
          </motion.h2>
          <motion.p variants={fadeUp} className="text-muted-foreground mb-8 max-w-md mx-auto">
            We publish 2–4 times a month. No newsletters, no roundups — just articles worth your time on engineering, design, and building products.
          </motion.p>
          <motion.div variants={fadeUp}>
            {done ? (
              <motion.div
                initial={{ opacity: 0, scale: 0.95 }}
                animate={{ opacity: 1, scale: 1 }}
                className="inline-flex items-center gap-2.5 px-6 py-3.5 rounded-xl bg-primary/10 border border-primary/20 text-primary font-semibold text-sm"
              >
                <span className="text-lg">✓</span>
                You're on the list — we'll be in touch.
              </motion.div>
            ) : (
              <form onSubmit={handleSubmit} className="flex flex-col sm:flex-row gap-2 max-w-sm mx-auto">
                <input
                  type="email"
                  required
                  value={email}
                  onChange={(e) => setEmail(e.target.value)}
                  placeholder="your@email.com"
                  className="flex-1 px-4 py-3 rounded-xl border border-border bg-card text-sm placeholder:text-muted-foreground/50 focus:outline-none focus:border-primary/50 transition-colors"
                />
                <motion.button
                  type="submit"
                  whileHover={{ scale: 1.03, y: -1 }}
                  whileTap={{ scale: 0.97 }}
                  className="flex items-center justify-center gap-2 px-5 py-3 rounded-xl bg-primary text-primary-foreground font-semibold text-sm whitespace-nowrap"
                >
                  Subscribe
                  <ArrowRight size={14} />
                </motion.button>
              </form>
            )}
            <p className="text-[11px] text-muted-foreground/60 mt-3">No spam. Unsubscribe any time.</p>
          </motion.div>
        </motion.div>
      </div>
    </section>
  );
}

const allCategories = ["All", ...Array.from(new Set(articles.map((a) => a.category)))];

export default function Blog() {
  const [activeCategory, setActiveCategory] = useState("All");

  const filtered =
    activeCategory === "All"
      ? articles
      : articles.filter((a) => a.category === activeCategory);

  const [featured, ...rest] = filtered;

  return (
    <div className="min-h-screen bg-background">
      <Seo
        title="Blog"
        description="Insights on product design, software engineering, and building digital products. Written by the founding team at Forge Studio."
        path="/blog"
        jsonLd={makeBreadcrumb([{ name: "Blog", href: "/blog" }])}
      />

      {/* Hero */}
      <section className="pt-32 pb-16 bg-secondary/30 relative overflow-hidden">
        <div className="absolute inset-0 -z-10">
          <div className="absolute top-0 right-1/4 w-96 h-96 rounded-full bg-primary/5 blur-3xl" />
        </div>
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <motion.div initial="hidden" animate="visible" variants={stagger} className="max-w-3xl">
            <motion.span variants={fadeUp} className="inline-block text-xs font-semibold uppercase tracking-widest text-primary mb-4">
              Insights
            </motion.span>
            <motion.h1 variants={fadeUp} className="font-serif text-5xl md:text-6xl font-bold leading-tight mb-6">
              Ideas from the{" "}
              <span className="text-transparent bg-clip-text bg-gradient-to-r from-foreground to-muted-foreground">
                team
              </span>
            </motion.h1>
            <motion.p variants={fadeUp} className="text-lg text-muted-foreground leading-relaxed">
              Engineering, design, strategy, and process — written by the people who build production software every day.
            </motion.p>
          </motion.div>
        </div>
      </section>

      {/* Category filter */}
      <div className="border-b border-border sticky top-[104px] z-20 bg-background/80 backdrop-blur-md">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="flex items-center gap-1 overflow-x-auto py-3 no-scrollbar">
            {allCategories.map((cat) => (
              <motion.button
                key={cat}
                whileHover={{ scale: 1.04 }}
                whileTap={{ scale: 0.96 }}
                onClick={() => setActiveCategory(cat)}
                className={`px-4 py-1.5 rounded-full text-sm font-medium whitespace-nowrap transition-all ${
                  activeCategory === cat
                    ? "bg-primary text-primary-foreground"
                    : "text-muted-foreground hover:text-foreground hover:bg-secondary"
                }`}
                data-testid={`filter-${cat.toLowerCase()}`}
              >
                {cat}
              </motion.button>
            ))}
          </div>
        </div>
      </div>

      <section className="py-16">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 space-y-14">

          {/* Featured article */}
          {featured && (
            <motion.div
              initial="hidden"
              animate="visible"
              variants={stagger}
            >
              <motion.div variants={fadeUp}>
                <Link href={`/blog/${featured.slug}`}>
                  <motion.div
                    whileHover={{ y: -4 }}
                    className="group grid grid-cols-1 lg:grid-cols-2 gap-0 rounded-3xl overflow-hidden border border-border bg-card cursor-pointer"
                    data-testid="featured-article"
                  >
                    {/* Cover */}
                    <div className={`h-64 lg:h-auto bg-gradient-to-br ${featured.coverGradient} relative flex items-end p-8`}>
                      <span className="px-3 py-1 rounded-full bg-white/20 backdrop-blur-sm text-white text-xs font-semibold">
                        {featured.category}
                      </span>
                    </div>
                    {/* Content */}
                    <div className="p-8 lg:p-12 flex flex-col justify-center">
                      <div className="flex items-center gap-3 mb-5">
                        <div className={`w-9 h-9 rounded-full ${featured.author.color} flex items-center justify-center text-white text-xs font-bold flex-shrink-0`}>
                          {featured.author.initials}
                        </div>
                        <div>
                          <p className="text-sm font-semibold leading-none">{featured.author.name}</p>
                          <p className="text-xs text-muted-foreground mt-0.5">{featured.author.role}</p>
                        </div>
                        <span className="ml-auto flex items-center gap-1 text-xs text-muted-foreground">
                          <Clock size={12} />
                          {getReadTime(featured.content)} min read
                        </span>
                      </div>
                      <h2 className="font-serif text-2xl md:text-3xl font-bold mb-4 group-hover:text-primary transition-colors leading-tight">
                        {featured.title}
                      </h2>
                      <p className="text-muted-foreground text-sm leading-relaxed mb-6">{featured.excerpt}</p>
                      <div className="flex items-center gap-2 text-primary text-sm font-semibold">
                        Read article
                        <motion.span
                          className="inline-block"
                          animate={{ x: 0 }}
                          whileHover={{ x: 4 }}
                        >
                          <ArrowRight size={15} />
                        </motion.span>
                      </div>
                    </div>
                  </motion.div>
                </Link>
              </motion.div>
            </motion.div>
          )}

          {/* Article grid */}
          {rest.length > 0 && (
            <motion.div
              initial="hidden"
              whileInView="visible"
              viewport={{ once: true }}
              variants={stagger}
              className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6"
            >
              {rest.map((article) => (
                <motion.div key={article.slug} variants={fadeUp}>
                  <Link href={`/blog/${article.slug}`}>
                    <motion.div
                      whileHover={{ y: -4 }}
                      className="group h-full flex flex-col rounded-2xl overflow-hidden border border-border bg-card cursor-pointer"
                      data-testid={`article-card-${article.slug}`}
                    >
                      {/* Mini cover */}
                      <div className={`h-40 bg-gradient-to-br ${article.coverGradient} relative flex items-end p-5`}>
                        <span className="px-2.5 py-1 rounded-full bg-white/20 backdrop-blur-sm text-white text-xs font-semibold">
                          {article.category}
                        </span>
                      </div>
                      <div className="p-6 flex flex-col flex-1">
                        <div className="flex items-center gap-2 mb-4">
                          <div className={`w-7 h-7 rounded-full ${article.author.color} flex items-center justify-center text-white text-[10px] font-bold flex-shrink-0`}>
                            {article.author.initials}
                          </div>
                          <span className="text-xs text-muted-foreground truncate">{article.author.name}</span>
                          <span className="ml-auto flex items-center gap-1 text-xs text-muted-foreground whitespace-nowrap">
                            <Clock size={11} />
                            {getReadTime(article.content)} min
                          </span>
                        </div>
                        <h3 className="font-serif text-lg font-bold mb-3 leading-snug group-hover:text-primary transition-colors flex-1">
                          {article.title}
                        </h3>
                        <p className="text-sm text-muted-foreground line-clamp-2 mb-4">{article.excerpt}</p>
                        <p className="text-xs text-muted-foreground">{article.publishedAt}</p>
                      </div>
                    </motion.div>
                  </Link>
                </motion.div>
              ))}
            </motion.div>
          )}

          {filtered.length === 0 && (
            <div className="text-center py-20 text-muted-foreground">
              No articles in this category yet.
            </div>
          )}
        </div>
      </section>

      <NewsletterCapture />
      <Footer />
    </div>
  );
}
