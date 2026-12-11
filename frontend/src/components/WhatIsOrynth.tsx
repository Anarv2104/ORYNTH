import { motion } from "framer-motion";
import { useScrollAnimation } from "../lib/useScrollAnimation";
import { StatusLabel, type Availability } from "./ui/badge";

interface Capability {
  number: string;
  title: string;
  kind: string;
  statuses: { status: Availability; note?: string }[];
  text: string;
  outcome: string;
}

// Wording and status follow the product truth in docs/website-audit.md. Nothing here is enforced at runtime.
const capabilities: Capability[] = [
  {
    number: "01",
    title: "Identity & Passport",
    kind: "Product",
    statuses: [{ status: "preview" }],
    text: "Register an agent and bind its identity to an Ed25519 key it must prove it holds. Issue short-lived workload credentials with proof-of-possession. The Passport record gathers what Orynth has recorded about that identity, and labels what it has not.",
    outcome: "Know which agents exist, which key each one holds, and what each has actually proven.",
  },
  {
    number: "02",
    title: "Observability & Runtime Intelligence",
    kind: "Product",
    statuses: [{ status: "preview" }],
    text: "OpenTelemetry-based SDKs for TypeScript and Python, plus a LangGraph adapter, send traces to the Orynth Collector, where they are persisted. Views include System Pulse, Agent Graph, Decision Trail, Loop Watch, Handoff Health and Basic Blast Radius.",
    outcome: "Reconstruct what reported agents did, where work was delegated, and what failed.",
  },
  {
    number: "03",
    title: "Decision Intelligence",
    kind: "Shared capability across both products",
    statuses: [
      { status: "planned", note: "Foundational explanations, in development" },
      { status: "vision", note: "Advanced statistical and predictive analysis" },
    ],
    text: "Deterministic, evidence-backed explanations: what happened, why it deserves attention, what evidence supports it, what is unknown, and what to investigate next.",
    outcome: "Decide where to look next, knowing what the evidence does and does not cover.",
  },
];

export default function WhatIsOrynth() {
  const { ref, shouldAnimate } = useScrollAnimation({ threshold: 0.15, rootMargin: '-50px' });

  return (
    <section
      ref={ref as React.RefObject<HTMLElement>}
      id="capabilities"
      aria-labelledby="capabilities-title"
      className="flex flex-col justify-center px-5 sm:px-10 md:px-16 lg:px-20 xl:px-28 py-20 md:py-32 bg-[#000000]"
    >
      <motion.div
        initial={{ opacity: 0, y: 30 }}
        animate={shouldAnimate ? { opacity: 1, y: 0 } : { opacity: 0, y: 30 }}
        transition={{ duration: 0.5, ease: [0.23, 1, 0.32, 1] }}
        className="will-change-transform flex flex-col lg:flex-row lg:justify-between lg:items-end gap-6 lg:gap-12 mb-12 md:mb-16"
      >
        <h2 id="capabilities-title" className="text-[40px] sm:text-[52px] md:text-[64px] lg:text-[72px] xl:text-[80px] font-light leading-[0.95] tracking-[-0.02em]">
          <span className="text-neutral-100">WHAT IS</span>
          <br />
          <span className="text-neutral-400">ORYNTH</span>
        </h2>

        <p className="text-[13px] sm:text-sm leading-relaxed max-w-sm lg:text-right text-neutral-300">
          Two products and one shared capability. Each is labelled with where it stands today.
        </p>
      </motion.div>

      <div className="grid grid-cols-1 lg:grid-cols-3 gap-px bg-white/10 border border-white/10 rounded-xl overflow-hidden">
        {capabilities.map((item, index) => (
          <motion.article
            key={item.number}
            initial={{ opacity: 0, y: 30 }}
            animate={shouldAnimate ? { opacity: 1, y: 0 } : { opacity: 0, y: 30 }}
            transition={{ duration: 0.5, delay: 0.1 + index * 0.08, ease: [0.23, 1, 0.32, 1] }}
            className="will-change-transform bg-[#050505] p-6 sm:p-8 flex flex-col gap-5"
            aria-labelledby={`capability-${item.number}`}
          >
            <div className="flex items-baseline justify-between gap-4">
              <span aria-hidden="true" className="text-[36px] sm:text-[44px] font-light tracking-[-0.02em] text-neutral-400">
                {item.number}
              </span>
              <span className="text-[11px] uppercase tracking-[0.14em] text-neutral-400 text-right">{item.kind}</span>
            </div>

            <h3 id={`capability-${item.number}`} className="text-[20px] sm:text-[22px] font-normal tracking-[-0.01em] text-white">
              {item.title}
            </h3>

            <ul className="flex flex-col gap-2" aria-label="Availability">
              {item.statuses.map(({ status, note }) => (
                <li key={status} className="flex flex-col items-start gap-1">
                  <StatusLabel status={status} />
                  {note && <span className="text-[12px] text-neutral-400 pl-1">{note}</span>}
                </li>
              ))}
            </ul>

            <p className="text-[14px] sm:text-[15px] font-light leading-relaxed text-neutral-300">{item.text}</p>

            <p className="mt-auto pt-4 border-t border-white/10 text-[14px] leading-relaxed text-neutral-200">
              <span className="block text-[11px] uppercase tracking-[0.14em] text-neutral-400 mb-1">What you can do</span>
              {item.outcome}
            </p>
          </motion.article>
        ))}
      </div>
    </section>
  );
}
