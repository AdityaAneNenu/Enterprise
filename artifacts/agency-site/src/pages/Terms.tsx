import { motion } from "framer-motion";
import { Link } from "wouter";
import { FileText, ArrowLeft } from "lucide-react";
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
    title: "Services",
    body: `Forge Studio provides custom software design and engineering services to clients worldwide. The specific scope, deliverables, timeline, and fees for each engagement are defined in a separate Statement of Work (SOW) or project proposal agreed upon by both parties before work begins.\n\nWe reserve the right to decline any project at our sole discretion.`,
  },
  {
    title: "Payment terms",
    body: `Our standard payment structure is 40% upon project commencement, 40% at a mutually agreed mid-project milestone, and 20% upon delivery. For larger engagements we may agree to monthly milestone billing.\n\nInvoices are due within 14 days of issue. Late payments accrue interest at 1.5% per month. Work may be paused on overdue accounts after 7 days written notice.`,
  },
  {
    title: "Intellectual property",
    body: `Upon receipt of full payment, Forge Studio assigns all intellectual property rights in the custom deliverables to the client. This includes source code, designs, and documentation created specifically for that engagement.\n\nForge Studio retains ownership of any pre-existing tools, frameworks, libraries, or general know-how used in the delivery of services. We grant the client a perpetual, royalty-free licence to use these as part of the delivered product.\n\nForge Studio may reference the project in its portfolio and marketing materials unless the client requests confidentiality in writing prior to project commencement.`,
  },
  {
    title: "Confidentiality",
    body: `Both parties agree to keep confidential any non-public information shared during the engagement, including business plans, technical architecture, pricing, and client data. This obligation survives termination of the engagement for a period of two years.\n\nConfidentiality does not apply to information that is or becomes publicly known through no fault of the receiving party, or that the receiving party is required to disclose by law.`,
  },
  {
    title: "Revisions and scope changes",
    body: `Our proposals include a defined number of revision rounds within scope. Requests that materially expand the agreed scope will be quoted separately and require written approval before work proceeds.\n\nScope changes that affect timeline or cost will be communicated promptly with a revised estimate.`,
  },
  {
    title: "Warranties and liability",
    body: `Forge Studio warrants that deliverables will conform to the agreed specifications at the time of handover. We will remedy defects caused by our work at no additional charge for 30 days after delivery.\n\nWe do not warrant that deliverables will be error-free in all environments or that third-party services (APIs, cloud providers) will operate without interruption.\n\nOur total liability for any claim arising from services rendered is limited to the total fees paid by the client for the relevant engagement. We are not liable for indirect, consequential, or punitive damages.`,
  },
  {
    title: "Termination",
    body: `Either party may terminate an engagement with 14 days written notice. Upon termination, the client is liable for payment for all work completed up to the termination date. Forge Studio will deliver all completed work upon receipt of outstanding payment.\n\nIn the event of material breach by either party that is not remedied within 7 days of written notice, the non-breaching party may terminate immediately.`,
  },
  {
    title: "Governing law",
    body: `These terms are governed by the laws of India. Any disputes arising from these terms or our services shall be subject to the exclusive jurisdiction of the courts of Bengaluru, Karnataka, India.\n\nBoth parties agree to attempt good-faith resolution of any dispute before initiating formal proceedings.`,
  },
  {
    title: "Changes to these terms",
    body: `We may update these terms from time to time. The "Last updated" date reflects the most recent revision. Continued use of our services after an update constitutes acceptance. For active engagements, material changes will be communicated in writing.`,
  },
  {
    title: "Contact",
    body: `For any questions about these terms, contact us at:\n\nForge Studio\nhello@forgestudio.io\n+91 98765 43210\nBengaluru, India`,
  },
];

export default function Terms() {
  return (
    <div className="min-h-screen bg-background flex flex-col">
      <Seo
        title="Terms of Service"
        description="The terms governing how Forge Studio works with clients — payment structure, intellectual property, confidentiality, scope changes, and governing law."
        path="/terms"
        jsonLd={makeBreadcrumb([{ name: "Terms of Service", href: "/terms" }])}
      />
      <main className="flex-1 pt-[104px]">

        {/* Hero */}
        <section className="pt-16 pb-12 bg-secondary/30 border-b border-border">
          <div className="max-w-4xl mx-auto px-4 sm:px-6 lg:px-8">
            <motion.div initial="hidden" animate="visible" variants={stagger}>
              <motion.div variants={fadeUp} className="flex items-center gap-3 mb-5">
                <div className="p-2 rounded-xl bg-primary/10 border border-primary/20">
                  <FileText size={18} className="text-primary" />
                </div>
                <span className="text-xs font-bold uppercase tracking-widest text-primary">
                  Terms of Service
                </span>
              </motion.div>
              <motion.h1 variants={fadeUp} className="font-serif text-4xl sm:text-5xl font-bold mb-4">
                How we work together
              </motion.h1>
              <motion.p variants={fadeUp} className="text-muted-foreground text-lg leading-relaxed max-w-2xl">
                Plain-language terms for every engagement. No legalese for its own sake — just clear rules that protect both sides.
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
