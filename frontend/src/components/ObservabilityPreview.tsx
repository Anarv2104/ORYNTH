import { motion, useReducedMotion } from "framer-motion";
import { IllustrativeTag, SectionBadge, StatusLabel } from "./ui/badge";

const ease = [0.23, 1, 0.32, 1] as const;

const questions = [
  "What happened?",
  "Which reported agents participated?",
  "Where was work delegated?",
  "What failed?",
  "What happened downstream?",
  "What information is missing?",
  "What should you investigate next?",
];

const views = [
  { name: "System Pulse", text: "An overview of recent activity across reported agents." },
  { name: "Agent Graph", text: "Which reported agents and tools interacted, drawn from persisted traces." },
  { name: "Decision Trail", text: "The ordered steps a run recorded." },
  { name: "Loop Watch", text: "Repeated patterns that may indicate an agent is looping." },
  { name: "Handoff Health", text: "Delegations between agents, and whether each reported handoff matched a receiving run." },
  { name: "Basic Blast Radius", text: "Observed downstream runs, later recorded failures, potentially reachable targets and missing evidence." },
];

const FAILURE = "#f87171"; // the one semantic colour in this graphic: a recorded failure

function Node({ x, y, label, variant = "observed" }: { x: number; y: number; label: string; variant?: "observed" | "unmatched" | "reachable" }) {
  const dash = variant === "unmatched" ? "6 5" : variant === "reachable" ? "2 4" : undefined;
  return (
    <g>
      <rect x={x - 75} y={y - 22} width={150} height={44} rx={8} fill="#111" stroke={variant === "observed" ? "#d4d4d4" : "#a3a3a3"} strokeWidth={1.25} strokeDasharray={dash} />
      <text x={x} y={y + 5} textAnchor="middle" fontSize={14} fill={variant === "observed" ? "#fafafa" : "#d4d4d4"} fontFamily="ui-monospace, SFMono-Regular, Menlo, monospace">
        {label}
      </text>
    </g>
  );
}

function AgentGraph() {
  const reduceMotion = useReducedMotion();
  const draw = reduceMotion
    ? {}
    : { initial: { pathLength: 0 }, whileInView: { pathLength: 1 }, viewport: { once: true, amount: 0.4 }, transition: { duration: 0.9, ease } };
  const fade = reduceMotion
    ? {}
    : { initial: { opacity: 0 }, whileInView: { opacity: 1 }, viewport: { once: true, amount: 0.4 }, transition: { duration: 0.6, delay: 0.7, ease } };

  return (
    <svg viewBox="0 0 440 420" className="w-full h-auto" role="img" aria-labelledby="graph-title graph-desc">
      <title id="graph-title">Illustrative agent graph</title>
      <desc id="graph-desc">
        An invented example. The planner agent handed work to researcher, and a receiving run was observed. It also
        reported a handoff to billing-agent, but no receiving run was matched and no telemetry was received from
        billing-agent. Researcher&apos;s work led to an observed downstream run of summarizer, which later recorded a
        failure. Report-store is potentially reachable from summarizer; that is not evidence it was affected.
      </desc>

      {/* Edges */}
      <motion.path d="M220 62 C220 100 105 100 105 138" fill="none" stroke="#d4d4d4" strokeWidth={1.5} {...draw} />
      <motion.path d="M105 182 L105 258" fill="none" stroke="#d4d4d4" strokeWidth={1.5} {...draw} />
      <motion.g {...fade}>
        <path d="M220 62 C220 100 335 100 335 138" fill="none" stroke="#a3a3a3" strokeWidth={1.5} strokeDasharray="6 5" />
        <path d="M105 302 L105 358" fill="none" stroke="#a3a3a3" strokeWidth={1.5} strokeDasharray="2 4" />
        <circle cx={290} cy={104} r={11} fill="#0a0a0a" stroke="#a3a3a3" />
        <text x={290} y={109} textAnchor="middle" fontSize={14} fill="#e5e5e5">?</text>
      </motion.g>

      {/* Edge labels */}
      <text x={60} y={104} fontSize={11} fill="#a3a3a3">handoff, matched</text>
      <text x={115} y={224} fontSize={11} fill="#a3a3a3">observed downstream run</text>
      <text x={115} y={334} fontSize={11} fill="#a3a3a3">potentially reachable</text>

      <Node x={220} y={40} label="planner" />
      <Node x={105} y={160} label="researcher" />
      <Node x={335} y={160} label="billing-agent" variant="unmatched" />
      <Node x={105} y={280} label="summarizer" />
      <Node x={105} y={380} label="report-store" variant="reachable" />

      {/* Missing evidence */}
      <text x={335} y={200} textAnchor="middle" fontSize={11} fill="#d4d4d4">no receiving run matched</text>
      <text x={335} y={216} textAnchor="middle" fontSize={11} fill="#a3a3a3">telemetry: none received</text>

      {/* Recorded failure */}
      <motion.g {...fade}>
        <circle cx={196} cy={280} r={9} fill="none" stroke={FAILURE} strokeWidth={1.5} />
        <path d="M192 276 L200 284 M200 276 L192 284" stroke={FAILURE} strokeWidth={1.5} />
        <text x={212} y={284} fontSize={12} fill={FAILURE}>recorded failure</text>
      </motion.g>
    </svg>
  );
}

export default function ObservabilityPreview() {
  return (
    <section
      id="observability"
      aria-labelledby="observability-title"
      className="px-5 sm:px-10 md:px-16 lg:px-20 xl:px-28 py-20 md:py-32 bg-[#000000] border-t border-white/10"
    >
      <div className="max-w-7xl mx-auto">
        <motion.div
          initial={{ opacity: 0, y: 24 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true, amount: 0.3 }}
          transition={{ duration: 0.6, ease }}
          className="mb-12 md:mb-16 max-w-3xl"
        >
          <SectionBadge className="mb-6">Observability &amp; Runtime Intelligence</SectionBadge>
          <h2 id="observability-title" className="text-[32px] sm:text-[40px] md:text-[48px] font-light leading-[1.05] tracking-[-0.02em] text-white mb-6">
            See what reported agents actually did
          </h2>
          <StatusLabel status="preview" className="mb-6" />
          <p className="text-[15px] sm:text-base leading-relaxed text-neutral-300">
            Instrument agents with OpenTelemetry-based SDKs for TypeScript and Python, or the LangGraph adapter.
            Traces go to the Orynth Collector and are persisted, so a run can be examined after the fact.
          </p>
        </motion.div>

        <div className="grid grid-cols-1 lg:grid-cols-2 gap-12 lg:gap-16 items-start">
          <div>
            <h3 className="text-[13px] uppercase tracking-[0.16em] text-neutral-400 mb-5">Questions it helps you answer</h3>
            <ol className="divide-y divide-white/10 border-y border-white/10">
              {questions.map((q, i) => (
                <motion.li
                  key={q}
                  initial={{ opacity: 0, x: -12 }}
                  whileInView={{ opacity: 1, x: 0 }}
                  viewport={{ once: true, amount: 0.6 }}
                  transition={{ duration: 0.5, delay: i * 0.05, ease }}
                  className="flex items-baseline gap-4 py-3.5"
                >
                  <span aria-hidden="true" className="font-mono text-[12px] text-neutral-400 w-6 shrink-0">{String(i + 1).padStart(2, "0")}</span>
                  <span className="text-[17px] sm:text-[19px] font-light text-neutral-100">{q}</span>
                </motion.li>
              ))}
            </ol>
          </div>

          <figure className="rounded-2xl border border-white/15 bg-[#080808] p-4 sm:p-6">
            <div className="flex items-center justify-between gap-3 mb-4">
              <span className="text-[13px] text-neutral-200">Agent Graph with Basic Blast Radius</span>
              <IllustrativeTag>Illustrative</IllustrativeTag>
            </div>
            <AgentGraph />
            <figcaption className="mt-4">
              <ul className="grid grid-cols-1 sm:grid-cols-2 gap-x-6 gap-y-2 text-[12px] text-neutral-300">
                <li className="flex items-center gap-2"><svg aria-hidden="true" width="28" height="6"><line x1="0" y1="3" x2="28" y2="3" stroke="#d4d4d4" strokeWidth="1.5" /></svg>Observed handoff or downstream run</li>
                <li className="flex items-center gap-2"><svg aria-hidden="true" width="28" height="6"><line x1="0" y1="3" x2="28" y2="3" stroke="#a3a3a3" strokeWidth="1.5" strokeDasharray="6 5" /></svg>Reported handoff, no receiving run matched</li>
                <li className="flex items-center gap-2"><svg aria-hidden="true" width="28" height="6"><line x1="0" y1="3" x2="28" y2="3" stroke="#a3a3a3" strokeWidth="1.5" strokeDasharray="2 4" /></svg>Potentially reachable, not cause or impact</li>
                <li className="flex items-center gap-2"><svg aria-hidden="true" width="28" height="12"><circle cx="14" cy="6" r="5" fill="none" stroke={FAILURE} strokeWidth="1.5" /></svg>Recorded failure</li>
              </ul>
              <p className="mt-4 text-[12px] leading-relaxed text-neutral-400">
                Illustrative. Agent names are invented reported labels. Reachability is never shown as cause or impact,
                a handoff association is not evidence of influence, and reported agent behaviour is not independently
                verified fact.
              </p>
            </figcaption>
          </figure>
        </div>

        <div className="mt-16 md:mt-20">
          <h3 className="text-[13px] uppercase tracking-[0.16em] text-neutral-400 mb-5">Views in the development preview</h3>
          <ul className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-px bg-white/10 border border-white/10 rounded-xl overflow-hidden">
            {views.map((view) => (
              <li key={view.name} className="bg-[#050505] p-5 sm:p-6">
                <p className="text-[15px] text-white mb-1.5">{view.name}</p>
                <p className="text-[14px] leading-relaxed text-neutral-300">{view.text}</p>
              </li>
            ))}
          </ul>
        </div>
      </div>
    </section>
  );
}
