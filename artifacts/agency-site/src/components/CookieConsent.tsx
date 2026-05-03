import { useState, useEffect } from "react";
import { motion, AnimatePresence } from "framer-motion";
import { X } from "lucide-react";
import { Link } from "wouter";

const STORAGE_KEY = "forge-cookie-consent";

export default function CookieConsent() {
  const [visible, setVisible] = useState(false);

  useEffect(() => {
    const stored = localStorage.getItem(STORAGE_KEY);
    if (stored) return;
    const timer = setTimeout(() => setVisible(true), 2500);
    return () => clearTimeout(timer);
  }, []);

  const dismiss = (choice: string) => {
    localStorage.setItem(STORAGE_KEY, choice);
    setVisible(false);
  };

  return (
    <AnimatePresence>
      {visible && (
        <motion.div
          initial={{ opacity: 0, y: 24 }}
          animate={{ opacity: 1, y: 0 }}
          exit={{ opacity: 0, y: 24 }}
          transition={{ duration: 0.3, ease: [0.22, 1, 0.36, 1] as const }}
          className="fixed bottom-6 left-4 right-4 md:left-6 md:right-auto md:max-w-[340px] z-50"
        >
          <div className="bg-card border border-border rounded-2xl p-5 shadow-2xl">
            <div className="flex items-start justify-between gap-3 mb-3">
              <p className="text-sm font-semibold">We use cookies</p>
              <button
                onClick={() => dismiss("declined")}
                className="text-muted-foreground hover:text-foreground transition-colors flex-shrink-0 -mt-0.5"
                aria-label="Dismiss"
              >
                <X size={15} />
              </button>
            </div>
            <p className="text-xs text-muted-foreground leading-relaxed mb-4">
              We use essential cookies to keep the site working, and optional analytics to understand how visitors use it. No ad tracking — ever.{" "}
              <Link href="/privacy">
                <span className="text-primary hover:underline cursor-pointer">Privacy Policy →</span>
              </Link>
            </p>
            <div className="flex gap-2">
              <motion.button
                whileHover={{ scale: 1.02 }}
                whileTap={{ scale: 0.98 }}
                onClick={() => dismiss("accepted")}
                className="flex-1 px-3 py-2 rounded-lg bg-primary text-primary-foreground text-xs font-semibold"
              >
                Accept all
              </motion.button>
              <motion.button
                whileHover={{ scale: 1.02 }}
                whileTap={{ scale: 0.98 }}
                onClick={() => dismiss("declined")}
                className="flex-1 px-3 py-2 rounded-lg border border-border text-xs font-medium text-muted-foreground hover:text-foreground transition-colors"
              >
                Essentials only
              </motion.button>
            </div>
          </div>
        </motion.div>
      )}
    </AnimatePresence>
  );
}
