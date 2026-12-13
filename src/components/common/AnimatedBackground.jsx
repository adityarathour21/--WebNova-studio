import { motion } from 'framer-motion';

export default function AnimatedBackground() {
  return (
    <div
      className="pointer-events-none fixed inset-0 -z-10 overflow-hidden bg-obsidian-950"
      aria-hidden="true"
    >
      {/* Subtle architectural grid */}
      <div className="absolute inset-0 bg-grid-pattern opacity-70" />

      {/* Top electric blue radial glow */}
      <div className="absolute inset-0 bg-hero-glow" />

      {/* Animated electric blue orb */}
      <motion.div
        animate={{
          x: [0, 35, -20, 0],
          y: [0, -25, 20, 0],
          scale: [1, 1.08, 0.96, 1],
        }}
        transition={{ duration: 18, repeat: Infinity, ease: 'easeInOut' }}
        className="absolute -top-32 left-[8%] h-[420px] w-[420px] rounded-full bg-electric-500/15 blur-[130px]"
      />

      {/* Animated purple nova orb */}
      <motion.div
        animate={{
          x: [0, -40, 25, 0],
          y: [0, 30, -25, 0],
          scale: [1, 0.94, 1.06, 1],
        }}
        transition={{ duration: 22, repeat: Infinity, ease: 'easeInOut' }}
        className="absolute top-[28%] right-[4%] h-[460px] w-[460px] rounded-full bg-nova-500/15 blur-[140px]"
      />

      {/* Bottom ambient wash */}
      <motion.div
        animate={{
          x: [0, 25, -25, 0],
          y: [0, -20, 15, 0],
        }}
        transition={{ duration: 24, repeat: Infinity, ease: 'easeInOut' }}
        className="absolute -bottom-40 left-1/3 h-[380px] w-[480px] rounded-full bg-blue-600/10 blur-[140px]"
      />
    </div>
  );
}
