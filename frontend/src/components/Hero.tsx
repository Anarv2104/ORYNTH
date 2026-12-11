import { motion, useMotionValue, useReducedMotion, useSpring, useTransform } from "framer-motion";
import { useEffect } from "react";
import { SceneFallback, SplineScene } from "@/components/ui/splite";
import Button from "./ui/button";

const ease = [0.23, 1, 0.32, 1] as const;

// Candidate headline (pending founder approval). See docs/website-audit.md.
const headline = ["Know your agents.", "Understand their actions.", "Make informed decisions."];
const headlineTone = ["text-white", "text-neutral-300", "text-neutral-400"];

export default function Hero() {
  const reduceMotion = useReducedMotion();
  const mouseX = useMotionValue(0);
  const mouseY = useMotionValue(0);

  const springConfig = { damping: 25, stiffness: 150 };
  const mouseXSpring = useSpring(mouseX, springConfig);
  const mouseYSpring = useSpring(mouseY, springConfig);
  const gridX = useTransform(mouseXSpring, (value) => value * 0.5);
  const gridY = useTransform(mouseYSpring, (value) => value * 0.5);

  useEffect(() => {
    if (typeof performance !== 'undefined' && performance.mark) {
      performance.mark('hero-mount')
    }
    // Pointer parallax only when motion is welcome
    if (reduceMotion) return;

    const handleMouseMove = (e: MouseEvent) => {
      const { innerWidth, innerHeight } = window;
      mouseX.set(((e.clientX - innerWidth / 2) / innerWidth) * 80);
      mouseY.set(((e.clientY - innerHeight / 2) / innerHeight) * 80);
    };

    window.addEventListener("mousemove", handleMouseMove);
    return () => window.removeEventListener("mousemove", handleMouseMove);
  }, [mouseX, mouseY, reduceMotion]);

  return (
    <section
      aria-labelledby="hero-title"
      className="min-h-svh flex flex-col items-center justify-center relative overflow-hidden px-5 sm:px-6 md:px-8 pt-28 sm:pt-32 pb-16"
    >
      {/* Grid background (pointer parallax disabled when motion is reduced) */}
      <motion.div
        aria-hidden="true"
        className="absolute inset-0 opacity-[0.03]"
        style={{
          backgroundImage: 'linear-gradient(to right, #ffffff 1px, transparent 1px), linear-gradient(to bottom, #ffffff 1px, transparent 1px)',
          backgroundSize: '40px 40px',
          ...(reduceMotion ? {} : { x: gridX, y: gridY }),
        }}
      />

      <div className="relative w-full max-w-7xl">
        <div className="flex flex-col md:flex-row md:items-center md:justify-between gap-10 md:gap-8">
          <div className="flex-1 min-w-0">
            <motion.p
              initial={{ opacity: 0 }}
              animate={{ opacity: 1 }}
              transition={{ duration: 0.6, delay: 0.1, ease }}
              className="inline-flex items-center gap-2 rounded-full border border-white/20 px-3 py-1 text-[11px] sm:text-xs tracking-wide text-neutral-200 mb-6 sm:mb-8"
            >
              <span aria-hidden="true" className="inline-block w-2 h-2 rounded-full bg-white" />
              Development preview
            </motion.p>

            <h1
              id="hero-title"
              className="text-[38px] sm:text-[48px] md:text-[44px] lg:text-[56px] xl:text-[64px] font-light leading-[1.02] tracking-[-0.03em]"
            >
              {headline.map((line, i) => (
                <motion.span
                  key={line}
                  initial={{ opacity: 0, y: 12 }}
                  animate={{ opacity: 1, y: 0 }}
                  transition={{ duration: 0.8, delay: 0.2 + i * 0.15, ease }}
                  className={`block ${headlineTone[i]}`}
                >
                  {line}
                </motion.span>
              ))}
            </h1>

            <motion.p
              initial={{ opacity: 0 }}
              animate={{ opacity: 1 }}
              transition={{ delay: 0.8, duration: 0.8, ease }}
              className="mt-6 sm:mt-8 max-w-xl text-[15px] sm:text-base md:text-lg leading-relaxed text-neutral-300"
            >
              Orynth is infrastructure for identifying, understanding and investigating autonomous AI agents:
              which agent acted, what it did, and what the evidence does and does not show.
            </motion.p>

            <motion.div
              initial={{ opacity: 0 }}
              animate={{ opacity: 1 }}
              transition={{ delay: 1, duration: 0.6, ease }}
              className="mt-8 sm:mt-10 flex flex-col sm:flex-row gap-4"
            >
              <Button variant="primary" href="#capabilities">See the capabilities</Button>
              <Button variant="secondary" href="#status">Where we are</Button>
            </motion.div>
          </div>

          {/* Decorative 3D scene; a static stand-in replaces it when motion is reduced */}
          <div className="flex justify-center md:justify-end shrink-0">
            <div className="w-[220px] h-[220px] sm:w-[260px] sm:h-[260px] md:w-80 md:h-80 lg:w-[380px] lg:h-[380px] xl:w-[420px] xl:h-[420px]">
              {reduceMotion ? (
                <SceneFallback />
              ) : (
                <SplineScene
                  scene="https://prod.spline.design/kZDDjO5HuC9GJUM2/scene.splinecode"
                  className="w-full h-full"
                />
              )}
            </div>
          </div>
        </div>

        {/* Scroll cue */}
        <motion.div
          initial={{ opacity: 0 }}
          animate={reduceMotion ? { opacity: 1 } : { opacity: 1, y: [0, 8, 0] }}
          transition={{
            opacity: { duration: 0.5, delay: 1.2, ease },
            y: { duration: 2.2, delay: 2, repeat: Infinity, ease: [0.25, 0.46, 0.45, 0.94] },
          }}
          className="mt-12 md:mt-6 flex justify-center md:justify-end md:pr-32"
        >
          <a
            href="#overview"
            aria-label="Scroll to overview"
            className="w-14 h-14 sm:w-16 sm:h-16 rounded-full flex items-center justify-center relative touch-manipulation"
            style={{
              background: 'radial-gradient(circle at 35% 25%, rgba(255, 255, 255, 0.95), rgba(240, 240, 240, 0.8) 25%, rgba(180, 180, 180, 0.6) 50%, rgba(120, 120, 120, 0.5) 75%, rgba(80, 80, 80, 0.6))',
              boxShadow: '0 8px 32px rgba(0, 0, 0, 0.6), inset 0 2px 4px rgba(255, 255, 255, 0.6), inset 0 -2px 4px rgba(0, 0, 0, 0.2)'
            }}
          >
            <svg aria-hidden="true" width="20" height="20" viewBox="0 0 16 16" fill="none" className="relative z-10">
              <path d="M8 3V13M8 13L4 9M8 13L12 9" stroke="black" strokeWidth="1.5" strokeLinecap="round" strokeLinejoin="round" />
            </svg>
          </a>
        </motion.div>
      </div>

      <div aria-hidden="true" className="absolute bottom-0 left-0 right-0 h-px bg-white/10" />
    </section>
  );
}
