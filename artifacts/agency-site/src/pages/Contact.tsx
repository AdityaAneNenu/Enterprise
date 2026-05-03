import { useState } from "react";
import { motion, AnimatePresence } from "framer-motion";
import { useForm } from "react-hook-form";
import { zodResolver } from "@hookform/resolvers/zod";
import { z } from "zod";
import { CheckCircle2, ArrowRight, ArrowLeft, Calendar, Clock, Mail, Phone, MapPin } from "lucide-react";
import Footer from "@/components/Footer";
import VisitorCounter from "@/components/VisitorCounter";
import Seo from "@/components/Seo";
import { makeBreadcrumb } from "@/lib/seo-helpers";

import { fadeUp, stagger } from "@/lib/motion";

// ─── Project Estimator ───────────────────────────────────────────────────────

const projectTypes = [
  { id: "website", label: "Website", desc: "Marketing, portfolio, or informational site" },
  { id: "webapp", label: "Web App", desc: "Full-stack application with user accounts" },
  { id: "mobile", label: "Mobile App", desc: "iOS and/or Android application" },
  { id: "custom", label: "Custom Software", desc: "API, backend system, or platform" },
];

const pageRanges = [
  { id: "1-5", label: "1 – 5", desc: "Small scope" },
  { id: "6-15", label: "6 – 15", desc: "Medium scope" },
  { id: "16-30", label: "16 – 30", desc: "Large scope" },
  { id: "30+", label: "30+", desc: "Enterprise scope" },
];

const featuresList = [
  { id: "auth", label: "Login / Auth" },
  { id: "payments", label: "Payment Processing" },
  { id: "admin", label: "Admin Dashboard" },
  { id: "api", label: "API Integration" },
  { id: "cms", label: "Content Management" },
  { id: "analytics", label: "Analytics" },
];

const budgetRanges = [
  { id: "5-15k", label: "₹4L – ₹12.5L", desc: "Focused MVP" },
  { id: "15-50k", label: "₹12.5L – ₹42L", desc: "Full-featured product" },
  { id: "50-150k", label: "₹42L – ₹1.25Cr", desc: "Complex platform" },
  { id: "150k+", label: "₹1.25Cr+", desc: "Enterprise build" },
];

const estimateMap: Record<string, { cost: string; timeline: string }> = {
  "5-15k": { cost: "₹6.5L – ₹11.5L", timeline: "4 – 6 weeks" },
  "15-50k": { cost: "₹15L – ₹37L", timeline: "8 – 14 weeks" },
  "50-150k": { cost: "₹46L – ₹1.16Cr", timeline: "16 – 28 weeks" },
  "150k+": { cost: "₹1.25Cr+", timeline: "6+ months" },
};

type EstimatorData = {
  projectType: string;
  pages: string;
  features: string[];
  budget: string;
};

function SelectionCard({
  selected,
  onClick,
  children,
  testId,
}: {
  selected: boolean;
  onClick: () => void;
  children: React.ReactNode;
  testId?: string;
}) {
  return (
    <motion.button
      whileHover={{ scale: 1.02 }}
      whileTap={{ scale: 0.98 }}
      onClick={onClick}
      data-testid={testId}
      className={`w-full text-left p-4 rounded-xl border-2 transition-all ${
        selected
          ? "border-primary bg-primary/10 text-foreground"
          : "border-border bg-card hover:border-primary/40"
      }`}
    >
      {children}
    </motion.button>
  );
}

function ProjectEstimator() {
  const [step, setStep] = useState(1);
  const [data, setData] = useState<EstimatorData>({
    projectType: "",
    pages: "",
    features: [],
    budget: "",
  });
  const [done, setDone] = useState(false);

  const totalSteps = 4;

  const toggleFeature = (id: string) => {
    setData((prev) => ({
      ...prev,
      features: prev.features.includes(id)
        ? prev.features.filter((f) => f !== id)
        : [...prev.features, id],
    }));
  };

  const canProceed = () => {
    if (step === 1) return !!data.projectType;
    if (step === 2) return !!data.pages;
    if (step === 3) return true;
    if (step === 4) return !!data.budget;
    return false;
  };

  const estimate = data.budget ? estimateMap[data.budget] : null;

  const slideVariants = {
    enter: { opacity: 0, x: 40 },
    center: { opacity: 1, x: 0 },
    exit: { opacity: 0, x: -40 },
  };

  if (done && estimate) {
    return (
      <motion.div
        initial={{ opacity: 0, scale: 0.95 }}
        animate={{ opacity: 1, scale: 1 }}
        className="text-center py-8"
        data-testid="estimator-result"
      >
        <div className="w-16 h-16 rounded-full bg-primary/20 flex items-center justify-center mx-auto mb-6">
          <CheckCircle2 size={32} className="text-primary" />
        </div>
        <h3 className="font-serif text-2xl font-bold mb-2">Your Estimate</h3>
        <p className="text-muted-foreground mb-8">Based on your inputs, here's a rough ballpark:</p>

        <div className="grid grid-cols-2 gap-4 mb-8">
          <div className="p-5 rounded-xl bg-secondary border border-border">
            <p className="text-xs text-muted-foreground uppercase tracking-widest mb-2">Estimated Cost</p>
            <p className="font-serif text-2xl font-bold text-primary">{estimate.cost}</p>
          </div>
          <div className="p-5 rounded-xl bg-secondary border border-border">
            <p className="text-xs text-muted-foreground uppercase tracking-widest mb-2">Timeline</p>
            <p className="font-serif text-2xl font-bold text-primary">{estimate.timeline}</p>
          </div>
        </div>

        <p className="text-xs text-muted-foreground mb-6">
          This is a rough estimate. Book a free discovery call for an accurate proposal.
        </p>

        <div className="flex flex-col sm:flex-row gap-3 justify-center">
          <motion.a
            href="#scheduler"
            whileHover={{ scale: 1.03, y: -1 }}
            whileTap={{ scale: 0.97 }}
            className="flex items-center justify-center gap-2 px-6 py-3 rounded-xl bg-primary text-primary-foreground font-semibold"
            data-testid="button-book-call"
          >
            Book a Call
            <ArrowRight size={16} />
          </motion.a>
          <motion.button
            whileHover={{ scale: 1.03 }}
            whileTap={{ scale: 0.97 }}
            onClick={() => { setStep(1); setDone(false); setData({ projectType: "", pages: "", features: [], budget: "" }); }}
            className="px-6 py-3 rounded-xl border border-border font-semibold text-sm hover:bg-secondary transition-colors"
            data-testid="button-restart-estimator"
          >
            Start Over
          </motion.button>
        </div>
      </motion.div>
    );
  }

  return (
    <div>
      {/* Progress */}
      <div className="flex items-center gap-2 mb-8">
        {Array.from({ length: totalSteps }).map((_, i) => (
          <div key={i} className="flex-1">
            <div className={`h-1.5 rounded-full transition-all duration-500 ${i + 1 <= step ? "bg-primary" : "bg-secondary"}`} />
          </div>
        ))}
      </div>

      <AnimatePresence mode="wait">
        <motion.div
          key={step}
          variants={slideVariants}
          initial="enter"
          animate="center"
          exit="exit"
          transition={{ duration: 0.25 }}
        >
          {step === 1 && (
            <div>
              <h3 className="font-serif text-xl font-bold mb-1">What are you building?</h3>
              <p className="text-muted-foreground text-sm mb-6">Step 1 of 4</p>
              <div className="grid grid-cols-1 sm:grid-cols-2 gap-3">
                {projectTypes.map((pt) => (
                  <SelectionCard
                    key={pt.id}
                    selected={data.projectType === pt.id}
                    onClick={() => setData((d) => ({ ...d, projectType: pt.id }))}
                    testId={`select-type-${pt.id}`}
                  >
                    <p className="font-semibold">{pt.label}</p>
                    <p className="text-xs text-muted-foreground mt-1">{pt.desc}</p>
                  </SelectionCard>
                ))}
              </div>
            </div>
          )}

          {step === 2 && (
            <div>
              <h3 className="font-serif text-xl font-bold mb-1">How many pages or screens?</h3>
              <p className="text-muted-foreground text-sm mb-6">Step 2 of 4</p>
              <div className="grid grid-cols-2 gap-3">
                {pageRanges.map((pr) => (
                  <SelectionCard
                    key={pr.id}
                    selected={data.pages === pr.id}
                    onClick={() => setData((d) => ({ ...d, pages: pr.id }))}
                    testId={`select-pages-${pr.id}`}
                  >
                    <p className="font-semibold text-lg">{pr.label}</p>
                    <p className="text-xs text-muted-foreground">{pr.desc}</p>
                  </SelectionCard>
                ))}
              </div>
            </div>
          )}

          {step === 3 && (
            <div>
              <h3 className="font-serif text-xl font-bold mb-1">Which features do you need?</h3>
              <p className="text-muted-foreground text-sm mb-6">Step 3 of 4 — Select all that apply</p>
              <div className="grid grid-cols-1 sm:grid-cols-2 gap-3">
                {featuresList.map((f) => (
                  <SelectionCard
                    key={f.id}
                    selected={data.features.includes(f.id)}
                    onClick={() => toggleFeature(f.id)}
                    testId={`select-feature-${f.id}`}
                  >
                    <div className="flex items-center gap-3">
                      <div className={`w-4 h-4 rounded border-2 flex items-center justify-center flex-shrink-0 transition-colors ${data.features.includes(f.id) ? "border-primary bg-primary" : "border-border"}`}>
                        {data.features.includes(f.id) && <CheckCircle2 size={10} className="text-primary-foreground" />}
                      </div>
                      <span className="font-medium text-sm">{f.label}</span>
                    </div>
                  </SelectionCard>
                ))}
              </div>
            </div>
          )}

          {step === 4 && (
            <div>
              <h3 className="font-serif text-xl font-bold mb-1">What's your budget range?</h3>
              <p className="text-muted-foreground text-sm mb-6">Step 4 of 4</p>
              <div className="grid grid-cols-1 sm:grid-cols-2 gap-3">
                {budgetRanges.map((br) => (
                  <SelectionCard
                    key={br.id}
                    selected={data.budget === br.id}
                    onClick={() => setData((d) => ({ ...d, budget: br.id }))}
                    testId={`select-budget-${br.id}`}
                  >
                    <p className="font-bold font-serif">{br.label}</p>
                    <p className="text-xs text-muted-foreground">{br.desc}</p>
                  </SelectionCard>
                ))}
              </div>
            </div>
          )}
        </motion.div>
      </AnimatePresence>

      <div className="flex items-center justify-between mt-8">
        {step > 1 ? (
          <motion.button
            whileHover={{ scale: 1.03 }}
            whileTap={{ scale: 0.97 }}
            onClick={() => setStep((s) => s - 1)}
            className="flex items-center gap-2 px-4 py-2 rounded-xl border border-border text-sm font-medium hover:bg-secondary transition-colors"
            data-testid="button-estimator-back"
          >
            <ArrowLeft size={14} />
            Back
          </motion.button>
        ) : <div />}

        <motion.button
          whileHover={canProceed() ? { scale: 1.03 } : {}}
          whileTap={canProceed() ? { scale: 0.97 } : {}}
          onClick={() => {
            if (!canProceed()) return;
            if (step < totalSteps) setStep((s) => s + 1);
            else setDone(true);
          }}
          className={`flex items-center gap-2 px-6 py-2.5 rounded-xl font-semibold text-sm transition-all ${
            canProceed()
              ? "bg-primary text-primary-foreground hover:shadow-lg"
              : "bg-secondary text-muted-foreground cursor-not-allowed"
          }`}
          data-testid={step < totalSteps ? "button-estimator-next" : "button-estimator-submit"}
        >
          {step < totalSteps ? "Next" : "Get Estimate"}
          <ArrowRight size={14} />
        </motion.button>
      </div>
    </div>
  );
}

// ─── Meeting Scheduler ────────────────────────────────────────────────────────

function MeetingScheduler() {
  const [selectedDate, setSelectedDate] = useState<number | null>(null);
  const [selectedTime, setSelectedTime] = useState<string | null>(null);
  const [confirmed, setConfirmed] = useState(false);

  const now = new Date();
  const year = now.getFullYear();
  const month = now.getMonth();
  const monthName = now.toLocaleString("default", { month: "long" });

  const daysInMonth = new Date(year, month + 1, 0).getDate();
  const firstDayOfWeek = new Date(year, month, 1).getDay();
  const today = now.getDate();

  const availableDays = new Set([3, 5, 8, 10, 12, 15, 17, 19, 22, 24, 26].filter((d) => d >= today));

  const timeSlots = [
    { id: "9am", label: "9:00 AM", desc: "Morning" },
    { id: "11am", label: "11:00 AM", desc: "Morning" },
    { id: "2pm", label: "2:00 PM", desc: "Afternoon" },
    { id: "4pm", label: "4:00 PM", desc: "Afternoon" },
    { id: "6pm", label: "6:00 PM", desc: "Evening" },
  ];

  if (confirmed && selectedDate && selectedTime) {
    const slot = timeSlots.find((t) => t.id === selectedTime);
    return (
      <motion.div
        initial={{ opacity: 0, scale: 0.95 }}
        animate={{ opacity: 1, scale: 1 }}
        className="text-center py-8"
        data-testid="scheduler-confirmation"
      >
        <div className="w-16 h-16 rounded-full bg-foreground/10 flex items-center justify-center mx-auto mb-6">
          <CheckCircle2 size={32} className="text-foreground" />
        </div>
        <h3 className="font-serif text-2xl font-bold mb-2">Call Scheduled!</h3>
        <p className="text-muted-foreground mb-6">
          We'll see you on <strong>{monthName} {selectedDate}</strong> at <strong>{slot?.label}</strong>.
        </p>
        <p className="text-xs text-muted-foreground mb-6">A calendar invite has been sent to your email (mock).</p>
        <motion.button
          whileHover={{ scale: 1.03 }}
          whileTap={{ scale: 0.97 }}
          onClick={() => { setConfirmed(false); setSelectedDate(null); setSelectedTime(null); }}
          className="px-6 py-2.5 rounded-xl border border-border text-sm font-medium hover:bg-secondary transition-colors"
          data-testid="button-reschedule"
        >
          Schedule Another
        </motion.button>
      </motion.div>
    );
  }

  return (
    <div>
      <h3 className="font-serif text-xl font-bold mb-1">Book a Discovery Call</h3>
      <p className="text-muted-foreground text-sm mb-6">30 minutes, free, no commitment</p>

      {/* Calendar */}
      <div className="mb-6">
        <p className="text-sm font-semibold mb-3">{monthName} {year}</p>
        <div className="grid grid-cols-7 gap-1 text-center mb-2">
          {["Su", "Mo", "Tu", "We", "Th", "Fr", "Sa"].map((d) => (
            <div key={d} className="text-xs text-muted-foreground py-1 font-medium">{d}</div>
          ))}
        </div>
        <div className="grid grid-cols-7 gap-1">
          {Array.from({ length: firstDayOfWeek }).map((_, i) => (
            <div key={`empty-${i}`} />
          ))}
          {Array.from({ length: daysInMonth }).map((_, i) => {
            const day = i + 1;
            const isAvailable = availableDays.has(day);
            const isPast = day < today;
            const isSelected = selectedDate === day;
            return (
              <motion.button
                key={day}
                whileHover={isAvailable ? { scale: 1.1 } : {}}
                whileTap={isAvailable ? { scale: 0.95 } : {}}
                onClick={() => isAvailable && setSelectedDate(day)}
                disabled={!isAvailable || isPast}
                className={`aspect-square rounded-lg text-xs font-medium transition-all ${
                  isSelected
                    ? "bg-primary text-primary-foreground"
                    : isAvailable
                    ? "bg-primary/10 text-primary hover:bg-primary/20"
                    : "text-muted-foreground/40 cursor-not-allowed"
                }`}
                data-testid={`calendar-day-${day}`}
              >
                {day}
              </motion.button>
            );
          })}
        </div>
      </div>

      {/* Time Slots */}
      <AnimatePresence>
        {selectedDate && (
          <motion.div
            initial={{ opacity: 0, height: 0 }}
            animate={{ opacity: 1, height: "auto" }}
            exit={{ opacity: 0, height: 0 }}
          >
            <p className="text-sm font-semibold mb-3">Available times for {monthName} {selectedDate}</p>
            <div className="grid grid-cols-2 sm:grid-cols-3 gap-2 mb-6">
              {timeSlots.map((slot) => (
                <motion.button
                  key={slot.id}
                  whileHover={{ scale: 1.04 }}
                  whileTap={{ scale: 0.96 }}
                  onClick={() => setSelectedTime(slot.id)}
                  className={`p-3 rounded-xl border-2 text-left transition-all ${
                    selectedTime === slot.id
                      ? "border-primary bg-primary/10"
                      : "border-border hover:border-primary/40"
                  }`}
                  data-testid={`time-slot-${slot.id}`}
                >
                  <div className="flex items-center gap-1.5 mb-0.5">
                    <Clock size={12} className="text-muted-foreground" />
                    <span className="text-xs font-bold">{slot.label}</span>
                  </div>
                  <span className="text-xs text-muted-foreground">{slot.desc}</span>
                </motion.button>
              ))}
            </div>

            {selectedTime && (
              <motion.button
                initial={{ opacity: 0, y: 10 }}
                animate={{ opacity: 1, y: 0 }}
                whileHover={{ scale: 1.03, y: -1 }}
                whileTap={{ scale: 0.97 }}
                onClick={() => setConfirmed(true)}
                className="w-full py-3 rounded-xl bg-primary text-primary-foreground font-semibold flex items-center justify-center gap-2"
                data-testid="button-confirm-booking"
              >
                <Calendar size={16} />
                Confirm Booking
              </motion.button>
            )}
          </motion.div>
        )}
      </AnimatePresence>
    </div>
  );
}

// ─── Contact Form ─────────────────────────────────────────────────────────────

const contactSchema = z.object({
  name: z.string().min(2, "Name must be at least 2 characters"),
  email: z.string().email("Please enter a valid email"),
  message: z.string().min(10, "Message must be at least 10 characters"),
});

type ContactFormData = z.infer<typeof contactSchema>;

function ContactForm() {
  const [sent, setSent] = useState(false);
  const {
    register,
    handleSubmit,
    formState: { errors, isSubmitting },
  } = useForm<ContactFormData>({ resolver: zodResolver(contactSchema) });

  const onSubmit = async () => {
    await new Promise((r) => setTimeout(r, 800));
    setSent(true);
  };

  if (sent) {
    return (
      <motion.div
        initial={{ opacity: 0, scale: 0.95 }}
        animate={{ opacity: 1, scale: 1 }}
        className="text-center py-8"
        data-testid="contact-success"
      >
        <div className="w-12 h-12 rounded-full bg-primary/20 flex items-center justify-center mx-auto mb-4">
          <CheckCircle2 size={24} className="text-primary" />
        </div>
        <h3 className="font-serif text-xl font-bold mb-2">Message sent!</h3>
        <p className="text-muted-foreground text-sm">We'll get back to you within 24 hours.</p>
      </motion.div>
    );
  }

  return (
    <form onSubmit={handleSubmit(onSubmit)} className="space-y-4" data-testid="contact-form">
      <div>
        <label className="text-sm font-medium mb-1.5 block">Name</label>
        <input
          {...register("name")}
          placeholder="Your name"
          className="w-full px-3 py-2.5 rounded-xl border border-input bg-background text-sm outline-none focus:border-primary transition-colors"
          data-testid="input-contact-name"
        />
        {errors.name && <p className="text-xs text-destructive mt-1">{errors.name.message}</p>}
      </div>
      <div>
        <label className="text-sm font-medium mb-1.5 block">Email</label>
        <input
          {...register("email")}
          type="email"
          placeholder="your@email.com"
          className="w-full px-3 py-2.5 rounded-xl border border-input bg-background text-sm outline-none focus:border-primary transition-colors"
          data-testid="input-contact-email"
        />
        {errors.email && <p className="text-xs text-destructive mt-1">{errors.email.message}</p>}
      </div>
      <div>
        <label className="text-sm font-medium mb-1.5 block">Message</label>
        <textarea
          {...register("message")}
          rows={4}
          placeholder="Tell us about your project..."
          className="w-full px-3 py-2.5 rounded-xl border border-input bg-background text-sm outline-none focus:border-primary transition-colors resize-none"
          data-testid="input-contact-message"
        />
        {errors.message && <p className="text-xs text-destructive mt-1">{errors.message.message}</p>}
      </div>
      <motion.button
        whileHover={{ scale: 1.02, y: -1 }}
        whileTap={{ scale: 0.98 }}
        type="submit"
        disabled={isSubmitting}
        className="w-full py-3 rounded-xl bg-primary text-primary-foreground font-semibold disabled:opacity-50 transition-all"
        data-testid="button-submit-contact"
      >
        {isSubmitting ? "Sending..." : "Send Message"}
      </motion.button>
    </form>
  );
}

// ─── Page ─────────────────────────────────────────────────────────────────────

const contactInfo = [
  { icon: Mail, label: "Email", value: "hello@forgestudio.io" },
  { icon: Phone, label: "Phone", value: "+91 98765 43210" },
  { icon: MapPin, label: "Location", value: "Bengaluru, India" },
];

export default function Contact() {
  return (
    <div className="min-h-screen bg-background">
      <Seo
        title="Get a Quote"
        description="Tell us about your project. We'll respond within 24 hours with an honest assessment and a clear path forward. No commitment required."
        path="/contact"
        jsonLd={makeBreadcrumb([{ name: "Contact", href: "/contact" }])}
      />

      {/* Hero */}
      <section className="pt-32 pb-16 bg-secondary/30 relative overflow-hidden">
        <div className="absolute inset-0 -z-10">
          <div className="absolute top-0 right-1/4 w-96 h-96 rounded-full bg-primary/5 blur-3xl" />
        </div>
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <motion.div initial="hidden" animate="visible" variants={stagger}>
            <motion.span variants={fadeUp} className="inline-block text-xs font-semibold uppercase tracking-widest text-primary mb-4">
              Contact
            </motion.span>
            <motion.h1 variants={fadeUp} className="font-serif text-5xl md:text-6xl font-bold leading-tight mb-6">
              Let's build{" "}
              <span className="text-transparent bg-clip-text bg-gradient-to-r from-foreground to-muted-foreground">
                something together
              </span>
            </motion.h1>
            <motion.p variants={fadeUp} className="text-lg text-muted-foreground leading-relaxed max-w-xl mb-8">
              Whether you have a clear spec or just an idea on a napkin — we'd love to hear about it. No pitch, no pressure.
            </motion.p>
            {/* Slot urgency indicator */}
            <motion.div variants={fadeUp} className="inline-flex items-center gap-4 p-4 pr-6 rounded-2xl bg-card border border-border">
              {/* Slot blocks */}
              <div className="flex items-center gap-1.5">
                {[...Array(4)].map((_, i) => (
                  <motion.div
                    key={i}
                    initial={{ opacity: 0, scale: 0.6 }}
                    animate={{ opacity: 1, scale: 1 }}
                    transition={{ delay: i * 0.08 }}
                    className={`w-5 h-5 rounded-md ${i < 2 ? "bg-primary" : "bg-secondary border border-border"}`}
                    title={i < 2 ? "Slot taken" : "Slot available"}
                  />
                ))}
              </div>
              <div>
                <p className="text-sm font-semibold leading-none mb-1">
                  <span className="text-primary">2 slots</span> open this quarter
                </p>
                <p className="text-xs text-muted-foreground">Q2 2026 · Next intake starts Q3</p>
              </div>
            </motion.div>
            <motion.div variants={fadeUp} className="mt-5">
              <VisitorCounter base={7} message="people are filling out this form right now" variant="badge" />
            </motion.div>
          </motion.div>
        </div>
      </section>

      {/* Contact Info */}
      <section className="py-12 border-b border-border">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <motion.div
            initial="hidden"
            whileInView="visible"
            viewport={{ once: true }}
            variants={stagger}
            className="flex flex-col sm:flex-row gap-8"
          >
            {contactInfo.map((item, i) => (
              <motion.div key={item.label} variants={fadeUp} className="flex items-center gap-3" data-testid={`contact-info-${i}`}>
                <div className="w-10 h-10 rounded-xl bg-primary/10 flex items-center justify-center text-primary">
                  <item.icon size={18} />
                </div>
                <div>
                  <p className="text-xs text-muted-foreground">{item.label}</p>
                  <p className="text-sm font-medium">{item.value}</p>
                </div>
              </motion.div>
            ))}
          </motion.div>
        </div>
      </section>

      {/* Main Content */}
      <section className="py-20">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="grid grid-cols-1 lg:grid-cols-2 gap-10">
            {/* Left: Estimator + Contact Form */}
            <div className="space-y-8">
              <motion.div
                initial="hidden"
                whileInView="visible"
                viewport={{ once: true }}
                variants={fadeUp}
                className="p-8 rounded-2xl bg-card border border-border"
                data-testid="estimator-section"
              >
                <h2 className="font-serif text-2xl font-bold mb-2">Project Estimator</h2>
                <p className="text-muted-foreground text-sm mb-8">Answer 4 quick questions to get a rough cost and timeline estimate.</p>
                <ProjectEstimator />
              </motion.div>

              <motion.div
                initial="hidden"
                whileInView="visible"
                viewport={{ once: true }}
                variants={fadeUp}
                className="p-8 rounded-2xl bg-card border border-border"
              >
                <h2 className="font-serif text-2xl font-bold mb-2">Send us a message</h2>
                <p className="text-muted-foreground text-sm mb-6">Prefer to write? We read every message.</p>
                <ContactForm />
              </motion.div>
            </div>

            {/* Right: Meeting Scheduler */}
            <div>
              <motion.div
                id="scheduler"
                initial="hidden"
                whileInView="visible"
                viewport={{ once: true }}
                variants={fadeUp}
                className="p-8 rounded-2xl bg-card border border-border sticky top-[112px]"
                data-testid="scheduler-section"
              >
                <MeetingScheduler />
              </motion.div>
            </div>
          </div>
        </div>
      </section>

      {/* What happens next */}
      <section className="py-20 bg-secondary/20 border-t border-border">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <motion.div initial="hidden" whileInView="visible" viewport={{ once: true }} variants={stagger}>
            <motion.span variants={fadeUp} className="inline-block text-xs font-bold uppercase tracking-widest text-primary mb-4">
              After you reach out
            </motion.span>
            <motion.h2 variants={fadeUp} className="font-serif text-3xl font-bold mb-14">
              What happens next
            </motion.h2>
            <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-5">
              {[
                {
                  num: "01",
                  title: "We review your brief",
                  desc: "Within 4 hours on weekdays. We read every submission personally — no auto-responders, no form emails that go nowhere.",
                  time: "Within 4 hrs",
                },
                {
                  num: "02",
                  title: "A real human replies",
                  desc: "A founder or senior team member responds directly — with initial thoughts, honest questions, and a proposed call slot.",
                  time: "Within 24 hrs",
                },
                {
                  num: "03",
                  title: "30-min discovery call",
                  desc: "We understand your goals, constraints, and timeline. You'll know if we're the right fit by the end of the call.",
                  time: "Day 2–3",
                },
                {
                  num: "04",
                  title: "Fixed-fee proposal",
                  desc: "A clear, scoped proposal with no hidden costs and no upsells — just an honest path forward and a start date.",
                  time: "Within 5 days",
                },
              ].map((step) => (
                <motion.div
                  key={step.num}
                  variants={fadeUp}
                  className="p-6 rounded-2xl border border-border bg-card"
                >
                  <div className="flex items-start justify-between mb-4">
                    <span className="font-mono text-[10px] font-bold uppercase tracking-widest text-muted-foreground/50">{step.num}</span>
                    <span className="px-2 py-0.5 rounded-md bg-secondary text-[10px] font-semibold text-muted-foreground border border-border">
                      {step.time}
                    </span>
                  </div>
                  <h3 className="font-semibold mb-2">{step.title}</h3>
                  <p className="text-sm text-muted-foreground leading-relaxed">{step.desc}</p>
                </motion.div>
              ))}
            </div>
          </motion.div>
        </div>
      </section>

      <Footer />
    </div>
  );
}
