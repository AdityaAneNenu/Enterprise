import { Link } from "wouter";
import { motion } from "framer-motion";
import { TbBrandGithub, TbBrandX, TbBrandLinkedin, TbBrandInstagram, TbMail, TbPhone, TbMapPin, TbArrowUpRight } from "react-icons/tb";

const sitemap = [
  {
    title: "Company",
    links: [
      { label: "About", href: "/about" },
      { label: "Services", href: "/services" },
      { label: "Portfolio", href: "/portfolio" },
      { label: "Blog", href: "/blog" },
      { label: "FAQ", href: "/faq" },
      { label: "Careers", href: "/careers" },
      { label: "Contact", href: "/contact" },
    ],
  },
  {
    title: "Tools",
    links: [
      { label: "Pricing", href: "/pricing" },
      { label: "Our Process", href: "/process" },
      { label: "ROI Calculator", href: "/roi-calculator" },
      { label: "Compare Us", href: "/compare" },
      { label: "Tech Stack", href: "/tech-stack" },
      { label: "Transformations", href: "/transformations" },
      { label: "Availability", href: "/availability" },
    ],
  },
  {
    title: "Services",
    links: [
      { label: "Web Development", href: "/services" },
      { label: "Mobile Apps", href: "/services" },
      { label: "UI / UX Design", href: "/services" },
      { label: "Cloud & DevOps", href: "/services" },
      { label: "Data & Analytics", href: "/services" },
    ],
  },
];

const socials = [
  { icon: TbBrandGithub, href: "https://github.com/forgestudio", label: "GitHub" },
  { icon: TbBrandX, href: "https://twitter.com/forgestudio", label: "Twitter / X" },
  { icon: TbBrandLinkedin, href: "https://linkedin.com/company/forgestudio", label: "LinkedIn" },
  { icon: TbBrandInstagram, href: "https://instagram.com/forgestudio", label: "Instagram" },
];

const contact = [
  { icon: TbMail, value: "hello@forgestudio.io", href: "mailto:hello@forgestudio.io" },
  { icon: TbPhone, value: "+91 98765 43210", href: "tel:+919876543210" },
  { icon: TbMapPin, value: "Bengaluru, India", href: "https://maps.google.com/?q=Bengaluru,India" },
];

export default function Footer() {
  return (
    <footer className="border-t border-border bg-background">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">

        {/* Main grid */}
        <div className="py-16 grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-[1.6fr_1fr_1fr_1fr] gap-12">

          {/* Brand column */}
          <div>
            <Link href="/">
              <div className="flex items-center gap-2.5 mb-5 w-fit">
                <div className="w-9 h-9 rounded-xl bg-primary flex items-center justify-center shadow-lg shadow-primary/20">
                  <span className="text-primary-foreground font-black text-base font-serif">F</span>
                </div>
                <span className="font-serif font-bold text-xl tracking-tight">Forge Studio</span>
              </div>
            </Link>

            <p className="text-sm text-muted-foreground leading-relaxed max-w-[260px] mb-6">
              A small, senior engineering and design team that partners with ambitious companies to build products worth using.
            </p>

            {/* Contact info */}
            <ul className="space-y-2.5 mb-6">
              {contact.map(({ icon: Icon, value, href }) => (
                <li key={value}>
                  <a
                    href={href}
                    className="flex items-center gap-2.5 text-sm text-muted-foreground hover:text-primary transition-colors group"
                  >
                    <Icon size={13} className="text-primary/60 flex-shrink-0" />
                    <span>{value}</span>
                  </a>
                </li>
              ))}
            </ul>

            {/* Newsletter */}
            <div className="mb-5">
              <p className="text-[10px] font-bold uppercase tracking-widest text-muted-foreground mb-2.5">Newsletter</p>
              <div className="flex gap-1.5">
                <input
                  type="email"
                  placeholder="your@email.com"
                  className="flex-1 min-w-0 px-3 py-2 rounded-lg border border-border bg-secondary text-xs placeholder:text-muted-foreground/40 focus:outline-none focus:border-primary/50 transition-colors"
                />
                <motion.button
                  whileHover={{ scale: 1.05 }}
                  whileTap={{ scale: 0.95 }}
                  className="px-3 py-2 rounded-lg bg-primary text-primary-foreground text-xs font-bold flex-shrink-0"
                >
                  →
                </motion.button>
              </div>
              <p className="text-[10px] text-muted-foreground/50 mt-1.5">2–4 articles a month. No spam.</p>
            </div>

            {/* Trust badges */}
            <div className="flex items-center gap-2 flex-wrap mb-4">
              <span className="px-2.5 py-1 rounded-lg bg-secondary text-[10px] font-semibold text-muted-foreground border border-border">
                ★ 4.9 on Clutch
              </span>
              <span className="px-2.5 py-1 rounded-lg bg-secondary text-[10px] font-semibold text-muted-foreground border border-border">
                G2 Top 10 Agency
              </span>
            </div>

            {/* Socials */}
            <div className="flex items-center gap-2">
              {socials.map(({ icon: Icon, href, label }) => (
                <motion.a
                  key={label}
                  href={href}
                  target="_blank"
                  rel="noopener noreferrer"
                  aria-label={label}
                  whileHover={{ scale: 1.12, y: -2 }}
                  whileTap={{ scale: 0.9 }}
                  className="p-2 rounded-lg bg-secondary text-muted-foreground hover:text-foreground hover:bg-secondary/80 transition-colors"
                >
                  <Icon size={15} />
                </motion.a>
              ))}
            </div>
          </div>

          {/* Sitemap columns */}
          {sitemap.map(({ title, links }) => (
            <div key={title}>
              <h4 className="text-xs font-bold uppercase tracking-widest text-muted-foreground mb-4">
                {title}
              </h4>
              <ul className="space-y-2.5">
                {links.map(({ label, href }) => (
                  <li key={label}>
                    <Link href={href}>
                      <span className="text-sm text-muted-foreground hover:text-primary transition-colors cursor-pointer">
                        {label}
                      </span>
                    </Link>
                  </li>
                ))}
              </ul>
            </div>
          ))}
        </div>

        {/* Bottom bar */}
        <div className="py-6 border-t border-border flex flex-col sm:flex-row items-center justify-between gap-3">
          <p className="text-xs text-muted-foreground">
            &copy; {new Date().getFullYear()} Forge Studio. All rights reserved.
          </p>
          <div className="flex items-center gap-4 flex-wrap justify-center sm:justify-end">
            <span className="text-xs text-muted-foreground">Made with care in Bengaluru 🇮🇳</span>
            <Link href="/privacy">
              <span className="text-xs text-muted-foreground hover:text-primary transition-colors cursor-pointer">Privacy Policy</span>
            </Link>
            <Link href="/terms">
              <span className="text-xs text-muted-foreground hover:text-primary transition-colors cursor-pointer">Terms of Service</span>
            </Link>
            <a
              href="/contact"
              className="inline-flex items-center gap-1 text-xs font-semibold text-primary hover:underline"
            >
              Start a project <TbArrowUpRight size={11} />
            </a>
          </div>
        </div>

      </div>
    </footer>
  );
}
