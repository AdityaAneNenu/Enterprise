import { useState, useEffect } from "react";
import { motion, AnimatePresence } from "framer-motion";
import { Link } from "wouter";
import { X, ArrowRight, Flame, TrendingUp } from "lucide-react";

const STORAGE_KEY = "forge_announcement_dismissed_q2_2026";
const INTERVAL_MS = 4200;

const messages = [
  {
    type: "urgency" as const,
    icon: "flame",
    text: "Only 2 project slots remaining this quarter",
    textMobile: "2 slots left · Q2 2026",
    cta: "Claim yours before it's gone",
    href: "/contact",
  },
  {
    type: "stat" as const,
    icon: "trend",
    text: "HealthFlow raised ₹12 Cr after launch — built by Forge in 9 weeks",
    textMobile: "HealthFlow raised ₹12 Cr post-launch",
    cta: "See the case study",
    href: "/portfolio",
  },
  {
    type: "stat" as const,
    icon: "trend",
    text: "TradeSpark acquired for ₹200 Cr · 18 months after we shipped v1",
    textMobile: "TradeSpark acquired for ₹200 Cr",
    cta: "Read more",
    href: "/portfolio",
  },
  {
    type: "stat" as const,
    icon: "trend",
    text: "NomadCard hit 180 K users in year one — zero downtime since launch",
    textMobile: "NomadCard · 180 K users, year one",
    cta: "View work",
    href: "/portfolio",
  },
  {
    type: "urgency" as const,
    icon: "flame",
    text: "Next availability: Q3 2026 · Book your discovery call now",
    textMobile: "Next slot: Q3 2026",
    cta: "Book a call",
    href: "/contact",
  },
];

export default function AnnouncementBar() {
  const [visible, setVisible] = useState(false);
  const [idx, setIdx] = useState(0);
  const [dir, setDir] = useState(1);

  useEffect(() => {
    const dismissed = sessionStorage.getItem(STORAGE_KEY);
    if (!dismissed) setVisible(true);
  }, []);

  useEffect(() => {
    if (!visible) return;
    const t = setInterval(() => {
      setDir(1);
      setIdx((i) => (i + 1) % messages.length);
    }, INTERVAL_MS);
    return () => clearInterval(t);
  }, [visible]);

  const dismiss = () => {
    sessionStorage.setItem(STORAGE_KEY, "1");
    setVisible(false);
  };

  const msg = messages[idx];

  const variants = {
    enter: (d: number) => ({ opacity: 0, y: d > 0 ? 10 : -10 }),
    center: { opacity: 1, y: 0 },
    exit: (d: number) => ({ opacity: 0, y: d > 0 ? -10 : 10 }),
  };

  return (
    <AnimatePresence>
      {visible && (
        <motion.div
          initial={{ height: 0, opacity: 0 }}
          animate={{ height: "auto", opacity: 1 }}
          exit={{ height: 0, opacity: 0 }}
          transition={{ duration: 0.3, ease: "easeInOut" }}
          className="overflow-hidden"
          data-testid="announcement-bar"
        >
          <div className="bg-primary text-primary-foreground">
            <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
              <div className="flex items-center justify-between h-10 gap-4">
                <div className="hidden sm:block w-6 flex-shrink-0" />

                <div className="flex items-center gap-3 flex-1 justify-center min-w-0 overflow-hidden">
                  {/* Icon */}
                  <motion.div
                    key={`icon-${idx}`}
                    initial={{ opacity: 0, scale: 0.7 }}
                    animate={{ opacity: 1, scale: 1 }}
                    transition={{ duration: 0.25 }}
                    className="flex-shrink-0"
                  >
                    {msg.icon === "flame" ? (
                      <motion.div
                        animate={{ scale: [1, 1.15, 1] }}
                        transition={{ repeat: Infinity, duration: 1.5, ease: "easeInOut" }}
                      >
                        <Flame size={14} className="text-primary-foreground/90" />
                      </motion.div>
                    ) : (
                      <TrendingUp size={14} className="text-primary-foreground/80" />
                    )}
                  </motion.div>

                  {/* Cycling text */}
                  <div className="relative overflow-hidden flex items-center min-w-0">
                    <AnimatePresence mode="wait" custom={dir}>
                      <motion.p
                        key={idx}
                        custom={dir}
                        variants={variants}
                        initial="enter"
                        animate="center"
                        exit="exit"
                        transition={{ duration: 0.28, ease: [0.22, 1, 0.36, 1] }}
                        className="text-xs sm:text-sm font-semibold whitespace-nowrap"
                      >
                        <span className="hidden sm:inline">{msg.text}</span>
                        <span className="sm:hidden">{msg.textMobile}</span>
                      </motion.p>
                    </AnimatePresence>
                  </div>

                  {/* Dot */}
                  <span className="hidden sm:block w-1 h-1 rounded-full bg-primary-foreground/40 flex-shrink-0" />

                  {/* CTA */}
                  <AnimatePresence mode="wait">
                    <motion.div
                      key={`cta-${idx}`}
                      initial={{ opacity: 0 }}
                      animate={{ opacity: 1 }}
                      exit={{ opacity: 0 }}
                      transition={{ duration: 0.2 }}
                      className="flex-shrink-0"
                    >
                      <Link
                        href={msg.href}
                        onClick={dismiss}
                        className="hidden sm:flex items-center gap-1 text-xs font-bold underline underline-offset-2 hover:no-underline whitespace-nowrap"
                        data-testid="announcement-cta"
                      >
                        {msg.cta}
                        <ArrowRight size={12} />
                      </Link>
                    </motion.div>
                  </AnimatePresence>

                  {/* Progress pips */}
                  <div className="hidden sm:flex items-center gap-1 flex-shrink-0">
                    {messages.map((_, i) => (
                      <button
                        key={i}
                        onClick={() => { setDir(i > idx ? 1 : -1); setIdx(i); }}
                        className={`w-1 h-1 rounded-full transition-all duration-300 ${i === idx ? "bg-primary-foreground w-3" : "bg-primary-foreground/30"}`}
                        aria-label={`Go to message ${i + 1}`}
                      />
                    ))}
                  </div>
                </div>

                {/* Dismiss */}
                <button
                  onClick={dismiss}
                  className="flex-shrink-0 w-6 h-6 flex items-center justify-center rounded hover:bg-primary-foreground/20 transition-colors"
                  aria-label="Dismiss"
                  data-testid="announcement-dismiss"
                >
                  <X size={14} />
                </button>
              </div>
            </div>
          </div>
        </motion.div>
      )}
    </AnimatePresence>
  );
}
