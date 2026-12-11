import { motion } from "framer-motion";
import Button from "./ui/button";
import { SectionBadge } from "./ui/badge";
import { useScrollAnimation } from "../lib/useScrollAnimation";

export default function About() {
  const { ref, shouldAnimate } = useScrollAnimation({ threshold: 0.25, rootMargin: '-30px' });

  return (
    <section 
      ref={ref as React.RefObject<HTMLElement>}
      id="about"
      aria-labelledby="about-title"
      className="min-h-screen flex flex-col items-center justify-center px-4 sm:px-6 md:px-8 py-20 md:py-32 relative overflow-hidden"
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

      <motion.div
        initial={{ opacity: 0, y: 40 }}
        animate={shouldAnimate ? { opacity: 1, y: 0 } : { opacity: 0, y: 40 }}
        transition={{ duration: 0.6, ease: [0.23, 1, 0.32, 1] }}
        className="will-change-transform relative z-10 flex flex-col items-center"
      >
        <SectionBadge className="mb-6 sm:mb-8">About</SectionBadge>

        <div className="max-w-4xl mx-auto px-1 sm:px-4 text-center">
          <h2 id="about-title" className="text-[24px] sm:text-[30px] md:text-[36px] font-light leading-[1.25] tracking-[-0.01em] text-neutral-100 mb-8">
            Autonomous agents already act on behalf of teams. Orynth exists so the people
            responsible for them can answer basic questions with evidence.
          </h2>

          <p className="text-[15px] sm:text-[17px] md:text-[18px] font-light leading-relaxed text-neutral-300 mb-12 md:mb-16 max-w-3xl mx-auto">
            Which agents exist? What do they report about themselves? What did they actually do,
            who did they hand work to, and what happened next? Orynth records the answers it can
            support, and says plainly where the evidence stops.
          </p>

          <div className="flex flex-col sm:flex-row gap-4 sm:gap-5 justify-center items-center">
            <Button variant="primary" href="#capabilities">
              Explore the capabilities
            </Button>
          </div>
        </div>
      </motion.div>

      {/* Bottom decorative line */}
      <div className="absolute bottom-0 left-0 right-0 h-px bg-linear-to-r from-transparent via-white/10 to-transparent" />
    </section>
  );
}
