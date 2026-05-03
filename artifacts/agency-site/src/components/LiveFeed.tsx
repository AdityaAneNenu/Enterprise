import { useState, useEffect, useRef } from "react";
import { motion, AnimatePresence } from "framer-motion";
import { X } from "lucide-react";

interface FeedItem {
  initials: string;
  color: string;
  name: string;
  action: string;
  time: string;
  city: string;
}

const FEED: FeedItem[] = [
  { initials: "PS", color: "bg-zinc-600", name: "Priya S.", action: "booked a discovery call", time: "2 min ago", city: "Mumbai" },
  { initials: "RK", color: "bg-zinc-500", name: "Rahul K.", action: "submitted a project inquiry", time: "6 min ago", city: "Bangalore" },
  { initials: "AM", color: "bg-zinc-700", name: "Arjun M.", action: "signed off on final deliverable", time: "18 min ago", city: "Delhi" },
  { initials: "VN", color: "bg-zinc-500", name: "Vikram N.", action: "approved the design prototype", time: "31 min ago", city: "Pune" },
  { initials: "SK", color: "bg-zinc-600", name: "Sneha K.", action: "just started onboarding", time: "47 min ago", city: "Chennai" },
  { initials: "GD", color: "bg-zinc-400", name: "Gaurav D.", action: "launched their product with us", time: "1 hr ago", city: "Hyderabad" },
  { initials: "NB", color: "bg-zinc-700", name: "Neha B.", action: "requested a project estimate", time: "2 hrs ago", city: "Ahmedabad" },
  { initials: "TM", color: "bg-zinc-500", name: "Tanvi M.", action: "booked a discovery call", time: "3 hrs ago", city: "Kolkata" },
  { initials: "JC", color: "bg-zinc-600", name: "James C.", action: "shipped their v2 release", time: "4 hrs ago", city: "London" },
  { initials: "MW", color: "bg-zinc-400", name: "Marcus W.", action: "left a 5-star review", time: "5 hrs ago", city: "San Francisco" },
];

const SHOW_AFTER_MS = 5000;
const VISIBLE_MS = 5000;
const MIN_GAP_MS = 9000;
const MAX_GAP_MS = 14000;

export default function LiveFeed() {
  const [current, setCurrent] = useState<FeedItem | null>(null);
  const [dismissed, setDismissed] = useState(false);
  const idxRef = useRef(0);
  const timerRef = useRef<ReturnType<typeof setTimeout> | null>(null);

  const showNext = () => {
    if (dismissed) return;
    const item = FEED[idxRef.current % FEED.length];
    idxRef.current += 1;
    setCurrent(item);

    timerRef.current = setTimeout(() => {
      setCurrent(null);
      const gap = MIN_GAP_MS + Math.random() * (MAX_GAP_MS - MIN_GAP_MS);
      timerRef.current = setTimeout(showNext, gap);
    }, VISIBLE_MS);
  };

  useEffect(() => {
    // Shuffle so each session sees a different order
    for (let i = FEED.length - 1; i > 0; i--) {
      const j = Math.floor(Math.random() * (i + 1));
      [FEED[i], FEED[j]] = [FEED[j], FEED[i]];
    }

    timerRef.current = setTimeout(showNext, SHOW_AFTER_MS);
    return () => { if (timerRef.current) clearTimeout(timerRef.current); };
  }, []); // eslint-disable-line react-hooks/exhaustive-deps

  const handleDismiss = () => {
    setCurrent(null);
    if (timerRef.current) clearTimeout(timerRef.current);
    const gap = MIN_GAP_MS + Math.random() * (MAX_GAP_MS - MIN_GAP_MS);
    timerRef.current = setTimeout(showNext, gap);
  };

  return (
    <div className="fixed bottom-6 left-6 z-40 max-w-[18rem] pointer-events-none">
      <AnimatePresence mode="wait">
        {current && !dismissed && (
          <motion.div
            key={current.name + current.action}
            initial={{ opacity: 0, y: 20, scale: 0.95 }}
            animate={{ opacity: 1, y: 0, scale: 1 }}
            exit={{ opacity: 0, y: 10, scale: 0.97 }}
            transition={{ type: "spring", stiffness: 420, damping: 34 }}
            className="pointer-events-auto flex items-start gap-3 px-4 py-3 rounded-2xl bg-card/95 backdrop-blur-md border border-border shadow-2xl"
          >
            {/* Avatar */}
            <div className={`w-8 h-8 rounded-full ${current.color} flex items-center justify-center text-white text-[11px] font-bold flex-shrink-0 mt-0.5`}>
              {current.initials}
            </div>

            {/* Content */}
            <div className="flex-1 min-w-0">
              <p className="text-xs text-foreground leading-snug">
                <span className="font-semibold">{current.name}</span>
                {" "}
                <span className="text-muted-foreground">{current.action}</span>
              </p>
              <div className="flex items-center gap-1.5 mt-1">
                <motion.span
                  animate={{ opacity: [1, 0.3, 1] }}
                  transition={{ repeat: Infinity, duration: 1.8, ease: "easeInOut" }}
                  className="w-1.5 h-1.5 rounded-full bg-foreground/40 flex-shrink-0"
                />
                <p className="text-[10px] text-muted-foreground/60 truncate">
                  {current.city} · {current.time}
                </p>
              </div>
            </div>

            {/* Dismiss */}
            <button
              onClick={handleDismiss}
              className="flex-shrink-0 mt-0.5 p-0.5 rounded text-muted-foreground/40 hover:text-muted-foreground transition-colors"
              aria-label="Dismiss"
            >
              <X size={12} />
            </button>

            {/* Progress bar */}
            <motion.div
              className="absolute bottom-0 left-0 h-[2px] rounded-full bg-foreground/15"
              initial={{ width: "100%" }}
              animate={{ width: "0%" }}
              transition={{ duration: VISIBLE_MS / 1000, ease: "linear" }}
            />
          </motion.div>
        )}
      </AnimatePresence>
    </div>
  );
}
