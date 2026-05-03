import { useState, useEffect } from "react";
import { motion, AnimatePresence } from "framer-motion";
import { Link } from "wouter";
import { X, ArrowRight, Flame } from "lucide-react";

const STORAGE_KEY = "forge_announcement_dismissed_q2_2026";
const SLOTS_REMAINING = 2;

export default function AnnouncementBar() {
  const [visible, setVisible] = useState(false);

  useEffect(() => {
    const dismissed = sessionStorage.getItem(STORAGE_KEY);
    if (!dismissed) setVisible(true);
  }, []);

  const dismiss = () => {
    sessionStorage.setItem(STORAGE_KEY, "1");
    setVisible(false);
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
                {/* Left spacer (desktop only) */}
                <div className="hidden sm:block w-6" />

                {/* Content */}
                <div className="flex items-center gap-3 flex-1 justify-center min-w-0">
                  {/* Pulsing flame */}
                  <motion.div
                    animate={{ scale: [1, 1.15, 1] }}
                    transition={{ repeat: Infinity, duration: 1.5, ease: "easeInOut" }}
                    className="flex-shrink-0"
                  >
                    <Flame size={14} className="text-primary-foreground/90" />
                  </motion.div>

                  {/* Text */}
                  <p className="text-xs sm:text-sm font-semibold whitespace-nowrap overflow-hidden text-ellipsis">
                    <span className="hidden sm:inline">Only </span>
                    <span className="font-bold">{SLOTS_REMAINING} project slots</span>
                    <span className="hidden sm:inline"> remaining this quarter</span>
                    <span className="sm:hidden"> left Q2 2026</span>
                  </p>

                  {/* Dot separator */}
                  <span className="hidden sm:block w-1 h-1 rounded-full bg-primary-foreground/40 flex-shrink-0" />

                  {/* CTA */}
                  <Link
                    href="/contact"
                    onClick={dismiss}
                    className="hidden sm:flex items-center gap-1 text-xs font-bold underline underline-offset-2 hover:no-underline whitespace-nowrap flex-shrink-0"
                    data-testid="announcement-cta"
                  >
                    Claim yours before it's gone
                    <ArrowRight size={12} />
                  </Link>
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
