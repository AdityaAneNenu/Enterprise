import { Switch, Route, Router as WouterRouter, useLocation } from "wouter";
import { QueryClient, QueryClientProvider } from "@tanstack/react-query";
import { HelmetProvider } from "react-helmet-async";
import { useState, useEffect, useCallback } from "react";
import { AnimatePresence, motion } from "framer-motion";
import { Toaster } from "@/components/ui/toaster";
import { TooltipProvider } from "@/components/ui/tooltip";
import { ThemeProvider } from "@/components/theme-provider";
import NotFound from "@/pages/not-found";
import Home from "@/pages/Home";
import Services from "@/pages/Services";
import Portfolio from "@/pages/Portfolio";
import Contact from "@/pages/Contact";
import ROICalculator from "@/pages/ROICalculator";
import Compare from "@/pages/Compare";
import Blog from "@/pages/Blog";
import Article from "@/pages/Article";
import FAQ from "@/pages/FAQ";
import TechStack from "@/pages/TechStack";
import Transformations from "@/pages/Transformations";
import About from "@/pages/About";
import Availability from "@/pages/Availability";
import Privacy from "@/pages/Privacy";
import Terms from "@/pages/Terms";
import Process from "@/pages/Process";
import Pricing from "@/pages/Pricing";
import Careers from "@/pages/Careers";
import ChatWidget from "@/components/ChatWidget";
import BackToTop from "@/components/BackToTop";
import CookieConsent from "@/components/CookieConsent";
import CustomCursor from "@/components/CustomCursor";
import ScrollProgressBar from "@/components/ScrollProgressBar";
import AnnouncementBar from "@/components/AnnouncementBar";
import Navbar from "@/components/Navbar";
import CommandPalette from "@/components/CommandPalette";
import LiveFeed from "@/components/LiveFeed";

const queryClient = new QueryClient();

function Router() {
  const [location] = useLocation();

  useEffect(() => {
    window.scrollTo({ top: 0, behavior: "instant" });
  }, [location]);

  return (
    <AnimatePresence mode="wait" initial={false}>
      <motion.div
        key={location}
        initial={{ opacity: 0, y: 14 }}
        animate={{ opacity: 1, y: 0, transition: { duration: 0.32, ease: [0.22, 1, 0.36, 1] as const } }}
        exit={{ opacity: 0, y: -8, transition: { duration: 0.18, ease: [0.4, 0, 1, 1] as const } }}
        style={{ willChange: "opacity, transform" }}
      >
        <Switch>
          <Route path="/" component={Home} />
          <Route path="/services" component={Services} />
          <Route path="/portfolio" component={Portfolio} />
          <Route path="/contact" component={Contact} />
          <Route path="/roi-calculator" component={ROICalculator} />
          <Route path="/compare" component={Compare} />
          <Route path="/blog" component={Blog} />
          <Route path="/blog/:slug" component={Article} />
          <Route path="/faq" component={FAQ} />
          <Route path="/tech-stack" component={TechStack} />
          <Route path="/transformations" component={Transformations} />
          <Route path="/about" component={About} />
          <Route path="/availability" component={Availability} />
          <Route path="/privacy" component={Privacy} />
          <Route path="/terms" component={Terms} />
          <Route path="/process" component={Process} />
          <Route path="/pricing" component={Pricing} />
          <Route path="/careers" component={Careers} />
          <Route component={NotFound} />
        </Switch>
      </motion.div>
    </AnimatePresence>
  );
}

function App() {
  const [cmdOpen, setCmdOpen] = useState(false);

  const handleKeyDown = useCallback((e: KeyboardEvent) => {
    if ((e.metaKey || e.ctrlKey) && e.key === "k") {
      e.preventDefault();
      setCmdOpen((v) => !v);
    }
  }, []);

  useEffect(() => {
    document.addEventListener("keydown", handleKeyDown);
    return () => document.removeEventListener("keydown", handleKeyDown);
  }, [handleKeyDown]);

  return (
    <HelmetProvider>
      <ThemeProvider defaultTheme="dark" storageKey="agency-ui-theme">
        <QueryClientProvider client={queryClient}>
          <TooltipProvider>
            <WouterRouter base={import.meta.env.BASE_URL.replace(/\/$/, "")}>
              <div className="fixed top-0 left-0 right-0 z-50">
                <AnnouncementBar />
                <Navbar onOpenCommand={() => setCmdOpen(true)} />
              </div>
              <Router />
              <ChatWidget />
              <LiveFeed />
              <BackToTop />
              <CookieConsent />
              <CustomCursor />
              <ScrollProgressBar />
              <CommandPalette open={cmdOpen} onOpenChange={setCmdOpen} />
            </WouterRouter>
            <Toaster />
          </TooltipProvider>
        </QueryClientProvider>
      </ThemeProvider>
    </HelmetProvider>
  );
}

export default App;
