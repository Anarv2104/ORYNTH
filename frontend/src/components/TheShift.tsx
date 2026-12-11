import { motion } from "framer-motion";
import { useScrollAnimation } from "../lib/useScrollAnimation";
import { SectionBadge } from "./ui/badge";

const ease = [0.23, 1, 0.32, 1] as const;

export default function TheShift() {
  const { ref, shouldAnimate } = useScrollAnimation({ threshold: 0.25, rootMargin: '-30px' });
  const reveal = (delay: number) => ({
    initial: { opacity: 0, y: 20 },
    animate: shouldAnimate ? { opacity: 1, y: 0 } : { opacity: 0, y: 20 },
    transition: { duration: 0.5, delay, ease },
  });

  return (
    <section 
      ref={ref as React.RefObject<HTMLElement>}
      aria-labelledby="shift-title"
      className="min-h-[90vh] flex flex-col items-center justify-center px-4 sm:px-6 md:px-8 py-20 md:py-32 relative overflow-hidden"
    >
      {/* Deep gradient background with vignette */}
      <div 
        aria-hidden="true"
        className="absolute inset-0"
        style={{
          background: 'radial-gradient(circle at center, #080808 0%, #040404 40%, #000000 100%)',
        }}
      />
      
      {/* Subtle vertical gradient overlay */}
      <div 
        aria-hidden="true"
        className="absolute inset-0 pointer-events-none"
        style={{
          background: 'linear-gradient(180deg, rgba(255, 255, 255, 0) 0%, rgba(255, 255, 255, 0.05) 100%)',
          zIndex: 1,
        }}
      />
      
      {/* Vertical gradient lines */}
      <div 
        aria-hidden="true"
        className="absolute inset-0 pointer-events-none"
        style={{
          backgroundImage: `
            linear-gradient(0deg, rgba(255, 255, 255, 0) 0%, rgba(255, 255, 255, 0.06) 15%, rgba(255, 255, 255, 0.06) 85%, rgba(255, 255, 255, 0) 100%),
            linear-gradient(0deg, rgba(255, 255, 255, 0) 0%, rgba(255, 255, 255, 0.06) 15%, rgba(255, 255, 255, 0.06) 85%, rgba(255, 255, 255, 0) 100%),
            linear-gradient(0deg, rgba(255, 255, 255, 0) 0%, rgba(255, 255, 255, 0.06) 15%, rgba(255, 255, 255, 0.06) 85%, rgba(255, 255, 255, 0) 100%),
            linear-gradient(0deg, rgba(255, 255, 255, 0) 0%, rgba(255, 255, 255, 0.06) 15%, rgba(255, 255, 255, 0.06) 85%, rgba(255, 255, 255, 0) 100%),
            linear-gradient(0deg, rgba(255, 255, 255, 0) 0%, rgba(255, 255, 255, 0.06) 15%, rgba(255, 255, 255, 0.06) 85%, rgba(255, 255, 255, 0) 100%)
          `,
          backgroundSize: '1px 100%, 1px 100%, 1px 100%, 1px 100%, 1px 100%',
          backgroundPosition: '20% 0, 35% 0, 50% 0, 65% 0, 80% 0',
          backgroundRepeat: 'no-repeat',
          zIndex: 2,
        }}
      />
      
      {/* Subtle noise texture overlay */}
      <div 
        aria-hidden="true"
        className="absolute inset-0 opacity-[0.04] mix-blend-overlay pointer-events-none"
        style={{
          backgroundImage: `url("data:image/svg+xml,%3Csvg viewBox='0 0 200 200' xmlns='http://www.w3.org/2000/svg'%3E%3Cfilter id='n'%3E%3CfeTurbulence baseFrequency='0.9' numOctaves='3'/%3E%3C/filter%3E%3Crect width='100%25' height='100%25' filter='url(%23n)'/%3E%3C/svg%3E")`,
          backgroundSize: '200px 200px',
          zIndex: 3,
        }}
      />

      <motion.div {...reveal(0)} className="will-change-transform relative z-10 mb-6 sm:mb-8">
        <SectionBadge>Our approach</SectionBadge>
      </motion.div>

      <div className="relative z-10 max-w-4xl mx-auto text-center">
        <motion.h2
          id="shift-title"
          {...reveal(0.1)}
          className="will-change-transform text-[26px] sm:text-[32px] md:text-[40px] font-light leading-[1.2] tracking-[-0.01em] text-neutral-100 mb-8"
        >
          AI is no longer a passive tool. So start by seeing clearly.
        </motion.h2>

        <motion.p
          {...reveal(0.18)}
          className="will-change-transform text-[15px] sm:text-[17px] md:text-[18px] font-light leading-relaxed text-neutral-300 mb-6 max-w-3xl mx-auto"
        >
          Agents now execute actions, trigger workflows and hand work to other agents. The useful
          question moves from &ldquo;what did the model say?&rdquo; to &ldquo;which agent did this, and what followed?&rdquo;
        </motion.p>

        <motion.p
          {...reveal(0.26)}
          className="will-change-transform text-[15px] sm:text-[17px] md:text-[18px] font-light leading-relaxed text-neutral-300 max-w-3xl mx-auto"
        >
          Orynth is detection-first. It records identity and runtime evidence and explains it.
          It does not block or enforce runtime actions. Governance is a later stage, and it should
          be built on evidence rather than assumption.
        </motion.p>
      </div>

      {/* Bottom decorative line */}
      <div className="absolute bottom-0 left-0 right-0 h-px bg-linear-to-r from-transparent via-white/10 to-transparent" />
    </section>
  );
}
