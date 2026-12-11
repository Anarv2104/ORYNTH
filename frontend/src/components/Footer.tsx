import { motion } from "framer-motion";

const pageLinks = [
  { name: "Capabilities", href: "#capabilities" },
  { name: "Passport", href: "#passport" },
  { name: "Observability", href: "#observability" },
  { name: "Decision Intelligence", href: "#decisions" },
  { name: "Where we are", href: "#status" },
  { name: "FAQ", href: "#faq" },
];

// None of these destinations exist yet. They are listed as plain text marked "Coming soon"
// rather than as links to "#". The GitHub repository for this site is not a product resource.
const comingSoon = [
  { heading: "Developers", items: ["Documentation", "API reference", "GitHub"] },
  { heading: "Company", items: ["Privacy Policy", "Terms of Use", "Contact"] },
];

const reveal = (delay = 0) => ({
  initial: { opacity: 0, y: 20 },
  whileInView: { opacity: 1, y: 0 },
  transition: { duration: 0.6, delay, ease: "easeOut" as const },
  viewport: { once: true },
});

export default function Footer() {
  return (
    <footer className="relative bg-[#050505] pt-20 md:pt-28 pb-8">
      <div aria-hidden="true" className="absolute top-0 left-0 right-0 h-px bg-linear-to-r from-transparent via-white/10 to-transparent" />

      <div className="px-5 sm:px-10 md:px-16 lg:px-20 xl:px-28">
        <div className="max-w-7xl mx-auto">
          <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-12 gap-12 lg:gap-8 mb-16 md:mb-24">
            <motion.div className="lg:col-span-4" {...reveal()}>
              {/* 2.svg is the existing mark; the approved compact mark is still outstanding. */}
              <div className="flex items-center gap-3 mb-5">
                <img src="/2.svg" alt="" className="w-7 h-7" />
                <span className="text-[13px] tracking-[0.15em] uppercase text-white font-light">ORYNTH</span>
              </div>
              <p className="text-[14px] text-neutral-300 font-light leading-[1.7] max-w-xs">
                Identity, observability and evidence-backed explanations for autonomous AI agents.
              </p>
            </motion.div>

            <motion.nav aria-labelledby="footer-page-heading" className="lg:col-span-3" {...reveal(0.1)}>
              <h2 id="footer-page-heading" className="text-[11px] tracking-[0.15em] uppercase text-neutral-400 font-light mb-5">
                On this page
              </h2>
              <ul className="space-y-3">
                {pageLinks.map((link) => (
                  <li key={link.href}>
                    <a href={link.href} className="text-[14px] text-neutral-300 font-light hover:text-white transition-colors duration-300 rounded-sm">
                      {link.name}
                    </a>
                  </li>
                ))}
              </ul>
            </motion.nav>

            {comingSoon.map((group, i) => (
              <motion.div key={group.heading} className="lg:col-span-2" {...reveal(0.2 + i * 0.1)}>
                <h2 className="text-[11px] tracking-[0.15em] uppercase text-neutral-400 font-light mb-5">{group.heading}</h2>
                <ul className="space-y-3">
                  {group.items.map((item) => (
                    <li key={item} className="text-[14px] text-neutral-400 font-light">
                      {item} <span className="text-[11px] text-neutral-400">(coming soon)</span>
                    </li>
                  ))}
                </ul>
              </motion.div>
            ))}
          </div>

          <p className="mb-12 md:mb-16 text-[12px] text-neutral-400 font-light tracking-wide">
            In development preview. Not generally available.
          </p>

          {/* Large decorative wordmark */}
          <div aria-hidden="true" className="relative overflow-hidden">
            <motion.div
              initial={{ opacity: 0, y: 40 }}
              whileInView={{ opacity: 1, y: 0 }}
              transition={{ duration: 1, ease: "easeOut" }}
              viewport={{ once: true }}
              className="flex items-center gap-4 md:gap-8"
            >
              <img src="/2.svg" alt="" className="w-16 h-16 sm:w-32 sm:h-32 md:w-40 md:h-40 lg:w-48 lg:h-48 opacity-[0.08]" />
              <span
                className="text-[56px] sm:text-[80px] md:text-[120px] lg:text-[160px] xl:text-[200px] font-light tracking-[-0.02em] leading-none"
                style={{ color: 'rgba(255, 255, 255, 0.06)' }}
              >
                ORYNTH
              </span>
            </motion.div>
          </div>

          <div className="mt-8 md:mt-12 flex flex-col sm:flex-row sm:items-center sm:justify-between gap-4">
            <p className="text-[12px] text-neutral-400 font-light">© 2026 Orynth. All rights reserved.</p>
            <p className="text-[12px] text-neutral-400 font-light tracking-wide">
              Detection-first: Orynth does not block or enforce runtime actions.
            </p>
          </div>
        </div>
      </div>
    </footer>
  );
}
