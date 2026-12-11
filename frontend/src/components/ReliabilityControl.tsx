import { motion } from "framer-motion";
import { StatusLabel, type Availability } from "./ui/badge";

// "Where we are". This component previously carried "CONSISTENT GUARANTEES", "MINUTES NOT MONTHS"
// and "Deploy identity enforcement", none of which are supported (see docs/website-audit.md).
const columns: { status: Availability; items: string[] }[] = [
  {
    status: "preview",
    items: [
      "Agent registration with Ed25519 key possession bound to the identity",
      "Short-lived workload credentials with proof-of-possession",
      "A1 attestation (authenticated self-report)",
      "Passport record (passport-read.v1); trust state REGISTERED",
      "OpenTelemetry-based SDKs for TypeScript and Python, a LangGraph adapter, and the Collector",
      "Persisted traces with System Pulse, Agent Graph, Decision Trail, Loop Watch, Handoff Health and Basic Blast Radius",
    ],
  },
  {
    status: "planned",
    items: [
      "Full Passport lifecycle: ATTESTING, ACTIVE, REVIEW_REQUIRED, RESTRICTED, SUSPENDED, REVOKED",
      "A2 corroboration",
      "Public verification",
      "Foundational Decision Intelligence (in development)",
    ],
  },
  {
    status: "vision",
    items: [
      "Advanced Decision Intelligence: statistical and predictive analysis",
      "Governance of autonomous agents, built on the evidence gathered first",
    ],
  },
];

export default function ReliabilityControl() {
  return (
    <section
      id="status"
      aria-labelledby="status-title"
      className="flex flex-col px-5 sm:px-10 md:px-16 lg:px-20 xl:px-28 py-20 md:py-32 bg-[#0a0a0a] border-t border-white/10"
    >
      <div className="flex flex-col lg:flex-row lg:justify-between lg:items-end gap-6 lg:gap-16 mb-12 md:mb-16">
        <motion.h2
          id="status-title"
          initial={{ opacity: 0, y: 30 }}
          whileInView={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.8, ease: [0.23, 1, 0.32, 1] }}
          viewport={{ once: true, amount: 0.3 }}
          className="text-[40px] sm:text-[52px] md:text-[60px] lg:text-[68px] font-light leading-[0.95] tracking-[-0.02em]"
        >
          <span className="text-neutral-100">WHERE</span>
          <br />
          <span className="text-neutral-400">WE ARE</span>
        </motion.h2>
        <p className="text-[13px] sm:text-sm leading-relaxed max-w-md lg:text-right text-neutral-300">
          &ldquo;Development preview&rdquo; means the capability exists and is exercised in development. It is not
          generally available, and nothing on this page is a production-readiness claim.
        </p>
      </div>

      <div className="grid grid-cols-1 md:grid-cols-3 gap-px bg-white/10 border border-white/10 rounded-xl overflow-hidden">
        {columns.map((column, index) => (
          <motion.div
            key={column.status}
            initial={{ opacity: 0, y: 24 }}
            whileInView={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.6, delay: index * 0.08, ease: [0.23, 1, 0.32, 1] }}
            viewport={{ once: true, amount: 0.2 }}
            className="bg-[#0a0a0a] p-6 sm:p-8"
          >
            <h3 className="mb-6"><StatusLabel status={column.status} /></h3>
            <ul className="flex flex-col gap-3">
              {column.items.map((item) => (
                <li key={item} className="flex gap-3 text-[14px] leading-relaxed text-neutral-200">
                  <span aria-hidden="true" className="mt-2.5 w-1.5 h-px bg-neutral-400 shrink-0" />
                  {item}
                </li>
              ))}
            </ul>
          </motion.div>
        ))}
      </div>
    </section>
  );
}
