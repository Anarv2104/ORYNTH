import { useId, useState } from "react";
import { motion, AnimatePresence } from "framer-motion";

interface FAQItem {
  question: string;
  answer: string;
}

// Earlier answers claimed Orynth ensures only verified AI systems can operate, that it never handles
// personal data, that users never pay, and that partners have early access. None of that is supported.
const faqData: FAQItem[] = [
  {
    question: "What is Orynth?",
    answer: "Infrastructure for identifying, understanding and investigating autonomous AI agents. It has two products, Identity & Passport and Observability & Runtime Intelligence, and a shared Decision Intelligence capability that explains what the evidence shows and what it does not.",
  },
  {
    question: "Does Orynth block or stop agent actions?",
    answer: "No. Version 1 is detection-first. Orynth does not block or enforce runtime actions and does not control external tool execution.",
  },
  {
    question: "Does Orynth verify that an agent is who it claims to be?",
    answer: "Partly. Orynth binds an agent identity to an Ed25519 key and requires proof of possession for short-lived workload credentials. A1 attestation is authenticated self-report, not independent verification. A2 corroboration and public verification are planned.",
  },
  {
    question: "What data does Observability collect?",
    answer: "The traces your agents send through the OpenTelemetry-based SDKs to the Collector, where they are persisted. What a trace contains depends on how you instrument your agents.",
  },
  {
    question: "Can I use it today?",
    answer: "Identity & Passport and Observability are available in development preview. They are not generally available, and there is no public sign-up, documentation site or pricing yet.",
  },
];

function FAQAccordion({ item, isOpen, onToggle, index }: {
  item: FAQItem;
  isOpen: boolean;
  onToggle: () => void;
  index: number;
}) {
  const id = useId();
  const buttonId = `${id}-button`;
  const panelId = `${id}-panel`;

  return (
    <motion.div
      initial={{ opacity: 0, y: 20 }}
      whileInView={{ opacity: 1, y: 0 }}
      transition={{ duration: 0.5, delay: index * 0.05 }}
      viewport={{ once: true, amount: 0.3 }}
      className="border-b border-white/15 last:border-b-0"
    >
      <h3>
        <button
          id={buttonId}
          type="button"
          onClick={onToggle}
          aria-expanded={isOpen}
          aria-controls={panelId}
          className="w-full py-5 flex items-center justify-between text-left group rounded-sm"
        >
          <span className="text-[15px] sm:text-base text-neutral-100 font-light tracking-wide pr-4 group-hover:text-white transition-colors duration-300">
            {item.question}
          </span>
          <motion.span
            aria-hidden="true"
            animate={{ rotate: isOpen ? 180 : 0 }}
            transition={{ duration: 0.3, ease: "easeInOut" }}
            className="shrink-0"
          >
            <svg width="20" height="20" viewBox="0 0 24 24" fill="none" className="text-neutral-400 group-hover:text-white transition-colors duration-300">
              <path d="M6 9L12 15L18 9" stroke="currentColor" strokeWidth="1.5" strokeLinecap="round" strokeLinejoin="round" />
            </svg>
          </motion.span>
        </button>
      </h3>

      <AnimatePresence initial={false}>
        {isOpen && (
          <motion.div
            id={panelId}
            role="region"
            aria-labelledby={buttonId}
            initial={{ height: 0, opacity: 0 }}
            animate={{ height: "auto", opacity: 1 }}
            exit={{ height: 0, opacity: 0 }}
            transition={{ duration: 0.3, ease: "easeInOut" }}
            className="overflow-hidden"
          >
            <p className="pb-5 text-[14px] sm:text-[15px] text-neutral-300 font-light leading-relaxed">{item.answer}</p>
          </motion.div>
        )}
      </AnimatePresence>
    </motion.div>
  );
}

export default function HelpSection() {
  const [openIndex, setOpenIndex] = useState<number | null>(0);

  return (
    <section id="faq" aria-labelledby="faq-title" className="relative bg-[#050505] overflow-hidden">
      <div aria-hidden="true" className="absolute top-0 left-0 right-0 h-px bg-linear-to-r from-transparent via-white/10 to-transparent" />

      <div className="relative px-5 sm:px-10 md:px-16 lg:px-20 xl:px-28 pt-24 md:pt-32 pb-24 md:pb-32">
        <div className="max-w-7xl mx-auto grid grid-cols-1 lg:grid-cols-[minmax(0,7fr)_minmax(0,5fr)] gap-12 lg:gap-16">
          <div>
            <motion.div
              initial={{ opacity: 0, y: 30 }}
              whileInView={{ opacity: 1, y: 0 }}
              transition={{ duration: 0.8, ease: "easeOut" }}
              viewport={{ once: true, amount: 0.3 }}
              className="mb-8"
            >
              <p className="inline-block px-4 py-2 text-[10px] sm:text-xs tracking-[0.25em] text-neutral-300 font-light border border-white/15 rounded-full">
                FAQ
              </p>
              <h2 id="faq-title" className="mt-5 text-3xl sm:text-4xl md:text-5xl font-light tracking-tight text-neutral-100">
                Questions
              </h2>
            </motion.div>

            <div>
              {faqData.map((item, index) => (
                <FAQAccordion
                  key={item.question}
                  item={item}
                  isOpen={openIndex === index}
                  onToggle={() => setOpenIndex(openIndex === index ? null : index)}
                  index={index}
                />
              ))}
            </div>
          </div>

          {/* Contact: the previous form discarded submissions (submit only called preventDefault).
              It is replaced by an honest notice until a real contact channel exists. */}
          <motion.aside
            aria-labelledby="contact-title"
            initial={{ opacity: 0, y: 30 }}
            whileInView={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.8, ease: "easeOut" }}
            viewport={{ once: true, amount: 0.2 }}
            className="self-start rounded-2xl border border-white/15 bg-[#0c0c0c] p-6 sm:p-8 lg:mt-24"
          >
            <div className="flex items-center justify-between gap-4 mb-4">
              <h2 id="contact-title" className="text-xl sm:text-2xl font-light tracking-tight text-neutral-100">Contact</h2>
              <span className="rounded-full border border-white/25 px-3 py-1 text-[11px] tracking-wide text-neutral-200">Coming soon</span>
            </div>
            <p className="text-[14px] sm:text-[15px] leading-relaxed text-neutral-300">
              A contact channel is not available on this page yet. When there is one, it will appear here.
            </p>
          </motion.aside>
        </div>
      </div>
    </section>
  );
}
