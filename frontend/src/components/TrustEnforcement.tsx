import { motion, useReducedMotion } from "framer-motion";

// Boundaries of V1. This section previously claimed runtime blocking and permission-gated execution,
// which Orynth does not do (detection-first; see ORY-ARCH-002 in the audit).
const features = [
  {
    icon: (
      <svg aria-hidden="true" width="20" height="20" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="1.5" strokeLinecap="round" strokeLinejoin="round">
        <circle cx="11" cy="11" r="7"/>
        <path d="M21 21l-4.35-4.35"/>
      </svg>
    ),
    title: "Detection, not enforcement",
    description: "V1 does not block or enforce runtime actions and does not control external tool execution. It records, explains and points to what to investigate."
  },
  {
    icon: (
      <svg aria-hidden="true" width="20" height="20" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="1.5" strokeLinecap="round" strokeLinejoin="round">
        <circle cx="8" cy="15" r="4"/>
        <path d="M10.8 12.2L20 3M17 6l3 3"/>
      </svg>
    ),
    title: "Key possession, not proof of origin",
    description: "Registration binds an identity to an Ed25519 key the agent must prove it holds. That shows continuity of a key, not who built the agent or whether it is safe."
  },
  {
    icon: (
      <svg aria-hidden="true" width="20" height="20" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="1.5" strokeLinecap="round" strokeLinejoin="round">
        <path d="M4 4h16v12H8l-4 4z"/>
      </svg>
    ),
    title: "Self-report, labelled as such",
    description: "A1 attestation is authenticated self-report. Independent verification is not established; A2 corroboration is planned."
  }
];

// Pre-generated star positions to avoid Math.random during render
const starPositions = [...Array(20)].map((_, i) => ({
  id: i,
  x: Math.random() * 100,
  y: Math.random() * 50,
  duration: 3 + Math.random() * 4,
  delay: Math.random() * 5,
}));

// Star particles component using pre-generated positions
function StarParticles() {
  // Rendered only when motion is allowed
  return (
    <>
      {starPositions.map((star) => (
        <motion.div
          key={star.id}
          className="absolute w-0.5 h-0.5 rounded-full bg-white/10"
          initial={{
            x: `${star.x}%`,
            y: `${star.y}%`,
            opacity: 0,
          }}
          animate={{
            opacity: [0, 0.3, 0],
            scale: [0.5, 1, 0.5],
          }}
          transition={{
            duration: star.duration,
            repeat: Infinity,
            delay: star.delay,
            ease: "easeInOut",
          }}
        />
      ))}
    </>
  );
}

// Animated mountain-like layers
function AnimatedBackground({ still }: { still: boolean }) {
  // `still`: no drifting layers or twinkling stars (prefers-reduced-motion)
  const loop = <T,>(value: T) => (still ? undefined : value);
  return (
    <div aria-hidden="true" className="absolute inset-0 overflow-hidden">
      {/* Base gradient */}
      <div 
        className="absolute inset-0"
        style={{
          background: 'linear-gradient(180deg, #0a0a0a 0%, #151515 40%, #1a1a1a 60%, #0f0f0f 100%)',
        }}
      />
      
      {/* Animated fog/mist layers */}
      <motion.div
        className="absolute inset-0"
        animate={loop({
          backgroundPosition: ['0% 50%', '100% 50%', '0% 50%'],
        })}
        transition={{
          duration: 60,
          repeat: Infinity,
          ease: "linear",
        }}
        style={{
          background: 'radial-gradient(ellipse 80% 50% at 20% 60%, rgba(40,40,40,0.4) 0%, transparent 50%)',
          backgroundSize: '200% 100%',
        }}
      />
      
      <motion.div
        className="absolute inset-0"
        animate={loop({
          backgroundPosition: ['100% 50%', '0% 50%', '100% 50%'],
        })}
        transition={{
          duration: 45,
          repeat: Infinity,
          ease: "linear",
        }}
        style={{
          background: 'radial-gradient(ellipse 60% 40% at 80% 70%, rgba(50,50,50,0.3) 0%, transparent 50%)',
          backgroundSize: '200% 100%',
        }}
      />

      {/* Mountain silhouette layers */}
      <motion.div
        className="absolute bottom-0 left-0 right-0 h-[60%]"
        animate={loop({ x: [0, -20, 0] })}
        transition={{ duration: 30, repeat: Infinity, ease: "easeInOut" }}
        style={{
          background: `
            polygon(0% 100%, 0% 70%, 10% 55%, 20% 65%, 30% 45%, 40% 60%, 50% 40%, 60% 55%, 70% 35%, 80% 50%, 90% 40%, 100% 55%, 100% 100%)
          `,
          clipPath: 'polygon(0% 100%, 0% 70%, 10% 55%, 20% 65%, 30% 45%, 40% 60%, 50% 40%, 60% 55%, 70% 35%, 80% 50%, 90% 40%, 100% 55%, 100% 100%)',
          backgroundColor: 'rgba(25, 25, 25, 0.8)',
        }}
      />
      
      <motion.div
        className="absolute bottom-0 left-0 right-0 h-[50%]"
        animate={loop({ x: [0, 15, 0] })}
        transition={{ duration: 40, repeat: Infinity, ease: "easeInOut" }}
        style={{
          clipPath: 'polygon(0% 100%, 0% 80%, 15% 60%, 25% 70%, 35% 50%, 45% 65%, 55% 45%, 65% 60%, 75% 50%, 85% 65%, 95% 55%, 100% 70%, 100% 100%)',
          backgroundColor: 'rgba(20, 20, 20, 0.9)',
        }}
      />
      
      <motion.div
        className="absolute bottom-0 left-0 right-0 h-[40%]"
        animate={loop({ x: [0, -10, 0] })}
        transition={{ duration: 50, repeat: Infinity, ease: "easeInOut" }}
        style={{
          clipPath: 'polygon(0% 100%, 0% 75%, 20% 55%, 30% 70%, 40% 50%, 50% 65%, 60% 55%, 70% 70%, 85% 50%, 100% 65%, 100% 100%)',
          backgroundColor: 'rgba(15, 15, 15, 0.95)',
        }}
      />

      {/* Animated particles/stars */}
      {!still && <StarParticles />}

      {/* Noise texture overlay */}
      <div 
        className="absolute inset-0 opacity-[0.03] mix-blend-overlay pointer-events-none"
        style={{
          backgroundImage: `url("data:image/svg+xml,%3Csvg viewBox='0 0 200 200' xmlns='http://www.w3.org/2000/svg'%3E%3Cfilter id='n'%3E%3CfeTurbulence baseFrequency='0.9' numOctaves='3'/%3E%3C/filter%3E%3Crect width='100%25' height='100%25' filter='url(%23n)'/%3E%3C/svg%3E")`,
          backgroundSize: '150px 150px',
        }}
      />

      {/* Vignette */}
      <div 
        className="absolute inset-0"
        style={{
          background: 'radial-gradient(ellipse at center, transparent 0%, rgba(0,0,0,0.4) 100%)',
        }}
      />
    </div>
  );
}

export default function TrustEnforcement() {
  const reduceMotion = useReducedMotion();
  return (
    <section id="boundaries" aria-labelledby="boundaries-title" className="relative min-h-[90vh] flex items-center justify-center py-20 md:py-32 overflow-hidden">
      <AnimatedBackground still={!!reduceMotion} />

      <motion.div
        initial={{ opacity: 0, y: 40 }}
        whileInView={{ opacity: 1, y: 0 }}
        transition={{ duration: 0.9, ease: [0.23, 1, 0.32, 1] }}
        viewport={{ once: true, amount: 0.3 }}
        className="relative z-10 w-full max-w-lg mx-4 sm:mx-6 rounded-2xl overflow-hidden"
        style={{
          background: 'linear-gradient(180deg, rgba(15,15,15,0.96) 0%, rgba(10,10,10,0.98) 100%)',
          backdropFilter: 'blur(20px)',
          border: '1px solid rgba(255,255,255,0.12)',
        }}
      >
        <div className="p-7 sm:p-10">
          <p className="text-[11px] uppercase tracking-[0.18em] text-neutral-400 mb-4">Boundaries</p>
          <h2 id="boundaries-title" className="text-[26px] sm:text-[30px] md:text-[34px] font-light leading-[1.1] tracking-[-0.02em] mb-8 text-neutral-100">
            What Orynth does not claim
          </h2>

          <div aria-hidden="true" className="w-full h-px mb-8 bg-white/10" />

          <ul className="space-y-6">
            {features.map((feature, index) => (
              <motion.li
                key={feature.title}
                initial={{ opacity: 0, y: 20 }}
                whileInView={{ opacity: 1, y: 0 }}
                transition={{ duration: 0.7, delay: 0.15 + (index * 0.1), ease: [0.23, 1, 0.32, 1] }}
                viewport={{ once: true, amount: 0.5 }}
                className="relative"
              >
                <div className="mb-2 text-neutral-400">{feature.icon}</div>
                <h3 className="text-[16px] sm:text-[17px] font-normal mb-1.5 tracking-[-0.01em] text-neutral-100">{feature.title}</h3>
                <p className="text-[14px] leading-[1.6] font-light text-neutral-300">{feature.description}</p>
                {index < features.length - 1 && <div aria-hidden="true" className="w-full h-px mt-6 bg-white/10" />}
              </motion.li>
            ))}
          </ul>
        </div>
      </motion.div>
    </section>
  );
}
