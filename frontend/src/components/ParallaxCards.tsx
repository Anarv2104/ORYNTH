import { useRef } from "react";
import { motion, useReducedMotion, useScroll, useTransform, useSpring } from "framer-motion";

export default function ParallaxCards() {
  const containerRef = useRef<HTMLDivElement>(null);
  const sectionRef = useRef<HTMLDivElement>(null);
  // With reduced motion the cards do not drift: only the content card is shown, statically.
  const reduceMotion = useReducedMotion();

  // Scroll progress tracking
  const { scrollYProgress } = useScroll({
    target: sectionRef,
    offset: ["start end", "center center", "end start"]
  });

  // Smooth scroll progress
  const smoothProgress = useSpring(scrollYProgress, {
    stiffness: 60,
    damping: 20,
    mass: 0.3
  });

  // Scroll-based transformations - cards start stacked, then drift apart far enough to reveal middle card
  // Bottom card (card1) - drifts down and left (counter-clockwise rotation)
  const card1Rotate = useTransform(smoothProgress, [0, 0.3, 0.6, 1], [0, -10, -15, -15]);
  const card1TranslateX = useTransform(smoothProgress, [0, 0.3, 0.6, 1], [0, -100, -200, -260]);
  const card1TranslateY = useTransform(smoothProgress, [0, 0.3, 0.6, 1], [0, 205, 410, 570]);
  const card1Scale = useTransform(smoothProgress, [0, 0.3, 0.7, 1], [1, 1.05, 1.02, 0.8]);
  const card1Opacity = useTransform(smoothProgress, [0, 0.3, 0.7, 1], [0.85, 1, 1, 0]);

  // Middle card (card2) - stays centered, minimal movement
  const card2Rotate = useTransform(smoothProgress, [0, 0.3, 0.6, 1], [0, 0, 0, 0]);
  const card2TranslateX = useTransform(smoothProgress, [0, 0.3, 0.6, 1], [0, 0, 0, 0]);
  const card2TranslateY = useTransform(smoothProgress, [0, 0.3, 0.6, 1], [0, 0, 0, 0]);
  const card2Scale = useTransform(smoothProgress, [0, 0.3, 0.7, 1], [1, 1.03, 1.01, 0.8]);
  const card2Opacity = useTransform(smoothProgress, [0, 0.3, 0.7, 1], [0.85, 1, 1, 0]);

  // Top card (card3) - drifts up and right (clockwise rotation)
  const card3Rotate = useTransform(smoothProgress, [0, 0.3, 0.6, 1], [0, 10, 15, 15]);
  const card3TranslateX = useTransform(smoothProgress, [0, 0.3, 0.6, 1], [0, 100, 200, 260]);
  const card3TranslateY = useTransform(smoothProgress, [0, 0.3, 0.6, 1], [0, -205, -410, -570]);
  const card3Scale = useTransform(smoothProgress, [0, 0.3, 0.7, 1], [1, 1.08, 1.05, 0.8]);
  const card3Opacity = useTransform(smoothProgress, [0, 0.3, 0.7, 1], [0.85, 1, 1, 0]);

  // Sync circle parallax with card drift - circles become visible as cards drift
  const circleOpacity = useTransform(smoothProgress, [0, 0.3, 0.6, 1], [0, 0.4, 1, 0.3]);
  const circleScale = useTransform(smoothProgress, [0, 0.3, 0.6, 1], [0.95, 1, 1.05, 1]);

  return (
    <section ref={sectionRef} aria-label="Orynth in one sentence" className={`${reduceMotion ? "py-24" : "min-h-[120vh] sm:min-h-[150vh] md:min-h-[180vh]"} flex items-center justify-center px-4 sm:px-6 pt-0 pb-16 sm:pb-24 md:pb-32 relative overflow-x-hidden bg-[#000000]`}>
      {/* Background Layer - 4 Radial Circles synced with card drift */}
      <motion.div 
        aria-hidden="true"
        className="absolute inset-0 overflow-hidden pointer-events-none will-change-transform"
        style={reduceMotion ? { opacity: 0.6 } : { opacity: circleOpacity, scale: circleScale }}
      >
        {/* Noise Texture Overlay */}
        <div 
          className="absolute inset-0 opacity-[0.04] mix-blend-overlay"
          style={{
            backgroundImage: `url("data:image/svg+xml,%3Csvg viewBox='0 0 200 200' xmlns='http://www.w3.org/2000/svg'%3E%3Cfilter id='n'%3E%3CfeTurbulence baseFrequency='0.9' numOctaves='3'/%3E%3C/filter%3E%3Crect width='100%25' height='100%25' filter='url(%23n)'/%3E%3C/svg%3E")`,
            backgroundSize: '200px 200px',
          }}
        />
        
        {/* 4 Concentric Circles - Small to Large with increasing fade */}
        <div className="absolute top-1/2 left-1/2 -translate-x-1/2 -translate-y-1/2">
          {/* Circle 1 - Smallest (least fade) */}
          <div 
            className="absolute inset-0 rounded-full blur-[1px]" 
            style={{ 
              width: '400px', 
              height: '400px', 
              marginLeft: '-200px', 
              marginTop: '-200px',
              background: 'radial-gradient(circle, rgba(255, 255, 255, 0.08) 0%, rgba(255, 255, 255, 0.10) 40%, rgba(255, 255, 255, 0.08) 70%, transparent 100%)',
            }} 
          />
          
          {/* Circle 2 */}
          <div 
            className="absolute inset-0 rounded-full blur-[2px]" 
            style={{ 
              width: '600px', 
              height: '600px', 
              marginLeft: '-300px', 
              marginTop: '-300px',
              background: 'radial-gradient(circle, rgba(255, 255, 255, 0.06) 0%, rgba(255, 255, 255, 0.08) 40%, rgba(255, 255, 255, 0.05) 70%, transparent 100%)',
            }} 
          />
          
          {/* Circle 3 */}
          <div 
            className="absolute inset-0 rounded-full blur-[3px]" 
            style={{ 
              width: '900px', 
              height: '900px', 
              marginLeft: '-450px', 
              marginTop: '-450px',
              background: 'radial-gradient(circle, rgba(255, 255, 255, 0.04) 0%, rgba(255, 255, 255, 0.06) 30%, rgba(255, 255, 255, 0.03) 60%, transparent 100%)',
            }} 
          />
          
          {/* Circle 4 - Largest (most fade) */}
          <div 
            className="absolute inset-0 rounded-full blur-xs" 
            style={{ 
              width: '1200px', 
              height: '1200px', 
              marginLeft: '-600px', 
              marginTop: '-600px',
              background: 'radial-gradient(circle, rgba(255, 255, 255, 0.02) 0%, rgba(255, 255, 255, 0.04) 20%, rgba(255, 255, 255, 0.02) 50%, transparent 100%)',
            }} 
          />
        </div>
      </motion.div>

      <div
        ref={containerRef}
        className="relative w-full max-w-[340px] sm:max-w-[450px] md:max-w-[600px] h-[280px] sm:h-80 md:h-[360px] lg:h-[420px] z-10"
        style={{ perspective: "1000px" }}
      >
        {/* Card 1 - Bottom (drifts down-left) */}
        {!reduceMotion && <motion.div
          aria-hidden="true"
          className="absolute inset-0 rounded-3xl backdrop-blur-xl overflow-hidden"
          style={{
            background:
              "linear-gradient(135deg, rgba(255, 255, 255, 0.05) 0%, rgba(255, 255, 255, 0.02) 100%)",
            border: "1px solid rgba(255, 255, 255, 0.1)",
            boxShadow:
              "0 8px 32px 0 rgba(0, 0, 0, 0.37), inset 0 1px 0 0 rgba(255, 255, 255, 0.05)",
            x: card1TranslateX,
            y: card1TranslateY,
            scale: card1Scale,
            opacity: card1Opacity,
            rotateZ: card1Rotate,
            backfaceVisibility: 'hidden',
            WebkitBackfaceVisibility: 'hidden',
            transformStyle: 'preserve-3d',
            WebkitFontSmoothing: 'antialiased',
            willChange: 'transform',
            isolation: 'isolate',
          }}
        >
          <div className="absolute inset-0 rounded-3xl overflow-hidden">
            <div
              className="absolute inset-0 opacity-30"
              style={{
                background:
                  "radial-gradient(circle at 30% 30%, rgba(255, 255, 255, 0.1), transparent 70%)",
              }}
            />
          </div>
        </motion.div>}

        {/* Card 2 - Middle (stays centered with content) */}
        <motion.div
          className="absolute inset-0 rounded-3xl backdrop-blur-xl flex flex-col items-center justify-center p-8 md:p-12 overflow-hidden"
          style={{
            background:
              "linear-gradient(135deg, rgba(255, 255, 255, 0.08) 0%, rgba(255, 255, 255, 0.03) 100%)",
            border: "1px solid rgba(255, 255, 255, 0.15)",
            boxShadow:
              "0 8px 32px 0 rgba(0, 0, 0, 0.37), inset 0 1px 0 0 rgba(255, 255, 255, 0.08)",
            ...(reduceMotion ? {} : {
              x: card2TranslateX,
              y: card2TranslateY,
              scale: card2Scale,
              opacity: card2Opacity,
              rotateZ: card2Rotate,
            }),
            backfaceVisibility: 'hidden',
            WebkitBackfaceVisibility: 'hidden',
            transformStyle: 'preserve-3d',
            WebkitFontSmoothing: 'antialiased',
            willChange: 'transform',
            isolation: 'isolate',
          }}
        >
          <div className="absolute inset-0 rounded-3xl overflow-hidden">
            <div
              className="absolute inset-0 opacity-40"
              style={{
                background:
                  "radial-gradient(circle at 50% 50%, rgba(255, 255, 255, 0.12), transparent 60%)",
              }}
            />
          </div>

          {/* Content */}
          <div className="relative z-10 text-center px-4">
            {/* Description */}
            <p className="text-neutral-200 text-sm sm:text-base md:text-lg max-w-lg mx-auto tracking-wide leading-relaxed">
              Identity, runtime evidence and plain explanations for the autonomous
              agents you already run.
            </p>

            {/* CTA: in-page link (there is no sign-up flow yet) */}
            <a
              href="#capabilities"
              className="inline-block mt-6 sm:mt-8 px-6 sm:px-8 py-2.5 sm:py-3 rounded-full bg-white/10 hover:bg-white/20 active:bg-white/25 border border-white/25 text-white text-xs sm:text-sm tracking-wider uppercase transition-colors duration-300 touch-manipulation"
            >
              See how it works
            </a>
          </div>
        </motion.div>

        {/* Card 3 - Top (drifts up-right with logo only) */}
        {!reduceMotion && <motion.div
          aria-hidden="true"
          className="absolute inset-0 rounded-3xl backdrop-blur-xl flex flex-col items-center justify-center p-8 md:p-12 overflow-hidden"
          style={{
            background:
              "linear-gradient(135deg, rgba(255, 255, 255, 0.1) 0%, rgba(255, 255, 255, 0.04) 100%)",
            border: "1px solid rgba(255, 255, 255, 0.2)",
            boxShadow:
              "0 8px 32px 0 rgba(0, 0, 0, 0.37), inset 0 1px 0 0 rgba(255, 255, 255, 0.1)",
            x: card3TranslateX,
            y: card3TranslateY,
            scale: card3Scale,
            opacity: card3Opacity,
            rotateZ: card3Rotate,
            backfaceVisibility: 'hidden',
            WebkitBackfaceVisibility: 'hidden',
            transformStyle: 'preserve-3d',
            WebkitFontSmoothing: 'antialiased',
            willChange: 'transform',
            isolation: 'isolate',
          }}
        >
          <div className="absolute inset-0 rounded-3xl overflow-hidden">
            <div
              className="absolute inset-0 opacity-50"
              style={{
                background:
                  "radial-gradient(circle at 70% 70%, rgba(255, 255, 255, 0.15), transparent 50%)",
              }}
            />
          </div>

          {/* Content - Logo and text side by side */}
          <div className="relative z-10 flex items-center justify-center gap-3 sm:gap-4 px-4">
            {/* Logo */}
            {/* Existing mark artwork; the approved compact mark is still outstanding */}
            <img
              src="/Transparent logo 1.png"
              alt=""
              className="h-12 sm:h-14 md:h-16 lg:h-20 w-auto"
            />

            {/* Text - using same style as navbar */}
            <span className="text-white/70 text-2xl sm:text-3xl md:text-4xl lg:text-5xl font-normal tracking-[0.15em] sm:tracking-[0.2em] uppercase">
              ORYNTH
            </span>
          </div>
        </motion.div>}
      </div>
    </section>
  );
}
