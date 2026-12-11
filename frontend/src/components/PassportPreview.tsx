import { motion } from "framer-motion";
import { IllustrativeTag, SectionBadge, StatusLabel } from "./ui/badge";

const ease = [0.23, 1, 0.32, 1] as const;

interface PassportRow {
  label: string;
  /** Field path in the passport-read.v1 read model. */
  field: string;
  value: string;
  note?: string;
}

// ILLUSTRATIVE VALUES ONLY. Field paths are real passport-read.v1 fields; the values are invented
// for this example and do not describe any real agent. There is no separate Passport id and no
// issuer field in passport-read.v1, so neither is shown.
const rows: PassportRow[] = [
  { label: "Reported label", field: "identity.external_agent_label", value: "invoice-triage-agent", note: "Supplied at registration, not verified" },
  { label: "Agent identity id", field: "agent_identity_id", value: "5d2f8c1a-7e4b-4c9d-9a31-0f6e2b8d4c17" },
  { label: "Trust state", field: "passport.trust_state", value: "REGISTERED", note: "The only state built so far" },
  { label: "Revision", field: "passport.revision", value: "1" },
  { label: "Key state", field: "keys.items[].state", value: "BOUND" },
  { label: "Workload credentials", field: "credentials", value: "1 unexpired · 12 expired · 0 invalidated" },
  { label: "Attestation", field: "attestation.level · attestation.basis", value: "A1 · Authenticated self-report" },
  { label: "Independent verification", field: "attestation.independent_verification", value: "Not established", note: "false" },
  { label: "Observability association", field: "association.items[].receipt_state", value: "1 receipt · CURRENT", note: "A receipt, not a health check" },
  { label: "Evidence", field: "evidence.accepted_results", value: "4 accepted results", note: "Accepted is not the same as safe" },
  { label: "Audit checkpoint coverage", field: "audit.covered_by_checkpoint", value: "Covered", note: "true" },
];

const notBuilt = ["transitions", "capabilities", "behaviour", "review", "containment", "disclosure", "public_ledger"];

export default function PassportPreview() {
  return (
    <section
      id="passport"
      aria-labelledby="passport-title"
      className="px-5 sm:px-10 md:px-16 lg:px-20 xl:px-28 py-20 md:py-32 bg-[#050505] border-t border-white/10"
    >
      <div className="max-w-7xl mx-auto grid grid-cols-1 lg:grid-cols-[minmax(0,5fr)_minmax(0,7fr)] gap-12 lg:gap-16 items-start">
        <motion.div
          initial={{ opacity: 0, y: 24 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true, amount: 0.3 }}
          transition={{ duration: 0.6, ease }}
          className="lg:sticky lg:top-32"
        >
          <SectionBadge className="mb-6">Identity &amp; Passport</SectionBadge>
          <h2 id="passport-title" className="text-[32px] sm:text-[40px] md:text-[48px] font-light leading-[1.05] tracking-[-0.02em] text-white mb-6">
            The Passport record
          </h2>
          <StatusLabel status="preview" className="mb-6" />
          <p className="text-[15px] sm:text-base leading-relaxed text-neutral-300 mb-5">
            A Passport is a read model of what Orynth has recorded about one agent identity. Each part
            reports its own source. There is no score and no combined verdict, and a part Orynth has not
            built yet says so.
          </p>
          <p className="text-[15px] sm:text-base leading-relaxed text-neutral-300 mb-8">
            A1 attestation means the agent&rsquo;s bound key signed what it reported about itself. That is
            authenticated self-report. It is not independent verification.
          </p>
          <div className="border-t border-white/10 pt-6">
            <StatusLabel status="planned" className="mb-3" />
            <p className="text-[14px] leading-relaxed text-neutral-300">
              The full lifecycle (ATTESTING, ACTIVE, REVIEW_REQUIRED, RESTRICTED, SUSPENDED, REVOKED),
              A2 corroboration, and public verification.
            </p>
          </div>
        </motion.div>

        {/* Single-sided digital record: no reverse side, no physical-card material, no chip or barcode. */}
        <motion.figure
          initial={{ opacity: 0, y: 24 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true, amount: 0.15 }}
          transition={{ duration: 0.7, delay: 0.1, ease }}
          className="rounded-2xl border border-white/15 bg-[#0c0c0c] shadow-[0_24px_60px_-24px_rgba(0,0,0,0.9)] overflow-hidden"
          aria-labelledby="passport-card-caption"
        >
          <div className="flex flex-wrap items-center justify-between gap-3 px-5 sm:px-7 py-4 border-b border-white/10">
            <div className="flex items-center gap-3">
              <span className="text-[13px] tracking-[0.2em] uppercase text-white">Passport</span>
              <code className="text-[12px] text-neutral-400 font-mono">passport-read.v1</code>
            </div>
            <IllustrativeTag />
          </div>

          <dl className="divide-y divide-white/10">
            {rows.map((row) => (
              <div key={row.field} className="grid grid-cols-1 sm:grid-cols-[minmax(0,2fr)_minmax(0,3fr)] gap-1 sm:gap-6 px-5 sm:px-7 py-3.5">
                <dt className="min-w-0">
                  <span className="block text-[13px] text-neutral-200">{row.label}</span>
                  <code className="block text-[11px] text-neutral-400 font-mono break-all">{row.field}</code>
                </dt>
                <dd className="min-w-0">
                  <span className="block text-[14px] text-white font-mono break-all">{row.value}</span>
                  {row.note && <span className="block text-[12px] text-neutral-400">{row.note}</span>}
                </dd>
              </div>
            ))}
          </dl>

          <div className="px-5 sm:px-7 py-4 border-t border-white/10 bg-white/2">
            <p className="text-[12px] leading-relaxed text-neutral-400">
              Reported as <code className="font-mono text-neutral-300">not_available</code> because they are not built yet:{" "}
              {notBuilt.map((name, i) => (
                <span key={name}>
                  <code className="font-mono text-neutral-300">{name}</code>
                  {i < notBuilt.length - 1 ? ", " : "."}
                </span>
              ))}
            </p>
          </div>

          <figcaption id="passport-card-caption" className="px-5 sm:px-7 py-3 border-t border-white/10 text-[12px] text-neutral-400">
            Illustrative example. Field names are from passport-read.v1; the values are invented and describe no real agent.
          </figcaption>
        </motion.figure>
      </div>
    </section>
  );
}
