import { motion } from "framer-motion";
import { Link } from "wouter";
import { Shield, ArrowLeft } from "lucide-react";
import Footer from "@/components/Footer";
import Seo from "@/components/Seo";
import { makeBreadcrumb } from "@/lib/seo-helpers";

const fadeUp = {
  hidden: { opacity: 0, y: 20 },
  visible: { opacity: 1, y: 0, transition: { duration: 0.5, ease: "easeOut" as const } },
};
const stagger = { hidden: {}, visible: { transition: { staggerChildren: 0.08 } } };

const sections = [
  {
    title: "Information we collect",
    body: `When you fill out a contact form, request a project estimate, or book a discovery call on our website, we collect the information you provide — typically your name, email address, company name, and a description of your project.\n\nWe also collect standard server logs (IP address, browser type, pages visited, time of visit) through our hosting infrastructure. We do not use third-party tracking cookies or behavioural advertising platforms.`,
  },
  {
    title: "How we use your information",
    body: `We use the information you submit solely to respond to your enquiry, schedule meetings, send project proposals, and manage our client relationship with you.\n\nWe do not sell, rent, or share your personal information with third parties for marketing purposes. We may share information with sub-processors (e.g. email providers, scheduling tools) strictly to deliver our services. All sub-processors are contractually bound to handle your data securely.`,
  },
  {
    title: "Data retention",
    body: `We retain enquiry and project data for as long as necessary to fulfil the purpose it was collected for, or as required by applicable law. If you request deletion of your data, we will remove it within 30 days except where retention is required for legal or financial record-keeping obligations.`,
  },
  {
    title: "Cookies",
    body: `Our website uses only essential cookies required for the site to function (e.g. session state, theme preference). We do not use advertising or analytics cookies. You can disable cookies in your browser settings; this may affect some site functionality.`,
  },
  {
    title: "Your rights",
    body: `You have the right to access the personal data we hold about you, request corrections, request deletion, and object to processing. To exercise any of these rights, email us at hello@forgestudio.io. We will respond within 14 business days.\n\nIf you are located in the European Economic Area, you may also lodge a complaint with your local data protection authority.`,
  },
  {
    title: "Security",
    body: `We take reasonable technical and organisational measures to protect your data against unauthorised access, loss, or disclosure. All data in transit is encrypted via TLS. Access to personal data within our team is limited to people who need it to do their job.`,
  },
  {
    title: "Third-party links",
    body: `Our website may link to third-party websites (e.g. our GitHub, LinkedIn). We are not responsible for the privacy practices of those sites. Please review their privacy policies independently.`,
  },
  {
    title: "Changes to this policy",
    body: `We may update this policy occasionally. The "Last updated" date at the top of this page will reflect any changes. Continued use of the site after an update constitutes acceptance of the revised policy. For material changes we will notify active clients by email.`,
  },
  {
    title: "Contact",
    body: `For any privacy-related questions or requests, reach us at:\n\nForge Studio\nhello@forgestudio.io\n+91 98765 43210\nBengaluru, India`,
  },
];

export default function Privacy() {
  return (
    <div className="min-h-screen bg-background flex flex-col">
      <Seo
        title="Privacy Policy"
        description="How Forge Studio collects, uses, and protects your personal data. We collect only what we need and never sell it."
        path="/privacy"
        jsonLd={makeBreadcrumb([{ name: "Privacy Policy", href: "/privacy" }])}
      />
      <main className="flex-1 pt-[104px]">

        {/* Hero */}
        <section className="pt-16 pb-12 bg-secondary/30 border-b border-border">
          <div className="max-w-4xl mx-auto px-4 sm:px-6 lg:px-8">
            <motion.div initial="hidden" animate="visible" variants={stagger}>
              <motion.div variants={fadeUp} className="flex items-center gap-3 mb-5">
                <div className="p-2 rounded-xl bg-primary/10 border border-primary/20">
                  <Shield size={18} className="text-primary" />
                </div>
                <span className="text-xs font-bold uppercase tracking-widest text-primary">
                  Privacy Policy
                </span>
              </motion.div>
              <motion.h1 variants={fadeUp} className="font-serif text-4xl sm:text-5xl font-bold mb-4">
                How we handle your data
              </motion.h1>
              <motion.p variants={fadeUp} className="text-muted-foreground text-lg leading-relaxed max-w-2xl">
                We collect only what we need, use it only for the purpose stated, and never sell it. Short version: your data is yours.
              </motion.p>
              <motion.p variants={fadeUp} className="mt-4 text-sm text-muted-foreground">
                Last updated: <span className="font-medium text-foreground">1 May 2026</span>
              </motion.p>
            </motion.div>
          </div>
        </section>

        {/* Body */}
        <section className="py-16">
          <div className="max-w-4xl mx-auto px-4 sm:px-6 lg:px-8">
            <div className="grid grid-cols-1 lg:grid-cols-[220px_1fr] gap-12 items-start">

              {/* Sticky TOC */}
              <aside className="hidden lg:block sticky top-[112px]">
                <p className="text-xs font-bold uppercase tracking-widest text-muted-foreground mb-3">On this page</p>
                <nav className="space-y-1">
                  {sections.map(({ title }) => (
                    <a
                      key={title}
                      href={`#${title.toLowerCase().replace(/\s+/g, "-")}`}
                      className="block text-sm text-muted-foreground hover:text-primary transition-colors py-0.5"
                    >
                      {title}
                    </a>
                  ))}
                </nav>
              </aside>

              {/* Content */}
              <motion.div
                initial="hidden"
                animate="visible"
                variants={stagger}
                className="space-y-12"
              >
                {sections.map(({ title, body }) => (
                  <motion.div
                    key={title}
                    variants={fadeUp}
                    id={title.toLowerCase().replace(/\s+/g, "-")}
                  >
                    <h2 className="font-serif text-xl font-bold mb-3 text-foreground">{title}</h2>
                    <div className="space-y-3">
                      {body.split("\n\n").map((para, i) => (
                        <p key={i} className="text-muted-foreground leading-relaxed text-sm">
                          {para}
                        </p>
                      ))}
                    </div>
                  </motion.div>
                ))}

                {/* Back link */}
                <motion.div variants={fadeUp} className="pt-4 border-t border-border">
                  <Link href="/">
                    <span className="inline-flex items-center gap-2 text-sm text-muted-foreground hover:text-primary transition-colors cursor-pointer">
                      <ArrowLeft size={14} />
                      Back to Forge Studio
                    </span>
                  </Link>
                </motion.div>
              </motion.div>
            </div>
          </div>
        </section>
      </main>

      <Footer />
    </div>
  );
}
