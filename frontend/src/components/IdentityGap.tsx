import { motion } from 'framer-motion';
import { useScrollAnimation } from '../lib/useScrollAnimation';
import { SectionBadge } from './ui/badge';

const ease = [0.23, 1, 0.32, 1] as const;

const paragraphs = [
  'Which agent was it? What did it report about itself, and was that ever checked? Where was work handed off, what failed, and what happened downstream?',
  'Without a durable identity record and runtime evidence, mistakes are hard to trace and harder to explain. Decisions about autonomous systems end up resting on assumption.',
];

export default function IdentityGap() {
  const { ref, shouldAnimate } = useScrollAnimation({ threshold: 0.25, rootMargin: '-30px' });
  const reveal = (delay: number) => ({
    initial: { opacity: 0, y: 20 },
    animate: shouldAnimate ? { opacity: 1, y: 0 } : { opacity: 0, y: 20 },
    transition: { duration: 0.5, delay, ease },
  });

  return (
    <section
      ref={ref as React.RefObject<HTMLElement>}
      aria-labelledby="problem-title"
      className="min-h-[90vh] flex flex-col items-center justify-center px-5 sm:px-6 md:px-8 py-20 md:py-32 bg-[#000000]"
    >
      <motion.div {...reveal(0)} className="will-change-transform mb-6 sm:mb-8">
        <SectionBadge>The problem</SectionBadge>
      </motion.div>

      <div className="max-w-4xl mx-auto text-center">
        <motion.h2
          id="problem-title"
          {...reveal(0.1)}
          className="will-change-transform text-[26px] sm:text-[32px] md:text-[40px] font-light leading-[1.2] tracking-[-0.01em] text-neutral-100 mb-8"
        >
          Agents act, delegate and call tools. Most teams cannot reconstruct what happened.
        </motion.h2>

        {paragraphs.map((text, i) => (
          <motion.p
            key={text}
            {...reveal(0.18 + i * 0.08)}
            className="will-change-transform text-[15px] sm:text-[17px] md:text-[18px] font-light leading-relaxed text-neutral-300 mb-6 max-w-3xl mx-auto"
          >
            {text}
          </motion.p>
        ))}
      </div>
    </section>
  );
}
