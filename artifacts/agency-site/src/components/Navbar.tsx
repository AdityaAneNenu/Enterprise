import { useState, useEffect, useRef, useCallback } from "react";
import { Link, useLocation } from "wouter";
import { motion, AnimatePresence } from "framer-motion";
import { Moon, Sun, Menu, X, ChevronDown } from "lucide-react";
import { useTheme } from "@/components/theme-provider";

const primaryLinks = [
  { label: "About", href: "/about" },
  { label: "Services", href: "/services" },
  { label: "Portfolio", href: "/portfolio" },
  { label: "Blog", href: "/blog" },
  { label: "FAQ", href: "/faq" },
];

const moreLinks = [
  { label: "Pricing", href: "/pricing" },
  { label: "Careers", href: "/careers" },
  { label: "Our Process", href: "/process" },
  { label: "Availability", href: "/availability" },
  { label: "Before & After", href: "/transformations" },
  { label: "Tech Stack", href: "/tech-stack" },
  { label: "ROI Calculator", href: "/roi-calculator" },
  { label: "Compare", href: "/compare" },
  { label: "Contact", href: "/contact" },
];

const allLinks = [...primaryLinks, ...moreLinks];

export default function Navbar({ onOpenCommand }: { onOpenCommand?: () => void }) {
  const [scrolled, setScrolled] = useState(false);
  const [menuOpen, setMenuOpen] = useState(false);
  const [moreOpen, setMoreOpen] = useState(false);
  const { theme, setTheme } = useTheme();
  const [location] = useLocation();
  const moreRef = useRef<HTMLDivElement>(null);

  useEffect(() => {
    const onScroll = () => setScrolled(window.scrollY > 20);
    window.addEventListener("scroll", onScroll);
    return () => window.removeEventListener("scroll", onScroll);
  }, []);

  useEffect(() => {
    setMenuOpen(false);
    setMoreOpen(false);
  }, [location]);

  // Close More dropdown on outside click
  useEffect(() => {
    const handleClickOutside = (e: MouseEvent) => {
      if (moreRef.current && !moreRef.current.contains(e.target as Node)) {
        setMoreOpen(false);
      }
    };
    document.addEventListener("mousedown", handleClickOutside);
    return () => document.removeEventListener("mousedown", handleClickOutside);
  }, []);

  // Close menus on Escape key
  const handleKeyDown = useCallback((e: KeyboardEvent) => {
    if (e.key === "Escape") {
      setMenuOpen(false);
      setMoreOpen(false);
    }
  }, []);

  useEffect(() => {
    document.addEventListener("keydown", handleKeyDown);
    return () => document.removeEventListener("keydown", handleKeyDown);
  }, [handleKeyDown]);

  // Prevent body scroll when mobile menu is open
  useEffect(() => {
    if (menuOpen) {
      document.body.style.overflow = "hidden";
    } else {
      document.body.style.overflow = "";
    }
    return () => { document.body.style.overflow = ""; };
  }, [menuOpen]);

  const toggleTheme = () => setTheme(theme === "dark" ? "light" : "dark");

  const isMoreActive = moreLinks.some((l) => l.href === location);

  return (
    <motion.header
      initial={{ opacity: 0 }}
      animate={{ opacity: 1 }}
      transition={{ duration: 0.4, ease: "easeOut" as const }}
      className={`transition-all duration-300 ${
        scrolled
          ? "bg-background/80 backdrop-blur-xl border-b border-border shadow-sm"
          : "bg-transparent"
      }`}
    >
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <div className="flex items-center justify-between h-16">

          {/* Logo */}
          <Link href="/">
            <motion.div
              whileHover={{ scale: 1.03 }}
              whileTap={{ scale: 0.97 }}
              className="flex items-center gap-2 cursor-pointer flex-shrink-0"
              data-testid="logo"
            >
              <div className="w-8 h-8 rounded-lg bg-primary flex items-center justify-center">
                <span className="text-primary-foreground font-bold text-sm font-serif">F</span>
              </div>
              <span className="font-serif font-bold text-lg tracking-tight">Forge Studio</span>
            </motion.div>
          </Link>

          {/* Primary nav */}
          <nav className="hidden md:flex items-center gap-1">
            {primaryLinks.map((link) => (
              <Link key={link.href} href={link.href}>
                <motion.span
                  whileHover={{ y: -1 }}
                  className={`relative px-3 py-1.5 rounded-lg text-sm font-medium transition-colors cursor-pointer block ${
                    location === link.href
                      ? "text-foreground"
                      : "text-muted-foreground hover:text-foreground"
                  }`}
                  data-testid={`nav-${link.label.toLowerCase()}`}
                >
                  {location === link.href && (
                    <motion.span
                      layoutId="nav-pill"
                      className="absolute inset-0 rounded-lg bg-secondary/80"
                      transition={{ type: "spring", stiffness: 380, damping: 36 }}
                    />
                  )}
                  <span className="relative z-10">{link.label}</span>
                </motion.span>
              </Link>
            ))}

            {/* More dropdown */}
            <div ref={moreRef} className="relative">
              <button
                onClick={() => setMoreOpen((v) => !v)}
                className={`relative flex items-center gap-1 px-3 py-1.5 rounded-lg text-sm font-medium transition-colors ${
                  isMoreActive || moreOpen
                    ? "text-foreground"
                    : "text-muted-foreground hover:text-foreground"
                }`}
                data-testid="nav-more"
              >
                {(isMoreActive || moreOpen) && (
                  <motion.span
                    layoutId="nav-pill"
                    className="absolute inset-0 rounded-lg bg-secondary/80"
                    transition={{ type: "spring", stiffness: 380, damping: 36 }}
                  />
                )}
                <span className="relative z-10 flex items-center gap-1">
                  More
                  <motion.span
                    animate={{ rotate: moreOpen ? 180 : 0 }}
                    transition={{ duration: 0.2 }}
                    className="inline-flex"
                  >
                    <ChevronDown size={14} />
                  </motion.span>
                </span>
              </button>

              <AnimatePresence>
                {moreOpen && (
                  <motion.div
                    initial={{ opacity: 0, y: 8, scale: 0.96 }}
                    animate={{ opacity: 1, y: 0, scale: 1 }}
                    exit={{ opacity: 0, y: 8, scale: 0.96 }}
                    transition={{ duration: 0.15, ease: "easeOut" as const }}
                    className="absolute top-full left-0 mt-2 w-52 rounded-xl bg-card border border-border shadow-xl overflow-hidden"
                  >
                    <div className="p-1.5">
                      {moreLinks.map((link) => (
                        <Link key={link.href} href={link.href}>
                          <span
                            className={`flex items-center px-3 py-2 rounded-lg text-sm font-medium transition-colors cursor-pointer ${
                              location === link.href
                                ? "text-primary bg-primary/10"
                                : "text-muted-foreground hover:text-foreground hover:bg-secondary"
                            }`}
                          >
                            {link.label}
                          </span>
                        </Link>
                      ))}
                    </div>
                  </motion.div>
                )}
              </AnimatePresence>
            </div>
          </nav>

          {/* Right actions */}
          <div className="flex items-center gap-2">
            {/* ⌘K trigger — desktop only */}
            <button
              onClick={onOpenCommand}
              className="hidden md:inline-flex items-center gap-2 h-8 px-3 rounded-lg border border-border bg-card text-muted-foreground text-xs hover:text-foreground hover:border-foreground/30 transition-all"
              aria-label="Open command palette"
            >
              <span className="hidden lg:inline">Search…</span>
              <span className="inline-flex items-center gap-0.5">
                <kbd className="font-mono text-[10px] px-1 py-0.5 rounded bg-secondary border border-border text-muted-foreground">⌘</kbd>
                <kbd className="font-mono text-[10px] px-1 py-0.5 rounded bg-secondary border border-border text-muted-foreground">K</kbd>
              </span>
            </button>

            <motion.button
              whileHover={{ scale: 1.1 }}
              whileTap={{ scale: 0.9 }}
              onClick={toggleTheme}
              className="p-2 rounded-lg text-muted-foreground hover:text-foreground hover:bg-secondary transition-colors"
              data-testid="button-toggle-theme"
            >
              {theme === "dark" ? <Sun size={18} /> : <Moon size={18} />}
            </motion.button>

            <Link href="/contact" className="hidden md:block">
              <motion.button
                whileHover={{ scale: 1.03, y: -1 }}
                whileTap={{ scale: 0.97 }}
                className="group relative overflow-hidden px-4 py-2 rounded-lg bg-primary text-primary-foreground text-sm font-semibold shadow-md transition-all"
                data-testid="button-get-quote"
              >
                <span className="relative z-10">Get a Quote</span>
                <span className="absolute inset-0 -skew-x-12 bg-white/20 -translate-x-full group-hover:translate-x-full transition-transform duration-500 ease-in-out" />
              </motion.button>
            </Link>

            <button
              onClick={() => setMenuOpen((v) => !v)}
              className="md:hidden p-2 rounded-lg hover:bg-secondary transition-colors"
              data-testid="button-menu-toggle"
              aria-label={menuOpen ? "Close menu" : "Open menu"}
              aria-expanded={menuOpen}
            >
              {menuOpen ? <X size={20} /> : <Menu size={20} />}
            </button>
          </div>
        </div>
      </div>

      {/* Mobile menu */}
      <AnimatePresence>
        {menuOpen && (
          <motion.div
            initial={{ opacity: 0, y: -8 }}
            animate={{ opacity: 1, y: 0 }}
            exit={{ opacity: 0, y: -8 }}
            transition={{ duration: 0.18, ease: "easeOut" as const }}
            className="md:hidden border-t border-border bg-background backdrop-blur-xl"
          >
            <div className="px-4 py-4 flex flex-col gap-1 max-h-[calc(100vh-104px)] overflow-y-auto">
              {allLinks.map((link) => (
                <Link key={link.href} href={link.href}>
                  <span
                    className={`flex items-center px-3 py-2.5 rounded-lg text-sm font-medium transition-colors cursor-pointer ${
                      location === link.href
                        ? "text-primary bg-primary/10"
                        : "text-muted-foreground hover:text-foreground hover:bg-secondary"
                    }`}
                  >
                    {link.label}
                  </span>
                </Link>
              ))}
              <div className="pt-2 border-t border-border mt-1">
                <Link href="/contact">
                  <button
                    className="w-full px-4 py-2.5 rounded-lg bg-primary text-primary-foreground text-sm font-semibold"
                    onClick={() => setMenuOpen(false)}
                  >
                    Get a Quote
                  </button>
                </Link>
              </div>
            </div>
          </motion.div>
        )}
      </AnimatePresence>

      {/* Full-screen backdrop — closes menu when tapped outside */}
      <AnimatePresence>
        {menuOpen && (
          <motion.div
            initial={{ opacity: 0 }}
            animate={{ opacity: 1 }}
            exit={{ opacity: 0 }}
            transition={{ duration: 0.2 }}
            className="fixed inset-0 z-[-1] bg-black/60 md:hidden"
            onClick={() => setMenuOpen(false)}
            aria-hidden="true"
          />
        )}
      </AnimatePresence>
    </motion.header>
  );
}
