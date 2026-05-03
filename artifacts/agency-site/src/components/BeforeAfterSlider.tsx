import { useRef, useState, useCallback, useEffect } from "react";
import { motion } from "framer-motion";
import { ArrowLeftRight } from "lucide-react";

interface BeforeAfterSliderProps {
  before: React.ReactNode;
  after: React.ReactNode;
  beforeLabel?: string;
  afterLabel?: string;
  height?: string;
  defaultPosition?: number;
}

export default function BeforeAfterSlider({
  before,
  after,
  beforeLabel = "Before",
  afterLabel = "After",
  height = "420px",
  defaultPosition = 0.5,
}: BeforeAfterSliderProps) {
  const containerRef = useRef<HTMLDivElement>(null);
  const [pos, setPos] = useState(defaultPosition);
  const [dragging, setDragging] = useState(false);
  const [hovered, setHovered] = useState(false);

  const updatePos = useCallback((clientX: number) => {
    if (!containerRef.current) return;
    const rect = containerRef.current.getBoundingClientRect();
    const raw = (clientX - rect.left) / rect.width;
    setPos(Math.max(0.04, Math.min(0.96, raw)));
  }, []);

  const onPointerDown = (e: React.PointerEvent) => {
    e.preventDefault();
    (e.target as HTMLElement).setPointerCapture(e.pointerId);
    setDragging(true);
    updatePos(e.clientX);
  };

  const onPointerMove = useCallback(
    (e: PointerEvent) => {
      if (!dragging) return;
      updatePos(e.clientX);
    },
    [dragging, updatePos]
  );

  const onPointerUp = useCallback(() => setDragging(false), []);

  useEffect(() => {
    window.addEventListener("pointermove", onPointerMove);
    window.addEventListener("pointerup", onPointerUp);
    return () => {
      window.removeEventListener("pointermove", onPointerMove);
      window.removeEventListener("pointerup", onPointerUp);
    };
  }, [onPointerMove, onPointerUp]);

  const pct = `${pos * 100}%`;

  return (
    <div
      ref={containerRef}
      style={{ height }}
      className="relative overflow-hidden rounded-2xl border border-border select-none"
      onMouseEnter={() => setHovered(true)}
      onMouseLeave={() => setHovered(false)}
      data-testid="before-after-slider"
      data-cursor="drag"
      data-cursor-label="Drag"
    >
      {/* AFTER — full width base layer */}
      <div className="absolute inset-0 w-full h-full overflow-hidden">
        {after}
      </div>

      {/* BEFORE — clipped to left of divider */}
      <div
        className="absolute inset-0 h-full overflow-hidden"
        style={{ width: pct }}
      >
        <div style={{ width: containerRef.current?.offsetWidth ?? "100%" }} className="h-full">
          {before}
        </div>
      </div>

      {/* Divider line */}
      <div
        className="absolute top-0 bottom-0 w-0.5 bg-white shadow-[0_0_12px_rgba(255,255,255,0.6)] z-10"
        style={{ left: pct, transform: "translateX(-50%)" }}
      />

      {/* Handle */}
      <div
        className="absolute top-1/2 z-20 -translate-y-1/2 -translate-x-1/2"
        style={{ left: pct }}
        onPointerDown={onPointerDown}
      >
        <motion.div
          animate={{ scale: dragging ? 1.15 : hovered ? 1.08 : 1 }}
          transition={{ type: "spring", stiffness: 400, damping: 25 }}
          className="w-11 h-11 rounded-full bg-white shadow-xl flex items-center justify-center cursor-col-resize"
        >
          <ArrowLeftRight size={18} className="text-gray-800" />
        </motion.div>
      </div>

      {/* BEFORE label */}
      <div className="absolute top-4 left-4 z-10 pointer-events-none">
        <span className="px-2.5 py-1 rounded-lg bg-black/50 backdrop-blur-sm text-white text-xs font-bold uppercase tracking-widest">
          {beforeLabel}
        </span>
      </div>

      {/* AFTER label */}
      <div className="absolute top-4 right-4 z-10 pointer-events-none">
        <span className="px-2.5 py-1 rounded-lg bg-primary/80 backdrop-blur-sm text-white text-xs font-bold uppercase tracking-widest">
          {afterLabel}
        </span>
      </div>

      {/* Drag hint — fades after interaction */}
      {pos === defaultPosition && !dragging && (
        <motion.div
          initial={{ opacity: 0 }}
          animate={{ opacity: hovered ? 0 : 0.7 }}
          className="absolute inset-0 z-10 flex items-end justify-center pb-5 pointer-events-none"
        >
          <span className="px-3 py-1.5 rounded-full bg-black/60 backdrop-blur-sm text-white/80 text-xs flex items-center gap-1.5">
            <ArrowLeftRight size={11} />
            Drag to compare
          </span>
        </motion.div>
      )}
    </div>
  );
}
