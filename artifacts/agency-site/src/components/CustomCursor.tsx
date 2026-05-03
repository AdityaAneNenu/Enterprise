import { useEffect, useRef, useState } from "react";
import { motion, useMotionValue, useSpring, AnimatePresence } from "framer-motion";

export default function CustomCursor() {
  const [visible, setVisible] = useState(false);
  const [clicking, setClicking] = useState(false);
  const [hoverState, setHoverState] = useState<"default" | "link" | "drag" | "text">("default");
  const [hoverLabel, setHoverLabel] = useState("");
  const isTouch = useRef(false);

  const dotX = useMotionValue(-200);
  const dotY = useMotionValue(-200);

  const ringX = useSpring(dotX, { stiffness: 160, damping: 22, mass: 0.5 });
  const ringY = useSpring(dotY, { stiffness: 160, damping: 22, mass: 0.5 });

  const spotX = useSpring(dotX, { stiffness: 50, damping: 18, mass: 1 });
  const spotY = useSpring(dotY, { stiffness: 50, damping: 18, mass: 1 });

  useEffect(() => {
    const onFirstTouch = () => { isTouch.current = true; };
    window.addEventListener("touchstart", onFirstTouch, { once: true });

    const onMove = (e: MouseEvent) => {
      if (isTouch.current) return;
      dotX.set(e.clientX);
      dotY.set(e.clientY);
      if (!visible) setVisible(true);

      const el = document.elementFromPoint(e.clientX, e.clientY) as HTMLElement | null;
      if (!el) { setHoverState("default"); return; }

      const cursor = el.closest("[data-cursor]") as HTMLElement | null;
      if (cursor) {
        const type = cursor.getAttribute("data-cursor") as "link" | "drag" | "text";
        setHoverState(type);
        setHoverLabel(cursor.getAttribute("data-cursor-label") ?? "");
        return;
      }

      const tag = el.tagName.toLowerCase();
      const isLink = tag === "a" || !!el.closest("a");
      const isButton = tag === "button" || !!el.closest("button");
      const isInput = ["input", "textarea", "select"].includes(tag);

      if (isInput) { setHoverState("text"); setHoverLabel(""); }
      else if (isLink || isButton) { setHoverState("link"); setHoverLabel(""); }
      else { setHoverState("default"); setHoverLabel(""); }
    };

    const onLeave = () => setVisible(false);
    const onEnter = () => { if (!isTouch.current) setVisible(true); };
    const onDown = () => setClicking(true);
    const onUp = () => setClicking(false);

    document.addEventListener("mousemove", onMove);
    document.addEventListener("mouseleave", onLeave);
    document.addEventListener("mouseenter", onEnter);
    document.addEventListener("mousedown", onDown);
    document.addEventListener("mouseup", onUp);

    return () => {
      document.removeEventListener("mousemove", onMove);
      document.removeEventListener("mouseleave", onLeave);
      document.removeEventListener("mouseenter", onEnter);
      document.removeEventListener("mousedown", onDown);
      document.removeEventListener("mouseup", onUp);
      window.removeEventListener("touchstart", onFirstTouch);
    };
  }, [dotX, dotY, visible]);

  if (typeof window !== "undefined" && window.matchMedia("(pointer: coarse)").matches) return null;

  const ringSize = hoverState === "link" ? 44 : hoverState === "drag" ? 60 : hoverState === "text" ? 24 : 32;
  const ringOpacity = hoverState === "link" ? 0.75 : 0.45;
  const dotSize = hoverState === "text" ? 1 : clicking ? 3 : 4;
  const showLabel = hoverState === "drag" && hoverLabel.length > 0;

  return (
    <>
      <style>{`
        @media (pointer: fine) {
          *, *::before, *::after { cursor: none !important; }
        }
      `}</style>

      <AnimatePresence>
        {visible && (
          <>
            {/* Soft spotlight that drifts behind the cursor */}
            <motion.div
              key="spotlight"
              initial={{ opacity: 0 }}
              animate={{ opacity: 1 }}
              exit={{ opacity: 0 }}
              style={{ x: spotX, y: spotY, translateX: "-50%", translateY: "-50%" }}
              className="fixed top-0 left-0 pointer-events-none z-[9990] w-[420px] h-[420px] rounded-full"
              aria-hidden
            >
              <div
                className="w-full h-full rounded-full"
                style={{
                  background:
                    "radial-gradient(circle at center, rgba(255,255,255,0.04) 0%, rgba(255,255,255,0.015) 40%, transparent 70%)",
                }}
              />
            </motion.div>

            {/* Trailing ring */}
            <motion.div
              key="ring"
              initial={{ opacity: 0, scale: 0.5 }}
              animate={{ opacity: ringOpacity, scale: clicking ? 0.78 : 1 }}
              exit={{ opacity: 0, scale: 0.5 }}
              style={{
                x: ringX,
                y: ringY,
                translateX: "-50%",
                translateY: "-50%",
                width: ringSize,
                height: ringSize,
              }}
              transition={{
                opacity: { duration: 0.2 },
                scale: { type: "spring", stiffness: 300, damping: 20 },
                width: { type: "spring", stiffness: 200, damping: 20 },
                height: { type: "spring", stiffness: 200, damping: 20 },
              }}
              className="fixed top-0 left-0 pointer-events-none z-[9997] rounded-full border border-foreground/50 flex items-center justify-center"
              aria-hidden
            >
              {showLabel && (
                <span className="text-[9px] font-bold text-foreground uppercase tracking-widest whitespace-nowrap">
                  {hoverLabel}
                </span>
              )}
            </motion.div>

            {/* Main dot */}
            <motion.div
              key="dot"
              initial={{ opacity: 0, scale: 0 }}
              animate={{ opacity: hoverState === "link" ? 0.5 : 1, scale: clicking ? 0.5 : 1 }}
              exit={{ opacity: 0, scale: 0 }}
              style={{
                x: dotX,
                y: dotY,
                translateX: "-50%",
                translateY: "-50%",
                width: dotSize,
                height: dotSize,
              }}
              transition={{
                scale: { type: "spring", stiffness: 400, damping: 20 },
                width: { duration: 0.15 },
                height: { duration: 0.15 },
              }}
              className="fixed top-0 left-0 pointer-events-none z-[9999] rounded-full bg-foreground"
              aria-hidden
            />
          </>
        )}
      </AnimatePresence>
    </>
  );
}
