import { useEffect, useState, useCallback } from "react";
import { useLocation } from "wouter";
import {
  CommandDialog,
  CommandEmpty,
  CommandGroup,
  CommandInput,
  CommandItem,
  CommandList,
  CommandSeparator,
  CommandShortcut,
} from "@/components/ui/command";
import {
  TbHome,
  TbInfoCircle,
  TbStack2,
  TbBriefcase,
  TbArticle,
  TbHelp,
  TbMail,
  TbCalendar,
  TbChartBar,
  TbScale,
  TbRefresh,
  TbCode,
  TbArrowRight,
  TbCalculator,
  TbDeviceMobile,
  TbPalette,
  TbCloud,
  TbShieldCheck,
} from "react-icons/tb";

interface CommandEntry {
  icon: React.ElementType;
  label: string;
  description?: string;
  path: string;
  shortcut?: string;
  keywords?: string;
}

const pages: CommandEntry[] = [
  { icon: TbHome, label: "Home", path: "/", keywords: "start landing" },
  { icon: TbInfoCircle, label: "About", description: "Meet the team", path: "/about", keywords: "team founders" },
  { icon: TbStack2, label: "Services", description: "What we build", path: "/services", keywords: "web mobile saas" },
  { icon: TbBriefcase, label: "Portfolio", description: "Work we've shipped", path: "/portfolio", keywords: "case studies work projects" },
  { icon: TbArticle, label: "Blog", description: "Insights & articles", path: "/blog", keywords: "posts writing" },
  { icon: TbHelp, label: "FAQ", description: "Common questions", path: "/faq", keywords: "questions answers pricing" },
  { icon: TbCode, label: "Our Process", description: "How we work", path: "/process", keywords: "workflow methodology phases" },
  { icon: TbCalendar, label: "Availability", description: "Book a slot", path: "/availability", keywords: "schedule book calendar" },
  { icon: TbRefresh, label: "Case Studies", description: "Before & after", path: "/transformations", keywords: "before after clients results" },
  { icon: TbDeviceMobile, label: "Tech Stack", description: "Tools we use", path: "/tech-stack", keywords: "react next typescript tools" },
  { icon: TbScale, label: "Compare", description: "Us vs. agency vs. in-house", path: "/compare", keywords: "comparison pricing agency freelance" },
  { icon: TbCalculator, label: "ROI Calculator", description: "Estimate your returns", path: "/roi-calculator", keywords: "roi savings cost returns" },
];

const services: CommandEntry[] = [
  { icon: TbCode, label: "Web Development", path: "/services", keywords: "react nextjs web app" },
  { icon: TbDeviceMobile, label: "Mobile Apps", path: "/services", keywords: "ios android react native expo" },
  { icon: TbPalette, label: "UI/UX Design", path: "/services", keywords: "figma design ux interface" },
  { icon: TbCloud, label: "Cloud & DevOps", path: "/services", keywords: "aws gcp infrastructure ci cd" },
  { icon: TbChartBar, label: "Data & Analytics", path: "/services", keywords: "dashboard analytics data" },
  { icon: TbShieldCheck, label: "Security & QA", path: "/services", keywords: "testing security audit qa" },
];

const actions: CommandEntry[] = [
  { icon: TbArrowRight, label: "Get a Quote", description: "Start a project with us", path: "/contact", shortcut: "G", keywords: "quote start contact" },
  { icon: TbCalendar, label: "Check Availability", description: "See open project slots", path: "/availability", shortcut: "A", keywords: "schedule book" },
  { icon: TbCalculator, label: "Calculate ROI", description: "Estimate your savings", path: "/roi-calculator", shortcut: "R", keywords: "roi return savings" },
  { icon: TbMail, label: "Contact Us", description: "Get in touch directly", path: "/contact", keywords: "email message contact" },
];

interface CommandPaletteProps {
  open: boolean;
  onOpenChange: (open: boolean) => void;
}

export default function CommandPalette({ open, onOpenChange }: CommandPaletteProps) {
  const [, setLocation] = useLocation();

  const navigate = useCallback((path: string) => {
    onOpenChange(false);
    setTimeout(() => setLocation(path), 80);
  }, [onOpenChange, setLocation]);

  const renderItem = (entry: CommandEntry, i: number) => {
    const Icon = entry.icon;
    return (
      <CommandItem
        key={`${entry.label}-${i}`}
        value={`${entry.label} ${entry.description ?? ""} ${entry.keywords ?? ""}`}
        onSelect={() => navigate(entry.path)}
        className="group flex items-center gap-3 px-3 py-2.5 rounded-lg cursor-pointer aria-selected:bg-secondary"
      >
        <span className="flex items-center justify-center w-7 h-7 rounded-md border border-border bg-card text-muted-foreground group-aria-selected:border-foreground/20 group-aria-selected:text-foreground transition-colors shrink-0">
          <Icon size={14} />
        </span>
        <span className="flex flex-col min-w-0">
          <span className="text-sm font-medium text-foreground truncate">{entry.label}</span>
          {entry.description && (
            <span className="text-[11px] text-muted-foreground truncate">{entry.description}</span>
          )}
        </span>
        {entry.shortcut && (
          <CommandShortcut className="ml-auto shrink-0 font-mono text-[10px] px-1.5 py-0.5 rounded border border-border bg-secondary text-muted-foreground">
            {entry.shortcut}
          </CommandShortcut>
        )}
      </CommandItem>
    );
  };

  return (
    <CommandDialog
      open={open}
      onOpenChange={onOpenChange}
    >
      <div className="border-b border-border px-4 py-3 flex items-center gap-2">
        <span className="text-[10px] font-bold uppercase tracking-[0.18em] text-muted-foreground/60">Command Palette</span>
        <span className="ml-auto flex items-center gap-1">
          <kbd className="inline-flex items-center px-1.5 py-0.5 rounded border border-border bg-secondary font-mono text-[10px] text-muted-foreground">ESC</kbd>
          <span className="text-[10px] text-muted-foreground/50">to close</span>
        </span>
      </div>
      <CommandInput placeholder="Search pages, services, actions…" className="h-12 text-sm" />
      <CommandList className="max-h-[420px] px-2 py-2">
        <CommandEmpty className="py-10 text-center text-sm text-muted-foreground">
          No results found.
        </CommandEmpty>

        <CommandGroup heading="Quick Actions">
          {actions.map(renderItem)}
        </CommandGroup>

        <CommandSeparator className="my-1" />

        <CommandGroup heading="Pages">
          {pages.map(renderItem)}
        </CommandGroup>

        <CommandSeparator className="my-1" />

        <CommandGroup heading="Services">
          {services.map(renderItem)}
        </CommandGroup>
      </CommandList>

      <div className="border-t border-border px-4 py-2.5 flex items-center gap-3">
        <span className="flex items-center gap-1 text-[10px] text-muted-foreground/50">
          <kbd className="inline-flex items-center px-1 py-0.5 rounded border border-border bg-secondary font-mono text-[10px] text-muted-foreground">↑</kbd>
          <kbd className="inline-flex items-center px-1 py-0.5 rounded border border-border bg-secondary font-mono text-[10px] text-muted-foreground">↓</kbd>
          navigate
        </span>
        <span className="flex items-center gap-1 text-[10px] text-muted-foreground/50">
          <kbd className="inline-flex items-center px-1.5 py-0.5 rounded border border-border bg-secondary font-mono text-[10px] text-muted-foreground">↵</kbd>
          open
        </span>
        <span className="ml-auto text-[10px] text-muted-foreground/40">⌘K to toggle</span>
      </div>
    </CommandDialog>
  );
}
