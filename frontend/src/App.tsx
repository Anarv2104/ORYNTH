import { MotionConfig, useReducedMotion } from "framer-motion";
import MainLayout from "./layout/MainLayout.tsx";
import CustomCursor from "./components/CustomCursor.tsx";
import ParallaxCards from "./components/ParallaxCards.tsx";
import About from "./components/About.tsx";
import Marquee from "./components/Marquee.tsx";
import IdentityGap from "./components/IdentityGap.tsx";
import TheShift from "./components/TheShift.tsx";
import WhatIsOrynth from "./components/WhatIsOrynth.tsx";
import PassportPreview from "./components/PassportPreview.tsx";
import ObservabilityPreview from "./components/ObservabilityPreview.tsx";
import DecisionIntelligence from "./components/DecisionIntelligence.tsx";
import BenefitsGrid from "./components/BenefitsGrid.tsx";
import TrustEnforcement from "./components/TrustEnforcement.tsx";
import ReliabilityControl from "./components/ReliabilityControl.tsx";
import CTASection from "./components/CTASection.tsx";
import HelpSection from "./components/HelpSection.tsx";
import { SectionBadge } from "./components/ui/badge.tsx";
import { useSmoothScroll } from "./lib/useSmoothScroll.ts";

export default function App() {
  const reduceMotion = useReducedMotion();
  // Lenis smooth scrolling is skipped entirely when the visitor prefers reduced motion.
  useSmoothScroll(!reduceMotion);

  return (
    // reducedMotion="user": framer-motion drops transform animations for visitors who prefer reduced motion.
    <MotionConfig reducedMotion="user">
      <CustomCursor />
      <MainLayout>
        {/* Overview */}
        <section
          id="overview"
          aria-labelledby="overview-title"
          className="min-h-[60vh] flex flex-col items-center justify-center px-5 sm:px-6 py-20 sm:py-24 bg-[#000000]"
        >
          <SectionBadge className="mb-6 sm:mb-8">Overview</SectionBadge>
          <h2
            id="overview-title"
            className="text-center text-[30px] sm:text-[40px] md:text-[52px] lg:text-[60px] font-light leading-[1.1] tracking-[-0.02em] max-w-4xl"
          >
            <span className="block text-white">Two products.</span>
            <span className="block text-neutral-400">One shared way of explaining what happened.</span>
          </h2>
          <p className="mt-6 sm:mt-8 max-w-2xl text-center text-[15px] sm:text-base leading-relaxed text-neutral-300">
            Identity &amp; Passport records who an agent is and what it has proven. Observability &amp; Runtime
            Intelligence records what reported agents did. Decision Intelligence, shared across both, explains the
            evidence and names what is still unknown.
          </p>
        </section>

        <ParallaxCards />
        <About />
        <Marquee />
        <IdentityGap />
        <TheShift />
        <WhatIsOrynth />
        <PassportPreview />
        <ObservabilityPreview />
        <DecisionIntelligence />
        <BenefitsGrid />
        <TrustEnforcement />
        <ReliabilityControl />
        <CTASection />
        <HelpSection />
      </MainLayout>
    </MotionConfig>
  );
}
