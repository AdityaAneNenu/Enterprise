import { Link } from "wouter";
import { motion } from "framer-motion";
import { ArrowLeft, Home, Search } from "lucide-react";
import Footer from "@/components/Footer";
import Seo from "@/components/Seo";

import { fadeUp, stagger } from "@/lib/motion";

const suggestions = [
  { label: "View our work", href: "/portfolio" },
  { label: "Our services", href: "/services" },
  { label: "About the team", href: "/about" },
  { label: "We're hiring", href: "/careers" },
  { label: "Get in touch", href: "/contact" },
];

export default function NotFound() {
  return (
    <div className="min-h-screen bg-background flex flex-col">
      <Seo title="Page Not Found" description="This page doesn't exist." path="/404" noindex />
      <main className="flex-1 flex items-center justify-center pt-[104px]">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 w-full">
          <motion.div
            initial="hidden"
            animate="visible"
            variants={stagger}
            className="max-w-xl relative"
          >
            {/* Decorative 404 */}
            <div
              aria-hidden
              className="absolute -top-8 -left-4 select-none pointer-events-none"
              style={{
                fontFamily: "serif",
                fontWeight: 900,
                fontSize: "clamp(8rem, 22vw, 18rem)",
                lineHeight: 1,
                color: "transparent",
                WebkitTextStroke: "1px rgba(255,255,255,0.06)",
                zIndex: 0,
              }}
            >
              404
            </div>

            {/* 404 badge */}
            <motion.div variants={fadeUp} className="mb-6 relative z-10">
              <span className="inline-block text-xs font-bold uppercase tracking-widest text-primary bg-primary/10 border border-primary/20 px-3 py-1.5 rounded-full">
                404 — Page not found
              </span>
            </motion.div>

            {/* Heading */}
            <motion.h1
              variants={fadeUp}
              className="font-serif text-5xl sm:text-6xl font-bold leading-tight mb-4 relative z-10"
            >
              Nothing here.{" "}
              <span className="text-muted-foreground/40">
                Yet.
              </span>
            </motion.h1>

            <motion.p
              variants={fadeUp}
              className="text-muted-foreground text-lg leading-relaxed mb-10 relative z-10"
            >
              The page you're looking for doesn't exist or has been moved. Here
              are some places that definitely do exist.
            </motion.p>

            {/* Suggestion links */}
            <motion.ul variants={stagger} className="flex flex-wrap gap-3 mb-10 relative z-10">
              {suggestions.map(({ label, href }) => (
                <motion.li key={label} variants={fadeUp}>
                  <Link href={href}>
                    <span className="inline-flex items-center gap-1.5 px-4 py-2 rounded-xl border border-border bg-card text-sm font-medium text-muted-foreground hover:text-primary hover:border-primary/40 transition-all cursor-pointer">
                      <Search size={13} />
                      {label}
                    </span>
                  </Link>
                </motion.li>
              ))}
            </motion.ul>

            {/* CTA buttons */}
            <motion.div variants={fadeUp} className="flex items-center gap-3 relative z-10">
              <Link href="/">
                <motion.span
                  whileHover={{ scale: 1.02 }}
                  whileTap={{ scale: 0.97 }}
                  className="inline-flex items-center gap-2 px-5 py-2.5 rounded-xl bg-primary text-primary-foreground font-semibold text-sm shadow-lg shadow-primary/20 cursor-pointer"
                >
                  <Home size={15} />
                  Back to home
                </motion.span>
              </Link>
              <button
                onClick={() => window.history.back()}
                className="inline-flex items-center gap-2 px-5 py-2.5 rounded-xl border border-border text-sm font-medium hover:bg-secondary transition-colors"
              >
                <ArrowLeft size={15} />
                Go back
              </button>
            </motion.div>
          </motion.div>
        </div>
      </main>

      <Footer />
    </div>
  );
}
