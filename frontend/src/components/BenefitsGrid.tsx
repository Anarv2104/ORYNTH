import { motion } from "framer-motion";

const iconProps = {
  width: 28, height: 28, viewBox: "0 0 24 24", fill: "none", stroke: "currentColor",
  strokeWidth: 1.25, strokeLinecap: "round" as const, strokeLinejoin: "round" as const, "aria-hidden": true,
};

// Every item describes something in the development preview. Earlier claims about authority
// boundaries, built-in safeguards and integration-free interoperability were removed (see audit).
const benefits = [
  {
    icon: <svg {...iconProps}><circle cx="12" cy="8" r="4" /><path d="M4 21c0-4 4-6 8-6s8 2 8 6" /></svg>,
    title: "Know which agents exist",
    description: "Register each agent and keep one record of its identity, its bound key and the credentials issued to it.",
  },
  {
    icon: <svg {...iconProps}><circle cx="8" cy="15" r="4" /><path d="M10.8 12.2L20 3M17 6l3 3M15 8l2 2" /></svg>,
    title: "Tie activity to a key",
    description: "Short-lived workload credentials require proof-of-possession of the Ed25519 key bound to the identity.",
  },
  {
    icon: <svg {...iconProps}><path d="M4 4h16v12H8l-4 4z" /></svg>,
    title: "Read self-reports for what they are",
    description: "A1 attestation is shown as authenticated self-report, never as independent verification.",
  },
  {
    icon: <svg {...iconProps}><circle cx="5" cy="12" r="2" /><circle cx="19" cy="6" r="2" /><circle cx="19" cy="18" r="2" /><path d="M7 11l10-4M7 13l10 4" /></svg>,
    title: "Follow delegation",
    description: "See where work was handed between reported agents, and which handoffs could not be matched to a receiving run.",
  },
  {
    icon: <svg {...iconProps}><path d="M12 3v6M12 15v6M3 12h6M15 12h6" /><circle cx="12" cy="12" r="2" /></svg>,
    title: "Investigate what followed",
    description: "See observed downstream runs and later recorded failures, without treating reachability as cause or impact.",
  },
  {
    icon: <svg {...iconProps}><circle cx="12" cy="12" r="9" strokeDasharray="3 3" /><path d="M12 8v5M12 16h.01" /></svg>,
    title: "See what is missing",
    description: "Gaps in telemetry and unreported outcomes are shown as unknowns rather than filled in.",
  },
];

export default function BenefitsGrid() {
  return (
    <section aria-labelledby="benefits-title" className="flex flex-col justify-center px-5 sm:px-10 md:px-16 lg:px-20 xl:px-28 py-20 md:py-32 bg-[#000000] border-t border-white/10">
      <div className="flex flex-col lg:flex-row lg:justify-between lg:items-end gap-6 lg:gap-16 mb-14 md:mb-20">
        <motion.h2
          id="benefits-title"
          initial={{ opacity: 0, y: 30 }}
          whileInView={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.8, ease: [0.23, 1, 0.32, 1] }}
          viewport={{ once: true, amount: 0.3 }}
          className="text-[40px] sm:text-[52px] md:text-[64px] lg:text-[72px] xl:text-[80px] font-light leading-[0.95] tracking-[-0.02em]"
        >
          <span className="text-neutral-100">WHAT TEAMS</span>
          <br />
          <span className="text-neutral-400">CAN DO</span>
        </motion.h2>

        <motion.p
          initial={{ opacity: 0, y: 20 }}
          whileInView={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.8, delay: 0.2, ease: [0.23, 1, 0.32, 1] }}
          viewport={{ once: true, amount: 0.5 }}
          className="text-[13px] sm:text-sm leading-relaxed max-w-sm lg:text-right text-neutral-300"
        >
          Built on what Orynth records today. Everything listed here is part of the development preview.
        </motion.p>
      </div>

      <ul className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-px bg-white/10 border border-white/10">
        {benefits.map((benefit, index) => (
          <motion.li
            key={benefit.title}
            initial={{ opacity: 0, y: 30 }}
            whileInView={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.7, delay: 0.05 * index, ease: [0.23, 1, 0.32, 1] }}
            viewport={{ once: true, amount: 0.2 }}
            className="bg-[#000000] p-6 sm:p-8 md:p-10 flex flex-col"
          >
            <div className="text-neutral-400 mb-6">{benefit.icon}</div>
            <h3 className="text-[18px] sm:text-[19px] md:text-[20px] font-light mb-3 tracking-[-0.01em] text-neutral-100">{benefit.title}</h3>
            <p className="text-[14px] leading-[1.6] font-light text-neutral-300">{benefit.description}</p>
          </motion.li>
        ))}
      </ul>
    </section>
  );
}
