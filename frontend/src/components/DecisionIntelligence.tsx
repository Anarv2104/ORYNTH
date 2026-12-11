import { motion } from "framer-motion";
import { IllustrativeTag, SectionBadge, StatusLabel } from "./ui/badge";

const ease = [0.23, 1, 0.32, 1] as const;

// ILLUSTRATIVE. One explanation, shaped the way Decision Intelligence explanations are structured.
// It never asserts that an agent "failed" when the evidence only shows a gap.
const explanation = [
  { heading: "What happened", text: "One reported handoff could not be matched to a receiving run." },
  {
    heading: "Why it deserves attention",
    text: "The delegated work may never have started, or the receiving agent's telemetry may not have arrived. The evidence alone cannot tell these apart.",
  },
  {
    heading: "Evidence",
    text: "A handoff recorded by the sending run, naming a target. No run from that target was matched to it.",
  },
  {
    heading: "What is unknown",
    text: "Whether the target received the work. Outcome completion cannot be established, because outcomes were not reported.",
  },
  {
    heading: "Investigate next",
    text: "Check whether the target received the delegated work and whether its telemetry was delivered.",
  },
];

export default function DecisionIntelligence() {
  return (
    <section
      id="decisions"
      aria-labelledby="decisions-title"
      className="px-5 sm:px-10 md:px-16 lg:px-20 xl:px-28 py-20 md:py-32 bg-[#050505] border-t border-white/10"
    >
      <div className="max-w-7xl mx-auto grid grid-cols-1 lg:grid-cols-[minmax(0,5fr)_minmax(0,7fr)] gap-12 lg:gap-16 items-start">
        <motion.div
          initial={{ opacity: 0, y: 24 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true, amount: 0.3 }}
          transition={{ duration: 0.6, ease }}
        >
          <SectionBadge className="mb-6">Decision Intelligence</SectionBadge>
          <h2 id="decisions-title" className="text-[32px] sm:text-[40px] md:text-[48px] font-light leading-[1.05] tracking-[-0.02em] text-white mb-6">
            Explanations that show their evidence
          </h2>
          <p className="text-[15px] sm:text-base leading-relaxed text-neutral-300 mb-6">
            Decision Intelligence is a capability shared by both products, not a separate product. It turns recorded
            evidence into deterministic explanations: what happened, why it deserves attention, what supports it, what
            is unknown, and what to investigate next.
          </p>
          <ul className="flex flex-col gap-3">
            <li className="flex flex-col items-start gap-1">
              <StatusLabel status="planned" />
              <span className="text-[13px] text-neutral-400 pl-1">Foundational explanations, in development</span>
            </li>
            <li className="flex flex-col items-start gap-1">
              <StatusLabel status="vision" />
              <span className="text-[13px] text-neutral-400 pl-1">Advanced statistical and predictive analysis</span>
            </li>
          </ul>
        </motion.div>

        <motion.figure
          initial={{ opacity: 0, y: 24 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true, amount: 0.15 }}
          transition={{ duration: 0.7, delay: 0.1, ease }}
          className="rounded-2xl border border-white/15 bg-[#0c0c0c] overflow-hidden"
          aria-labelledby="decision-caption"
        >
          <div className="flex flex-wrap items-center justify-between gap-3 px-5 sm:px-7 py-4 border-b border-white/10">
            <span className="text-[13px] text-neutral-200">Explanation</span>
            <IllustrativeTag />
          </div>
          <dl className="divide-y divide-white/10">
            {explanation.map((row) => (
              <div key={row.heading} className="grid grid-cols-1 sm:grid-cols-[minmax(0,2fr)_minmax(0,5fr)] gap-1 sm:gap-6 px-5 sm:px-7 py-4">
                <dt className="text-[12px] uppercase tracking-[0.14em] text-neutral-400 pt-0.5">{row.heading}</dt>
                <dd className="text-[15px] leading-relaxed text-neutral-100">{row.text}</dd>
              </div>
            ))}
          </dl>
          <figcaption id="decision-caption" className="px-5 sm:px-7 py-3 border-t border-white/10 text-[12px] text-neutral-400">
            Illustrative example of the structure of an explanation. It is not output from a real system.
          </figcaption>
        </motion.figure>
      </div>
    </section>
  );
}
