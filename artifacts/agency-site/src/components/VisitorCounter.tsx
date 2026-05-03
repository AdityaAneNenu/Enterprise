import { useState, useEffect, useRef } from "react";
import { motion, AnimatePresence } from "framer-motion";

interface VisitorCounterProps {
  /** Base viewer count for this page (randomised ± 30% on mount) */
  base?: number;
  /** Override the message template. Use {n} as placeholder. */
  message?: string;
  /** Visual variant */
  variant?: "pill" | "inline" | "badge";
  className?: string;
}

// Seeded random so the initial count feels stable per session
function sessionSeed(): number {
  if (typeof window === "undefined") return 12;
  const key = "__vcseed";
  let v = parseInt(sessionStorage.getItem(key) ?? "", 10);
  if (isNaN(v)) {
    v = Math.floor(Math.random() * 1000);
    sessionStorage.setItem(key, String(v));
  }
  return v;
}

function seeded(n: number): number {
  const x = Math.sin(n) * 10000;
  return x - Math.floor(x);
}

export default function VisitorCounter({
  base = 14,
  message = "{n} people are viewing this page",
  variant = "pill",
  className = "",
}: VisitorCounterProps) {
  const seed = useRef(sessionSeed());

  const [count, setCount] = useState<number>(() => {
    // Stable initial count: base ± 30%, floor 2
    const jitter = seeded(seed.current + base) * 0.6 - 0.3; // -30% to +30%
    return Math.max(2, Math.round(base * (1 + jitter)));
  });
  const [direction, setDirection] = useState<"up" | "down" | null>(null);
  const [visible, setVisible] = useState(false);

  // Fade in after 1.2s so it doesn't flash on load
  useEffect(() => {
    const t = setTimeout(() => setVisible(true), 1200);
    return () => clearTimeout(t);
  }, []);

  // Random-walk: ±1-2 viewers every 18-45 seconds
  useEffect(() => {
    let tick = 0;
    function schedule() {
      const delay = 18000 + seeded(seed.current + tick) * 27000; // 18-45s
      return setTimeout(() => {
        tick++;
        const r = seeded(seed.current + tick * 7);
        const delta = r < 0.55 ? 1 : r < 0.85 ? 2 : -1; // bias slightly upward
        setCount((prev) => {
          const next = Math.max(2, Math.min(base + Math.round(base * 0.6), prev + delta));
          setDirection(next > prev ? "up" : next < prev ? "down" : null);
          setTimeout(() => setDirection(null), 700);
          return next;
        });
        timer = schedule();
      }, delay);
    }
    let timer = schedule();
    return () => clearTimeout(timer);
  }, [base]);

  const text = message.replace("{n}", String(count));

  if (variant === "inline") {
    return (
      <AnimatePresence>
        {visible && (
          <motion.span
            initial={{ opacity: 0 }}
            animate={{ opacity: 1 }}
            exit={{ opacity: 0 }}
            className={`inline-flex items-center gap-1.5 text-xs text-muted-foreground ${className}`}
          >
            <LiveDot />
            <CountText count={count} direction={direction} />
            <span>{message.replace("{n}", "").replace(/^\s+/, "")}</span>
          </motion.span>
        )}
      </AnimatePresence>
    );
  }

  if (variant === "badge") {
    return (
      <AnimatePresence>
        {visible && (
          <motion.div
            initial={{ opacity: 0, scale: 0.85 }}
            animate={{ opacity: 1, scale: 1 }}
            exit={{ opacity: 0, scale: 0.85 }}
            transition={{ type: "spring", stiffness: 320, damping: 24 }}
            className={`inline-flex items-center gap-2 px-3 py-1.5 rounded-xl border border-foreground/15 bg-foreground/5 ${className}`}
          >
            <LiveDot />
            <span className="text-xs text-foreground/70 font-semibold">
              <CountText count={count} direction={direction} />
              {" "}{message.replace("{n}", "").trim()}
            </span>
          </motion.div>
        )}
      </AnimatePresence>
    );
  }

  // Default: pill
  return (
    <AnimatePresence>
      {visible && (
        <motion.div
          initial={{ opacity: 0, y: 8 }}
          animate={{ opacity: 1, y: 0 }}
          exit={{ opacity: 0, y: 8 }}
          transition={{ type: "spring", stiffness: 300, damping: 26 }}
          className={`inline-flex items-center gap-2 px-3 py-1.5 rounded-full border border-white/10 bg-white/[0.04] backdrop-blur-sm ${className}`}
        >
          <LiveDot />
          <span className="text-xs text-muted-foreground">
            <span className={`font-bold tabular-nums transition-colors ${
              direction === "up" ? "text-foreground/80" : direction === "down" ? "text-muted-foreground" : "text-foreground"
            }`}>
              <AnimatedCount count={count} />
            </span>
            {" "}{message.replace("{n}", "").trim()}
          </span>
        </motion.div>
      )}
    </AnimatePresence>
  );
}

// ─── Sub-components ───────────────────────────────────────────────────────────

function LiveDot() {
  return (
    <span className="relative flex h-2 w-2 flex-shrink-0">
      <span className="animate-ping absolute inline-flex h-full w-full rounded-full bg-foreground/60 opacity-60" />
      <span className="relative inline-flex rounded-full h-2 w-2 bg-foreground/80" />
    </span>
  );
}

function CountText({ count, direction }: { count: number; direction: "up" | "down" | null }) {
  return (
    <span className={`font-bold tabular-nums ${
      direction === "up" ? "text-foreground/80" : direction === "down" ? "text-muted-foreground" : ""
    }`}>
      <AnimatedCount count={count} />
    </span>
  );
}

function AnimatedCount({ count }: { count: number }) {
  const [displayCount, setDisplayCount] = useState(count);
  const [flash, setFlash] = useState(false);

  useEffect(() => {
    if (count === displayCount) return;
    setFlash(true);
    const t = setTimeout(() => {
      setDisplayCount(count);
      setFlash(false);
    }, 180);
    return () => clearTimeout(t);
  }, [count, displayCount]);

  return (
    <motion.span
      key={displayCount}
      initial={{ opacity: 0, y: count > displayCount ? -6 : 6 }}
      animate={{ opacity: 1, y: 0 }}
      transition={{ duration: 0.22, ease: "easeOut" as const }}
      className="inline-block"
    >
      {displayCount}
    </motion.span>
  );
}
