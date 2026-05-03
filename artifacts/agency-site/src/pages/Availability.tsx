import { useState, useEffect, useCallback } from "react";
import { Link } from "wouter";
import { motion, AnimatePresence } from "framer-motion";
import Seo from "@/components/Seo";
import { makeBreadcrumb } from "@/lib/seo-helpers";
import {
  ChevronLeft,
  ChevronRight,
  ArrowRight,
  Clock,
  Calendar,
  Users,
  CheckCircle2,
  AlertCircle,
  X,
} from "lucide-react";
import Footer from "@/components/Footer";
import { fadeUp, stagger } from "@/lib/motion";

// ─── Types & constants ────────────────────────────────────────────────────────

type SlotStatus = "available" | "booked" | "tentative" | "lunch" | "standup" | "offsite";

interface Slot {
  id: string;
  day: number; // 0=Mon … 4=Fri
  slotIndex: number; // 0 = 9:00, 1 = 9:30 …
  status: SlotStatus;
  label?: string;
}

const DAYS = ["Monday", "Tuesday", "Wednesday", "Thursday", "Friday"];
const DAYS_SHORT = ["Mon", "Tue", "Wed", "Thu", "Fri"];

// 9:00 → 17:30 in 30-min increments = 17 slots
const TIME_LABELS: string[] = [];
for (let h = 9; h <= 17; h++) {
  if (h < 17) {
    TIME_LABELS.push(`${h}:00`);
    TIME_LABELS.push(`${h}:30`);
  } else {
    TIME_LABELS.push("17:00");
    TIME_LABELS.push("17:30");
  }
}
const SLOT_COUNT = 18; // 9:00–17:30 inclusive (18 half-hours)

// ─── Deterministic mock data ──────────────────────────────────────────────────

function seeded(seed: number): number {
  const x = Math.sin(seed + 1) * 10000;
  return x - Math.floor(x);
}

function getWeekSeed(weekStart: Date): number {
  return Math.floor(weekStart.getTime() / (7 * 24 * 60 * 60 * 1000));
}

function generateWeekSlots(weekStart: Date): Slot[] {
  const weekSeed = getWeekSeed(weekStart);
  const slots: Slot[] = [];

  for (let day = 0; day < 5; day++) {
    // Track multi-slot "blocks" (consecutive booked)
    let blockRemaining = 0;
    let blockStatus: SlotStatus = "booked";

    for (let si = 0; si < SLOT_COUNT; si++) {
      const id = `${day}-${si}`;
      const timeLabel = TIME_LABELS[si];
      const hour = 9 + Math.floor(si / 2);

      // Fixed rules
      // Lunch: 12:30 (si=7) and 13:00 (si=8)
      if (si === 7 || si === 8) {
        slots.push({ id, day, slotIndex: si, status: "lunch", label: "Lunch" });
        blockRemaining = 0;
        continue;
      }
      // Monday standup: 9:00–9:30 (si 0,1)
      if (day === 0 && (si === 0 || si === 1)) {
        slots.push({ id, day, slotIndex: si, status: "standup", label: "Team Standup" });
        continue;
      }

      // Continuation of a multi-slot block
      if (blockRemaining > 0) {
        slots.push({ id, day, slotIndex: si, status: blockStatus });
        blockRemaining--;
        continue;
      }

      // After 5pm (si ≥ 16): tend to be free
      if (si >= 16) {
        const r = seeded(weekSeed * 10000 + day * 100 + si);
        const status: SlotStatus = r < 0.25 ? "booked" : "available";
        slots.push({ id, day, slotIndex: si, status });
        continue;
      }

      const r = seeded(weekSeed * 10000 + day * 100 + si);
      const r2 = seeded(weekSeed * 10000 + day * 100 + si + 500);

      let status: SlotStatus;
      if (r < 0.38) {
        // Start a booked block
        status = "booked";
        blockStatus = "booked";
        blockRemaining = r2 < 0.4 ? 1 : r2 < 0.7 ? 3 : 0; // 1hr, 2hr, or single
      } else if (r < 0.5) {
        status = "tentative";
      } else {
        status = "available";
      }

      // Friday afternoon offsite (after 3pm = si≥12) sometimes
      if (day === 4 && si >= 12 && seeded(weekSeed * 999 + si) < 0.35) {
        status = "offsite";
        blockStatus = "offsite";
        blockRemaining = 1;
      }

      slots.push({ id, day, slotIndex: si, status });
    }
  }
  return slots;
}

// ─── Helpers ──────────────────────────────────────────────────────────────────

function getMondayOfWeek(date: Date): Date {
  const d = new Date(date);
  const day = d.getDay(); // 0=Sun
  const diff = day === 0 ? -6 : 1 - day;
  d.setDate(d.getDate() + diff);
  d.setHours(0, 0, 0, 0);
  return d;
}

function formatWeekRange(monday: Date): string {
  const friday = new Date(monday);
  friday.setDate(monday.getDate() + 4);
  const opts: Intl.DateTimeFormatOptions = { month: "short", day: "numeric" };
  return `${monday.toLocaleDateString("en-US", opts)} – ${friday.toLocaleDateString("en-US", { ...opts, year: "numeric" })}`;
}

function formatDate(monday: Date, dayOffset: number): string {
  const d = new Date(monday);
  d.setDate(monday.getDate() + dayOffset);
  return d.getDate().toString();
}

function isToday(monday: Date, dayOffset: number): boolean {
  const d = new Date(monday);
  d.setDate(monday.getDate() + dayOffset);
  const today = new Date();
  return d.toDateString() === today.toDateString();
}

function isPast(monday: Date, dayOffset: number): boolean {
  const d = new Date(monday);
  d.setDate(monday.getDate() + dayOffset);
  d.setHours(23, 59, 59, 999);
  return d < new Date();
}

// ─── Status config ────────────────────────────────────────────────────────────

const STATUS_CONFIG: Record<SlotStatus, { bg: string; text: string; label: string; clickable: boolean }> = {
  available: {
    bg: "bg-foreground/60/15 hover:bg-foreground/60/30 border border-emerald-500/30 hover:border-emerald-500/60 cursor-pointer",
    text: "text-foreground/80",
    label: "Available",
    clickable: true,
  },
  booked: {
    bg: "bg-white/[0.03] border border-white/5",
    text: "text-white/15",
    label: "Booked",
    clickable: false,
  },
  tentative: {
    bg: "bg-zinc-500/10 border border-zinc-500/20",
    text: "text-zinc-400/60",
    label: "Tentative",
    clickable: false,
  },
  lunch: {
    bg: "bg-white/[0.05] border border-white/8",
    text: "text-white/25",
    label: "Lunch",
    clickable: false,
  },
  standup: {
    bg: "bg-zinc-500/10 border border-zinc-500/20",
    text: "text-zinc-400/60",
    label: "Standup",
    clickable: false,
  },
  offsite: {
    bg: "bg-zinc-500/10 border border-zinc-500/20",
    text: "text-zinc-400/60",
    label: "Team Offsite",
    clickable: false,
  },
};

// ─── Project start months ─────────────────────────────────────────────────────

function getProjectStartData() {
  const today = new Date();
  const months = [];
  for (let i = 0; i < 4; i++) {
    const d = new Date(today.getFullYear(), today.getMonth() + i, 1);
    const monthName = d.toLocaleDateString("en-US", { month: "long", year: "numeric" });
    // Seed availability by month offset
    const r = seeded(d.getMonth() * 17 + d.getFullYear());
    const slots = i === 0 ? 0 : i === 1 ? Math.floor(r * 2) : Math.floor(r * 3 + 1);
    months.push({ label: monthName, slots, isFirst: i === 0 });
  }
  return months;
}

// ─── Slot booking panel ────────────────────────────────────────────────────────

function BookingPanel({
  slot,
  monday,
  onClose,
}: {
  slot: Slot;
  monday: Date;
  onClose: () => void;
}) {
  const day = new Date(monday);
  day.setDate(monday.getDate() + slot.day);
  const dateStr = day.toLocaleDateString("en-US", { weekday: "long", month: "long", day: "numeric" });
  const timeStr = TIME_LABELS[slot.slotIndex];
  const endStr = TIME_LABELS[Math.min(slot.slotIndex + 2, SLOT_COUNT - 1)]; // default 1hr

  return (
    <motion.div
      initial={{ opacity: 0, y: 16, scale: 0.97 }}
      animate={{ opacity: 1, y: 0, scale: 1 }}
      exit={{ opacity: 0, y: 12, scale: 0.97 }}
      transition={{ type: "spring", stiffness: 340, damping: 28 }}
      className="fixed bottom-4 right-4 z-50 w-80 max-w-[calc(100vw-2rem)] rounded-2xl bg-[#141420] border border-emerald-500/30 shadow-2xl shadow-emerald-500/10 p-6"
    >
      <div className="flex items-start justify-between mb-4">
        <div className="flex items-center gap-2">
          <CheckCircle2 size={18} className="text-foreground/80 flex-shrink-0" />
          <span className="font-semibold text-sm">Slot selected</span>
        </div>
        <button onClick={onClose} className="text-white/30 hover:text-white/70 transition-colors">
          <X size={16} />
        </button>
      </div>

      <div className="rounded-xl bg-foreground/60/10 border border-emerald-500/20 p-4 mb-4">
        <p className="text-xs text-foreground/80/70 mb-1">Discovery call</p>
        <p className="font-semibold text-sm mb-0.5">{dateStr}</p>
        <p className="text-sm text-muted-foreground">
          {timeStr} – {endStr}{" "}
          <span className="text-xs text-white/30">(your timezone)</span>
        </p>
      </div>

      <p className="text-xs text-muted-foreground mb-4 leading-relaxed">
        This slot is available. Fill in your details and we'll confirm within 2 hours.
      </p>

      <Link href="/contact">
        <motion.button
          whileHover={{ scale: 1.02 }}
          whileTap={{ scale: 0.97 }}
          onClick={onClose}
          className="w-full flex items-center justify-center gap-2 py-2.5 rounded-xl bg-foreground/60 text-black font-bold text-sm shadow-lg shadow-emerald-500/25"
        >
          Request this slot
          <ArrowRight size={14} />
        </motion.button>
      </Link>
    </motion.div>
  );
}

// ─── Page ─────────────────────────────────────────────────────────────────────

export default function Availability() {
  const [currentWeek, setCurrentWeek] = useState<Date>(() => getMondayOfWeek(new Date()));
  const [selectedSlot, setSelectedSlot] = useState<Slot | null>(null);
  const [liveTime, setLiveTime] = useState(new Date());
  const [hoverSlot, setHoverSlot] = useState<string | null>(null);

  const slots = generateWeekSlots(currentWeek);
  const projectMonths = getProjectStartData();

  // Live clock ticker
  useEffect(() => {
    const id = setInterval(() => setLiveTime(new Date()), 30000);
    return () => clearInterval(id);
  }, []);

  const prevWeek = useCallback(() => {
    setCurrentWeek((w) => {
      const d = new Date(w);
      d.setDate(d.getDate() - 7);
      return d;
    });
    setSelectedSlot(null);
  }, []);

  const nextWeek = useCallback(() => {
    setCurrentWeek((w) => {
      const d = new Date(w);
      d.setDate(d.getDate() + 7);
      return d;
    });
    setSelectedSlot(null);
  }, []);

  const goToday = useCallback(() => {
    setCurrentWeek(getMondayOfWeek(new Date()));
    setSelectedSlot(null);
  }, []);

  const availableCount = slots.filter((s) => s.status === "available").length;
  const isCurrentWeek = getMondayOfWeek(new Date()).toDateString() === currentWeek.toDateString();

  const slotsByDayAndIndex = new Map<string, Slot>();
  slots.forEach((s) => slotsByDayAndIndex.set(`${s.day}-${s.slotIndex}`, s));

  return (
    <div className="min-h-screen bg-background">
      <Seo
        title="Check Availability"
        description="See Forge Studio's current project availability and book a free 30-minute discovery call. We run 3–4 concurrent projects — check if we have capacity for yours."
        path="/availability"
        jsonLd={makeBreadcrumb([{ name: "Availability", href: "/availability" }])}
      />

      {/* ── Hero ── */}
      <section className="pt-32 pb-10 relative overflow-hidden">
        <div className="absolute inset-0 -z-10">
          <div className="absolute top-0 left-1/3 w-[500px] h-[300px] bg-foreground/60/5 blur-[100px] rounded-full" />
          <div className="absolute top-0 right-1/4 w-[400px] h-[300px] bg-primary/5 blur-[120px] rounded-full" />
        </div>
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <motion.div initial="hidden" animate="visible" variants={stagger} className="flex flex-col md:flex-row md:items-end justify-between gap-6">
            <div>
              <motion.span variants={fadeUp} className="inline-block text-xs font-semibold uppercase tracking-widest text-primary mb-4">
                Availability
              </motion.span>
              <motion.h1 variants={fadeUp} className="font-serif text-4xl md:text-5xl font-bold leading-tight mb-3">
                When can we talk?
              </motion.h1>
              <motion.p variants={fadeUp} className="text-muted-foreground max-w-xl">
                Browse open slots for a 30-min discovery call. Select one and we'll confirm within 2 hours.
              </motion.p>
            </div>

            {/* Live indicator */}
            <motion.div variants={fadeUp} className="flex items-center gap-3 shrink-0">
              <div className="flex items-center gap-2 px-3 py-2 rounded-xl bg-foreground/60/10 border border-emerald-500/20">
                <span className="relative flex h-2 w-2">
                  <span className="animate-ping absolute inline-flex h-full w-full rounded-full bg-foreground/60 opacity-75" />
                  <span className="relative inline-flex rounded-full h-2 w-2 bg-foreground/80" />
                </span>
                <span className="text-xs font-semibold text-foreground/80">Live</span>
              </div>
              <span className="text-xs text-muted-foreground">
                Updated {liveTime.toLocaleTimeString("en-US", { hour: "2-digit", minute: "2-digit" })}
              </span>
            </motion.div>
          </motion.div>
        </div>
      </section>

      {/* ── Main grid ── */}
      <section className="pb-20">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="grid grid-cols-1 xl:grid-cols-[1fr_280px] gap-8 items-start">

            {/* Calendar */}
            <div>
              {/* Week nav */}
              <motion.div
                initial={{ opacity: 0, y: 16 }}
                animate={{ opacity: 1, y: 0 }}
                className="flex items-center justify-between mb-5"
              >
                <div className="flex items-center gap-3">
                  <button
                    onClick={prevWeek}
                    className="w-9 h-9 rounded-xl border border-border flex items-center justify-center hover:bg-secondary hover:border-primary/30 transition-all text-muted-foreground hover:text-foreground"
                    data-cursor="link"
                  >
                    <ChevronLeft size={16} />
                  </button>
                  <div>
                    <span className="font-semibold text-sm">{formatWeekRange(currentWeek)}</span>
                    {isCurrentWeek && (
                      <span className="ml-2 text-[10px] text-primary font-semibold uppercase tracking-wider">
                        This week
                      </span>
                    )}
                  </div>
                  <button
                    onClick={nextWeek}
                    className="w-9 h-9 rounded-xl border border-border flex items-center justify-center hover:bg-secondary hover:border-primary/30 transition-all text-muted-foreground hover:text-foreground"
                    data-cursor="link"
                  >
                    <ChevronRight size={16} />
                  </button>
                </div>
                <div className="flex items-center gap-3">
                  {!isCurrentWeek && (
                    <button
                      onClick={goToday}
                      className="text-xs font-semibold text-primary hover:underline"
                      data-cursor="link"
                    >
                      Back to today
                    </button>
                  )}
                  {/* Legend */}
                  <div className="hidden sm:flex items-center gap-3 text-[10px] text-muted-foreground">
                    <div className="flex items-center gap-1.5">
                      <div className="w-2.5 h-2.5 rounded-sm bg-foreground/60/30 border border-emerald-500/50" />
                      Available
                    </div>
                    <div className="flex items-center gap-1.5">
                      <div className="w-2.5 h-2.5 rounded-sm bg-zinc-500/20 border border-zinc-500/30" />
                      Tentative
                    </div>
                    <div className="flex items-center gap-1.5">
                      <div className="w-2.5 h-2.5 rounded-sm bg-white/5 border border-white/10" />
                      Booked
                    </div>
                  </div>
                </div>
              </motion.div>

              {/* Grid */}
              <motion.div
                initial={{ opacity: 0, y: 20 }}
                animate={{ opacity: 1, y: 0 }}
                transition={{ delay: 0.1 }}
                className="rounded-2xl border border-border overflow-hidden bg-card"
              >
                {/* Day headers */}
                <div className="grid grid-cols-[60px_repeat(5,1fr)] border-b border-border bg-secondary/30">
                  <div className="p-3" />
                  {DAYS_SHORT.map((d, i) => (
                    <div
                      key={d}
                      className={`p-3 text-center border-l border-border ${
                        isToday(currentWeek, i) ? "bg-primary/10" : ""
                      }`}
                    >
                      <p className={`text-[10px] font-semibold uppercase tracking-wider mb-0.5 ${isToday(currentWeek, i) ? "text-primary" : "text-muted-foreground"}`}>
                        {d}
                      </p>
                      <p className={`text-lg font-bold leading-none ${isToday(currentWeek, i) ? "text-primary" : isPast(currentWeek, i) ? "text-muted-foreground/40" : "text-foreground"}`}>
                        {formatDate(currentWeek, i)}
                      </p>
                    </div>
                  ))}
                </div>

                {/* Time rows */}
                <div className="max-h-[520px] overflow-y-auto">
                  {Array.from({ length: SLOT_COUNT }).map((_, si) => (
                    <div
                      key={si}
                      className={`grid grid-cols-[60px_repeat(5,1fr)] ${si < SLOT_COUNT - 1 ? "border-b border-border/50" : ""}`}
                    >
                      {/* Time label */}
                      <div className="flex items-center justify-end pr-3 py-1">
                        <span className="text-[10px] text-muted-foreground/50 font-mono">
                          {si % 2 === 0 ? TIME_LABELS[si] : ""}
                        </span>
                      </div>

                      {/* Day cells */}
                      {DAYS.map((_, di) => {
                        const slot = slotsByDayAndIndex.get(`${di}-${si}`);
                        if (!slot) return <div key={di} className="border-l border-border/50 h-8" />;

                        const cfg = STATUS_CONFIG[slot.status];
                        const isSelected = selectedSlot?.id === slot.id;
                        const isHovered = hoverSlot === slot.id;
                        const pastDay = isPast(currentWeek, di);
                        const grayed = pastDay && slot.status !== "available";

                        return (
                          <div
                            key={di}
                            className={`
                              border-l border-border/50 h-8 px-1 flex items-center
                              ${isToday(currentWeek, di) ? "bg-primary/5" : ""}
                              ${grayed ? "opacity-30" : ""}
                            `}
                          >
                            <motion.div
                              whileHover={cfg.clickable && !pastDay ? { scale: 1.03 } : {}}
                              whileTap={cfg.clickable && !pastDay ? { scale: 0.97 } : {}}
                              onClick={() => {
                                if (!cfg.clickable || pastDay) return;
                                setSelectedSlot(isSelected ? null : slot);
                              }}
                              onMouseEnter={() => cfg.clickable && setHoverSlot(slot.id)}
                              onMouseLeave={() => setHoverSlot(null)}
                              className={`
                                w-full h-6 rounded-md text-[9px] font-semibold flex items-center justify-center transition-all
                                ${cfg.bg}
                                ${isSelected ? "ring-2 ring-emerald-400 ring-offset-1 ring-offset-card !bg-foreground/60/25" : ""}
                                ${slot.status === "available" && !pastDay ? "data-cursor-link" : ""}
                              `}
                              data-cursor={cfg.clickable && !pastDay ? "link" : undefined}
                            >
                              {slot.status === "available" && (isHovered || isSelected) ? (
                                <span className="text-foreground/60">Select</span>
                              ) : slot.label ? (
                                <span className={cfg.text}>{slot.label}</span>
                              ) : slot.status === "tentative" ? (
                                <span className={cfg.text}>—</span>
                              ) : null}
                            </motion.div>
                          </div>
                        );
                      })}
                    </div>
                  ))}
                </div>
              </motion.div>

              {/* Mobile legend */}
              <div className="flex sm:hidden items-center gap-4 mt-3 text-[10px] text-muted-foreground">
                <div className="flex items-center gap-1.5"><div className="w-2.5 h-2.5 rounded-sm bg-foreground/60/30 border border-emerald-500/50" />Available</div>
                <div className="flex items-center gap-1.5"><div className="w-2.5 h-2.5 rounded-sm bg-zinc-500/20 border border-zinc-500/30" />Tentative</div>
                <div className="flex items-center gap-1.5"><div className="w-2.5 h-2.5 rounded-sm bg-white/5 border border-white/10" />Booked</div>
              </div>
            </div>

            {/* Sidebar */}
            <motion.div
              initial={{ opacity: 0, x: 20 }}
              animate={{ opacity: 1, x: 0 }}
              transition={{ delay: 0.15 }}
              className="space-y-5"
            >
              {/* This week summary */}
              <div className="rounded-2xl border border-border bg-card p-5">
                <h3 className="font-semibold text-sm mb-4 flex items-center gap-2">
                  <Clock size={14} className="text-primary" />
                  This week
                </h3>
                <div className="space-y-3">
                  <div className="flex items-center justify-between">
                    <span className="text-sm text-muted-foreground">Open slots</span>
                    <span className={`text-sm font-bold ${availableCount <= 5 ? "text-foreground/50" : availableCount <= 10 ? "text-zinc-400" : "text-foreground/80"}`}>
                      {availableCount} slots
                    </span>
                  </div>
                  {availableCount <= 8 && (
                    <div className="flex items-start gap-2 p-3 rounded-xl bg-zinc-500/10 border border-zinc-500/20">
                      <AlertCircle size={13} className="text-zinc-400 flex-shrink-0 mt-0.5" />
                      <p className="text-[11px] text-zinc-400/90 leading-relaxed">
                        {availableCount <= 3
                          ? "Almost fully booked — only a few slots remain this week."
                          : "Filling up fast. Book early to secure your preferred time."}
                      </p>
                    </div>
                  )}
                  {/* Progress bar */}
                  <div>
                    <div className="flex justify-between text-[10px] text-muted-foreground mb-1.5">
                      <span>Capacity used</span>
                      <span>{Math.round(((55 - availableCount) / 55) * 100)}%</span>
                    </div>
                    <div className="h-1.5 w-full bg-white/5 rounded-full overflow-hidden">
                      <motion.div
                        initial={{ width: 0 }}
                        animate={{ width: `${((55 - availableCount) / 55) * 100}%` }}
                        transition={{ duration: 0.8, ease: "easeOut" as const }}
                        className={`h-full rounded-full ${
                          availableCount <= 5 ? "bg-foreground/40" : availableCount <= 10 ? "bg-zinc-500" : "bg-foreground/60"
                        }`}
                      />
                    </div>
                  </div>
                </div>
              </div>

              {/* Project start */}
              <div className="rounded-2xl border border-border bg-card p-5">
                <h3 className="font-semibold text-sm mb-4 flex items-center gap-2">
                  <Calendar size={14} className="text-primary" />
                  Project start availability
                </h3>
                <div className="space-y-3">
                  {projectMonths.map((m, i) => (
                    <div key={m.label} className="flex items-center justify-between">
                      <span className="text-sm text-muted-foreground">{m.label}</span>
                      {m.slots === 0 ? (
                        <span className="text-xs font-semibold text-white/20 bg-white/5 px-2 py-0.5 rounded-full">Full</span>
                      ) : (
                        <span className={`text-xs font-bold px-2 py-0.5 rounded-full ${
                          i === 1 ? "bg-zinc-500/20 text-zinc-400" : "bg-foreground/60/15 text-foreground/80"
                        }`}>
                          {m.slots} {m.slots === 1 ? "slot" : "slots"}
                        </span>
                      )}
                    </div>
                  ))}
                </div>
                <p className="text-[11px] text-muted-foreground/60 mt-4 leading-relaxed">
                  Project slots reflect our current pipeline. Subject to change after discovery calls.
                </p>
              </div>

              {/* Team capacity */}
              <div className="rounded-2xl border border-border bg-card p-5">
                <h3 className="font-semibold text-sm mb-4 flex items-center gap-2">
                  <Users size={14} className="text-primary" />
                  Team capacity
                </h3>
                <div className="space-y-3">
                  {[
                    { name: "Engineering", used: 5, total: 6 },
                    { name: "Design", used: 2, total: 3 },
                    { name: "Mobile", used: 1, total: 2 },
                    { name: "Strategy", used: 1, total: 2 },
                  ].map((t) => (
                    <div key={t.name}>
                      <div className="flex justify-between text-xs mb-1">
                        <span className="text-muted-foreground">{t.name}</span>
                        <span className="text-white/50 font-mono">{t.used}/{t.total}</span>
                      </div>
                      <div className="flex gap-1">
                        {Array.from({ length: t.total }).map((_, i) => (
                          <div
                            key={i}
                            className={`h-1.5 flex-1 rounded-full ${
                              i < t.used ? "bg-primary/70" : "bg-white/8"
                            }`}
                          />
                        ))}
                      </div>
                    </div>
                  ))}
                </div>
              </div>

              {/* CTA */}
              <div className="rounded-2xl border border-primary/20 bg-primary/5 p-5">
                <p className="text-sm font-semibold mb-1.5">Prefer email?</p>
                <p className="text-xs text-muted-foreground mb-4 leading-relaxed">
                  Drop us a message and we'll find a time that works for both sides.
                </p>
                <Link href="/contact">
                  <motion.button
                    whileHover={{ scale: 1.03 }}
                    whileTap={{ scale: 0.97 }}
                    className="w-full flex items-center justify-center gap-2 py-2.5 rounded-xl bg-primary text-primary-foreground font-semibold text-sm"
                    data-cursor="link"
                  >
                    Contact us
                    <ArrowRight size={13} />
                  </motion.button>
                </Link>
              </div>
            </motion.div>
          </div>
        </div>
      </section>

      {/* ── How it works ── */}
      <section className="py-16 border-t border-border bg-secondary/20">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <motion.div
            initial="hidden"
            whileInView="visible"
            viewport={{ once: true }}
            variants={stagger}
            className="grid grid-cols-1 md:grid-cols-3 gap-8 max-w-3xl mx-auto text-center"
          >
            {[
              { step: "01", icon: Calendar, title: "Pick a slot", desc: "Choose any green cell on the calendar. Slots are 30-minute discovery calls." },
              { step: "02", icon: CheckCircle2, title: "Send your details", desc: "Tell us about your project and ideal start date. We'll confirm within 2 hours." },
              { step: "03", icon: Users, title: "Meet the team", desc: "A senior engineer and a strategist join every discovery call — no sales reps." },
            ].map((item) => (
              <motion.div key={item.step} variants={fadeUp} className="flex flex-col items-center">
                <div className="w-11 h-11 rounded-xl bg-primary/10 flex items-center justify-center mb-4">
                  <item.icon size={18} className="text-primary" />
                </div>
                <div className="text-[10px] font-bold text-primary uppercase tracking-widest mb-1.5">{item.step}</div>
                <h3 className="font-serif font-bold text-lg mb-2">{item.title}</h3>
                <p className="text-sm text-muted-foreground leading-relaxed">{item.desc}</p>
              </motion.div>
            ))}
          </motion.div>
        </div>
      </section>

      {/* Can't find a slot */}
      <section className="py-16 bg-secondary/20 border-t border-border">
        <div className="max-w-3xl mx-auto px-4 sm:px-6 lg:px-8 text-center">
          <motion.div initial="hidden" whileInView="visible" viewport={{ once: true }} variants={stagger}>
            <motion.h2 variants={fadeUp} className="font-serif text-2xl font-bold mb-3">
              Can't find a slot that works?
            </motion.h2>
            <motion.p variants={fadeUp} className="text-muted-foreground mb-7 max-w-md mx-auto text-sm leading-relaxed">
              We're flexible. Drop us a message with your timezone and preferred times — we'll find something that fits, including early mornings and after-hours for different time zones.
            </motion.p>
            <motion.div variants={fadeUp} className="flex flex-col sm:flex-row gap-3 justify-center">
              <Link href="/contact">
                <motion.button
                  whileHover={{ scale: 1.03, y: -1 }}
                  whileTap={{ scale: 0.97 }}
                  className="flex items-center gap-2 px-6 py-3 rounded-xl bg-primary text-primary-foreground font-semibold text-sm"
                >
                  Send us your availability
                  <ArrowRight size={15} />
                </motion.button>
              </Link>
              <a href="mailto:hello@forgestudio.io">
                <motion.button
                  whileHover={{ scale: 1.03 }}
                  whileTap={{ scale: 0.97 }}
                  className="flex items-center gap-2 px-6 py-3 rounded-xl border border-border font-semibold text-sm hover:bg-secondary transition-colors"
                >
                  hello@forgestudio.io
                </motion.button>
              </a>
            </motion.div>
          </motion.div>
        </div>
      </section>

      <Footer />

      {/* Slot booking panel */}
      <AnimatePresence>
        {selectedSlot && (
          <BookingPanel
            slot={selectedSlot}
            monday={currentWeek}
            onClose={() => setSelectedSlot(null)}
          />
        )}
      </AnimatePresence>
    </div>
  );
}
