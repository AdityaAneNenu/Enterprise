import { useState, useMemo } from "react";
import { motion, AnimatePresence } from "framer-motion";
import { Link } from "wouter";
import {
  TrendingUp, Clock, DollarSign, Users, ArrowRight,
  ChevronDown, ChevronUp, Zap, RefreshCcw, BarChart2,
  CheckCircle2, AlertCircle
} from "lucide-react";
import Footer from "@/components/Footer";
import Seo from "@/components/Seo";
import { makeBreadcrumb } from "@/lib/seo-helpers";

import { fadeUp, stagger } from "@/lib/motion";

function formatCurrency(n: number) {
  if (n >= 10_000_000) return `₹${(n / 10_000_000).toFixed(1)}Cr`;
  if (n >= 100_000) return `₹${(n / 100_000).toFixed(1)}L`;
  if (n >= 1_000) return `₹${(n / 1_000).toFixed(0)}K`;
  return `₹${n.toFixed(0)}`;
}

function Slider({
  label,
  value,
  min,
  max,
  step,
  onChange,
  format,
  hint,
  testId,
}: {
  label: string;
  value: number;
  min: number;
  max: number;
  step: number;
  onChange: (v: number) => void;
  format: (v: number) => string;
  hint?: string;
  testId?: string;
}) {
  const pct = ((value - min) / (max - min)) * 100;

  return (
    <div className="space-y-2">
      <div className="flex items-center justify-between">
        <label className="text-sm font-medium text-foreground">{label}</label>
        <span className="text-sm font-bold text-primary tabular-nums">{format(value)}</span>
      </div>
      {hint && <p className="text-xs text-muted-foreground">{hint}</p>}
      <div className="relative py-2">
        <div className="h-2 rounded-full bg-secondary overflow-hidden">
          <motion.div
            className="h-full rounded-full bg-primary"
            style={{ width: `${pct}%` }}
            transition={{ type: "spring", stiffness: 300, damping: 30 }}
          />
        </div>
        <input
          type="range"
          min={min}
          max={max}
          step={step}
          value={value}
          onChange={(e) => onChange(Number(e.target.value))}
          className="absolute inset-0 w-full opacity-0 cursor-pointer h-6 -top-2"
          data-testid={testId}
        />
      </div>
      <div className="flex justify-between text-xs text-muted-foreground">
        <span>{format(min)}</span>
        <span>{format(max)}</span>
      </div>
    </div>
  );
}

function ResultCard({
  icon: Icon,
  label,
  value,
  sub,
  highlight,
  color,
  testId,
}: {
  icon: React.ElementType;
  label: string;
  value: string;
  sub?: string;
  highlight?: boolean;
  color?: string;
  testId?: string;
}) {
  return (
    <motion.div
      variants={fadeUp}
      className={`p-5 rounded-2xl border ${
        highlight
          ? "border-primary bg-primary/10"
          : "border-border bg-card"
      }`}
      data-testid={testId}
    >
      <div className={`w-9 h-9 rounded-xl flex items-center justify-center mb-3 ${color ?? "bg-secondary"}`}>
        <Icon size={18} className={highlight ? "text-primary" : "text-muted-foreground"} />
      </div>
      <p className="text-xs text-muted-foreground uppercase tracking-widest mb-1">{label}</p>
      <p className={`font-serif text-2xl font-bold ${highlight ? "text-primary" : "text-foreground"}`}>{value}</p>
      {sub && <p className="text-xs text-muted-foreground mt-1">{sub}</p>}
    </motion.div>
  );
}

const automationTips = [
  { title: "Invoice & billing automation", saving: "6–10 hrs/week" },
  { title: "Customer onboarding workflows", saving: "4–8 hrs/week" },
  { title: "Inventory & stock management", saving: "5–12 hrs/week" },
  { title: "Reporting & analytics dashboards", saving: "3–6 hrs/week" },
  { title: "HR & leave management", saving: "2–5 hrs/week" },
  { title: "CRM & lead tracking", saving: "4–9 hrs/week" },
];

type Industry = "tech" | "retail" | "healthcare" | "finance" | "logistics" | "other";

const industryMultipliers: Record<Industry, { label: string; multiplier: number }> = {
  tech: { label: "Technology / SaaS", multiplier: 1.3 },
  retail: { label: "Retail / E-commerce", multiplier: 1.1 },
  healthcare: { label: "Healthcare", multiplier: 1.4 },
  finance: { label: "Finance / Accounting", multiplier: 1.35 },
  logistics: { label: "Logistics / Supply Chain", multiplier: 1.2 },
  other: { label: "Other", multiplier: 1.0 },
};

export default function ROICalculator() {
  const [employees, setEmployees] = useState(20);
  const [hoursPerWeek, setHoursPerWeek] = useState(10);
  const [hourlyRate, setHourlyRate] = useState(2500);
  const [toolCosts, setToolCosts] = useState(40000);
  const [industry, setIndustry] = useState<Industry>("tech");
  const [showBreakdown, setShowBreakdown] = useState(false);

  const calc = useMemo(() => {
    const multiplier = industryMultipliers[industry].multiplier;

    // Annual manual labor cost
    const annualManualCost = employees * hoursPerWeek * hourlyRate * 52;

    // Annual tool/subscription costs
    const annualToolCost = toolCosts * 12;

    // Total annual waste
    const totalAnnualWaste = annualManualCost + annualToolCost;

    // Automation can reclaim 60–75% of manual time
    const automationRate = 0.68 * multiplier;
    const laborSavings = annualManualCost * Math.min(automationRate, 0.85);

    // Tool consolidation saves ~40% on tools
    const toolSavings = annualToolCost * 0.4;

    // Total annual savings
    const annualSavings = laborSavings + toolSavings;

    // Custom app investment estimate (roughly 3-5x monthly team cost)
    const monthlyTeamCost = employees * hoursPerWeek * hourlyRate * 4.33;
    const appInvestment = Math.min(Math.max(monthlyTeamCost * 3, 15000), 150000);

    // Break-even in months
    const breakEvenMonths = Math.ceil((appInvestment / annualSavings) * 12);

    // 3-year net benefit
    const threeYearNet = annualSavings * 3 - appInvestment;

    // 5-year net benefit
    const fiveYearNet = annualSavings * 5 - appInvestment;

    // Efficiency gain %
    const efficiencyGain = Math.min(Math.round(automationRate * 100), 85);

    // Hours reclaimed per week
    const hoursReclaimed = Math.round(employees * hoursPerWeek * automationRate);

    return {
      annualManualCost,
      annualToolCost,
      totalAnnualWaste,
      laborSavings,
      toolSavings,
      annualSavings,
      appInvestment,
      breakEvenMonths,
      threeYearNet,
      fiveYearNet,
      efficiencyGain,
      hoursReclaimed,
    };
  }, [employees, hoursPerWeek, hourlyRate, toolCosts, industry]);

  const roiPositive = calc.threeYearNet > 0;

  return (
    <div className="min-h-screen bg-background">
      <Seo
        title="ROI Calculator"
        description="Calculate the return on investment of custom software for your business. See how automating manual workflows can reduce costs and reclaim hundreds of hours per year."
        path="/roi-calculator"
        jsonLd={makeBreadcrumb([{ name: "ROI Calculator", href: "/roi-calculator" }])}
      />

      {/* Hero */}
      <section className="pt-32 pb-16 bg-secondary/30 relative overflow-hidden">
        <div className="absolute inset-0 -z-10">
          <div className="absolute top-0 right-1/3 w-96 h-96 rounded-full bg-primary/5 blur-3xl" />
          <div className="absolute bottom-0 left-1/4 w-64 h-64 rounded-full bg-foreground/3 blur-3xl" />
        </div>
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <motion.div initial="hidden" animate="visible" variants={stagger} className="max-w-3xl">
            <motion.span variants={fadeUp} className="inline-block text-xs font-semibold uppercase tracking-widest text-primary mb-4">
              ROI Calculator
            </motion.span>
            <motion.h1 variants={fadeUp} className="font-serif text-5xl md:text-6xl font-bold leading-tight mb-6">
              How much could you{" "}
              <span className="text-transparent bg-clip-text bg-gradient-to-r from-foreground to-muted-foreground">
                save?
              </span>
            </motion.h1>
            <motion.p variants={fadeUp} className="text-lg text-muted-foreground leading-relaxed max-w-2xl">
              Move the sliders to match your business. See instantly how much manual work is costing you — and what a custom software solution could save.
            </motion.p>
          </motion.div>
        </div>
      </section>

      {/* Calculator */}
      <section className="py-20">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="grid grid-cols-1 lg:grid-cols-2 gap-10 items-start">

            {/* Inputs */}
            <motion.div
              initial="hidden"
              animate="visible"
              variants={stagger}
              className="space-y-6"
            >
              <motion.div variants={fadeUp} className="p-8 rounded-2xl bg-card border border-border">
                <h2 className="font-serif text-xl font-bold mb-6 flex items-center gap-2">
                  <Users size={20} className="text-primary" />
                  Your Business
                </h2>

                {/* Industry Selector */}
                <div className="mb-8">
                  <label className="text-sm font-medium mb-2 block">Industry</label>
                  <div className="grid grid-cols-2 sm:grid-cols-3 gap-2">
                    {Object.entries(industryMultipliers).map(([key, { label }]) => (
                      <motion.button
                        key={key}
                        whileHover={{ scale: 1.03 }}
                        whileTap={{ scale: 0.97 }}
                        onClick={() => setIndustry(key as Industry)}
                        className={`px-3 py-2 rounded-xl text-xs font-medium border-2 transition-all text-left ${
                          industry === key
                            ? "border-primary bg-primary/10 text-primary"
                            : "border-border text-muted-foreground hover:border-primary/40"
                        }`}
                        data-testid={`industry-${key}`}
                      >
                        {label}
                      </motion.button>
                    ))}
                  </div>
                </div>

                <div className="space-y-8">
                  <Slider
                    label="Number of employees"
                    value={employees}
                    min={2}
                    max={500}
                    step={1}
                    onChange={setEmployees}
                    format={(v) => `${v} people`}
                    hint="Include anyone who does repetitive manual tasks"
                    testId="slider-employees"
                  />
                  <Slider
                    label="Manual/admin hours per employee per week"
                    value={hoursPerWeek}
                    min={1}
                    max={40}
                    step={1}
                    onChange={setHoursPerWeek}
                    format={(v) => `${v} hrs`}
                    hint="Data entry, reporting, scheduling, chasing approvals, etc."
                    testId="slider-hours"
                  />
                  <Slider
                    label="Average employee hourly rate"
                    value={hourlyRate}
                    min={500}
                    max={12000}
                    step={100}
                    onChange={setHourlyRate}
                    format={(v) => `₹${v.toLocaleString("en-IN")}/hr`}
                    hint="Include salary, benefits, and overhead (typically 1.3–1.5x salary)"
                    testId="slider-hourly-rate"
                  />
                  <Slider
                    label="Current software & tool costs"
                    value={toolCosts}
                    min={0}
                    max={800000}
                    step={5000}
                    onChange={setToolCosts}
                    format={(v) => v >= 100000 ? `₹${(v/100000).toFixed(1)}L/mo` : `₹${(v/1000).toFixed(0)}K/mo`}
                    hint="Monthly subscriptions you could consolidate into one custom platform"
                    testId="slider-tool-costs"
                  />
                </div>
              </motion.div>

              {/* Automation Opportunities */}
              <motion.div variants={fadeUp} className="p-6 rounded-2xl bg-card border border-border">
                <h3 className="font-semibold text-sm mb-4 flex items-center gap-2">
                  <Zap size={16} className="text-primary" />
                  Common automation opportunities
                </h3>
                <div className="space-y-2">
                  {automationTips.map((tip) => (
                    <div key={tip.title} className="flex items-center justify-between py-2 border-b border-border last:border-0">
                      <div className="flex items-center gap-2">
                        <CheckCircle2 size={14} className="text-primary flex-shrink-0" />
                        <span className="text-sm">{tip.title}</span>
                      </div>
                      <span className="text-xs text-primary font-semibold whitespace-nowrap ml-2">{tip.saving}</span>
                    </div>
                  ))}
                </div>
              </motion.div>
            </motion.div>

            {/* Results */}
            <div className="space-y-6 lg:sticky lg:top-[112px]">
              <motion.div
                initial="hidden"
                animate="visible"
                variants={stagger}
                className="p-8 rounded-2xl bg-card border border-border"
              >
                <div className="flex items-center justify-between mb-6">
                  <h2 className="font-serif text-xl font-bold flex items-center gap-2">
                    <TrendingUp size={20} className="text-primary" />
                    Your Savings Estimate
                  </h2>
                  <motion.button
                    whileHover={{ rotate: 180 }}
                    transition={{ duration: 0.4 }}
                    onClick={() => {
                      setEmployees(20);
                      setHoursPerWeek(10);
                      setHourlyRate(2500);
                      setToolCosts(40000);
                      setIndustry("tech");
                    }}
                    className="p-2 rounded-lg hover:bg-secondary transition-colors text-muted-foreground hover:text-foreground"
                    data-testid="button-reset"
                    title="Reset to defaults"
                  >
                    <RefreshCcw size={16} />
                  </motion.button>
                </div>

                {/* Primary result */}
                <motion.div
                  key={calc.annualSavings}
                  initial={{ scale: 0.97, opacity: 0.8 }}
                  animate={{ scale: 1, opacity: 1 }}
                  transition={{ type: "spring", stiffness: 300, damping: 25 }}
                  className="p-6 rounded-2xl bg-gradient-to-br from-primary/20 via-primary/10 to-transparent border border-primary/30 mb-6 text-center"
                  data-testid="result-annual-savings"
                >
                  <p className="text-xs font-semibold uppercase tracking-widest text-primary mb-2">Estimated Annual Savings</p>
                  <p className="font-serif text-5xl font-bold text-primary mb-1">
                    {formatCurrency(calc.annualSavings)}
                  </p>
                  <p className="text-sm text-muted-foreground">
                    {calc.hoursReclaimed.toLocaleString()} hours reclaimed per week
                  </p>
                </motion.div>

                {/* Result cards */}
                <div className="grid grid-cols-2 gap-3 mb-6">
                  <ResultCard
                    icon={Clock}
                    label="Break-even point"
                    value={`${calc.breakEvenMonths} mo`}
                    sub="Time to recoup investment"
                    color="bg-zinc-500/10"
                    testId="result-breakeven"
                  />
                  <ResultCard
                    icon={BarChart2}
                    label="Efficiency gain"
                    value={`${calc.efficiencyGain}%`}
                    sub="Less time on manual work"
                    color="bg-zinc-500/10"
                    testId="result-efficiency"
                  />
                  <ResultCard
                    icon={DollarSign}
                    label="3-year net benefit"
                    value={formatCurrency(calc.threeYearNet)}
                    sub="After investment cost"
                    highlight={calc.threeYearNet > 0}
                    color="bg-primary/10"
                    testId="result-3year"
                  />
                  <ResultCard
                    icon={TrendingUp}
                    label="5-year net benefit"
                    value={formatCurrency(calc.fiveYearNet)}
                    sub="Compounding returns"
                    color="bg-zinc-500/10"
                    testId="result-5year"
                  />
                </div>

                {/* Breakdown toggle */}
                <button
                  onClick={() => setShowBreakdown((v) => !v)}
                  className="w-full flex items-center justify-between text-sm font-medium text-muted-foreground hover:text-foreground transition-colors py-2 border-t border-border"
                  data-testid="button-show-breakdown"
                >
                  <span className="flex items-center gap-2">
                    <BarChart2 size={14} />
                    Detailed breakdown
                  </span>
                  {showBreakdown ? <ChevronUp size={16} /> : <ChevronDown size={16} />}
                </button>

                <AnimatePresence>
                  {showBreakdown && (
                    <motion.div
                      initial={{ height: 0, opacity: 0 }}
                      animate={{ height: "auto", opacity: 1 }}
                      exit={{ height: 0, opacity: 0 }}
                      transition={{ duration: 0.25 }}
                      className="overflow-hidden"
                    >
                      <div className="pt-4 space-y-3">
                        {[
                          { label: "Annual manual labor cost", value: formatCurrency(calc.annualManualCost), color: "text-muted-foreground" },
                          { label: "Annual tool/subscription costs", value: formatCurrency(calc.annualToolCost), color: "text-zinc-400" },
                          { label: "Total annual waste", value: formatCurrency(calc.totalAnnualWaste), color: "text-foreground/60", bold: true },
                          { label: "Labor savings from automation", value: formatCurrency(calc.laborSavings), color: "text-foreground" },
                          { label: "Tool consolidation savings", value: formatCurrency(calc.toolSavings), color: "text-foreground/80" },
                          { label: "Estimated app investment", value: formatCurrency(calc.appInvestment), color: "text-muted-foreground" },
                        ].map((row) => (
                          <div key={row.label} className={`flex justify-between items-center text-sm py-1.5 border-b border-border/50 ${row.bold ? "font-semibold" : ""}`}>
                            <span className="text-muted-foreground">{row.label}</span>
                            <span className={row.color}>{row.value}</span>
                          </div>
                        ))}
                      </div>
                    </motion.div>
                  )}
                </AnimatePresence>

                {/* ROI verdict */}
                <motion.div
                  initial={{ opacity: 0 }}
                  animate={{ opacity: 1 }}
                  className={`mt-4 p-4 rounded-xl flex items-start gap-3 ${
                    roiPositive ? "bg-foreground/5 border border-foreground/10" : "bg-foreground/5 border border-foreground/10"
                  }`}
                  data-testid="result-verdict"
                >
                  {roiPositive ? (
                    <CheckCircle2 size={18} className="text-foreground flex-shrink-0 mt-0.5" />
                  ) : (
                    <AlertCircle size={18} className="text-zinc-400 flex-shrink-0 mt-0.5" />
                  )}
                  <p className="text-xs leading-relaxed">
                    {roiPositive
                      ? `At your current scale, a custom solution pays for itself in ${calc.breakEvenMonths} months and delivers ${formatCurrency(calc.fiveYearNet)} in net benefit over 5 years.`
                      : "Your current scale suggests starting with a focused MVP. Even a small efficiency tool can dramatically reduce manual overhead."}
                  </p>
                </motion.div>

                {/* CTA */}
                <div className="mt-6 flex flex-col sm:flex-row gap-3">
                  <Link href="/contact" className="flex-1">
                    <motion.button
                      whileHover={{ scale: 1.03, y: -1 }}
                      whileTap={{ scale: 0.97 }}
                      className="w-full flex items-center justify-center gap-2 px-5 py-3 rounded-xl bg-primary text-primary-foreground font-semibold shadow-lg hover:shadow-primary/30 transition-all"
                      data-testid="button-get-proposal"
                    >
                      Get a Free Proposal
                      <ArrowRight size={16} />
                    </motion.button>
                  </Link>
                  <Link href="/contact">
                    <motion.button
                      whileHover={{ scale: 1.03 }}
                      whileTap={{ scale: 0.97 }}
                      className="w-full px-5 py-3 rounded-xl border border-border font-semibold text-sm hover:bg-secondary transition-colors"
                      data-testid="button-book-call-roi"
                    >
                      Book a Call
                    </motion.button>
                  </Link>
                </div>

                <p className="text-xs text-muted-foreground text-center mt-4">
                  Estimates based on industry benchmarks. Actual results vary by project scope.
                </p>
              </motion.div>
            </div>
          </div>
        </div>
      </section>

      {/* How it works */}
      <section className="py-20 bg-secondary/30">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <motion.div
            initial="hidden"
            whileInView="visible"
            viewport={{ once: true }}
            variants={stagger}
          >
            <motion.div variants={fadeUp} className="text-center mb-14">
              <span className="inline-block text-xs font-semibold uppercase tracking-widest text-primary mb-3">How We Calculate</span>
              <h2 className="font-serif text-3xl font-bold mb-4">The math behind the estimate</h2>
              <p className="text-muted-foreground max-w-xl mx-auto text-sm">
                Our model is based on published benchmarks from McKinsey, Deloitte, and Forrester research on business process automation.
              </p>
            </motion.div>

            <div className="grid grid-cols-1 md:grid-cols-3 gap-6">
              {[
                {
                  num: "01",
                  title: "Labor cost calculation",
                  desc: "We multiply your headcount × manual hours × hourly rate × 52 weeks to find your total annual cost of manual work.",
                },
                {
                  num: "02",
                  title: "Automation efficiency rate",
                  desc: "Research shows 60–85% of rule-based manual tasks can be automated. We apply an industry-adjusted rate to your labor cost.",
                },
                {
                  num: "03",
                  title: "Investment vs. return",
                  desc: "We estimate a typical custom app investment, then calculate break-even, 3-year, and 5-year net returns for your specific numbers.",
                },
              ].map((item) => (
                <motion.div
                  key={item.num}
                  variants={fadeUp}
                  className="p-6 rounded-2xl bg-card border border-border"
                >
                  <div className="text-4xl font-serif font-bold text-primary/20 mb-3">{item.num}</div>
                  <h3 className="font-semibold mb-2">{item.title}</h3>
                  <p className="text-sm text-muted-foreground leading-relaxed">{item.desc}</p>
                </motion.div>
              ))}
            </div>
          </motion.div>
        </div>
      </section>

      {/* CTA */}
      <section className="py-20 bg-secondary/20 border-t border-border">
        <div className="max-w-3xl mx-auto px-4 sm:px-6 lg:px-8 text-center">
          <motion.div initial="hidden" whileInView="visible" viewport={{ once: true }} variants={stagger}>
            <motion.span variants={fadeUp} className="inline-block text-xs font-bold uppercase tracking-widest text-primary mb-4">
              Ready to go further?
            </motion.span>
            <motion.h2 variants={fadeUp} className="font-serif text-3xl md:text-4xl font-bold mb-4">
              Get a real number, not an estimate
            </motion.h2>
            <motion.p variants={fadeUp} className="text-muted-foreground mb-8 max-w-md mx-auto leading-relaxed">
              These benchmarks give you a directional answer. Book a free 30-minute call and we'll model your exact scenario — actual headcount, real task volumes, your industry.
            </motion.p>
            <motion.div variants={fadeUp} className="flex flex-col sm:flex-row gap-4 justify-center">
              <Link href="/contact">
                <motion.button
                  whileHover={{ scale: 1.03, y: -2 }}
                  whileTap={{ scale: 0.97 }}
                  className="flex items-center gap-2 px-8 py-3.5 rounded-xl bg-primary text-primary-foreground font-semibold shadow-lg shadow-primary/20"
                >
                  Book a free ROI call
                  <ArrowRight size={16} />
                </motion.button>
              </Link>
              <Link href="/pricing">
                <motion.button
                  whileHover={{ scale: 1.03 }}
                  whileTap={{ scale: 0.97 }}
                  className="flex items-center gap-2 px-8 py-3.5 rounded-xl border border-border font-semibold hover:bg-secondary transition-colors"
                >
                  View our pricing
                </motion.button>
              </Link>
            </motion.div>
          </motion.div>
        </div>
      </section>

      <Footer />
    </div>
  );
}
