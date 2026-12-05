import { motion } from 'framer-motion';
import { Sparkles } from 'lucide-react';

interface DroneProps {
  onClick: () => void;
  isHovered: boolean;
  onMouseEnter: () => void;
  onMouseLeave: () => void;
}

export function Drone({ onClick, isHovered, onMouseEnter, onMouseLeave }: DroneProps) {
  const prefersReducedMotion = typeof window !== 'undefined' && window.matchMedia('(prefers-reduced-motion: reduce)').matches;

  return (
    <motion.div
      className="relative cursor-pointer z-50 flex items-center justify-center group"
      onClick={onClick}
      onMouseEnter={onMouseEnter}
      onMouseLeave={onMouseLeave}
      initial={{ scale: 0, opacity: 0 }}
      animate={{ scale: 1, opacity: 1 }}
      transition={{ type: 'spring', stiffness: 220, damping: 22 }}
      role="button"
      tabIndex={0}
      aria-label="Open R.AI assistant"
      onKeyDown={(e) => { if (e.key === 'Enter' || e.key === ' ') { e.preventDefault(); onClick(); } }}
    >
      {/* Outer Glow / Halo — Subtle breathing at rest, prominent on hover */}
      <motion.div
        className="absolute inset-0 blur-2xl bg-white/20 rounded-full pointer-events-none"
        animate={{
          scale: isHovered ? 1.5 : [1, 1.1, 1],
          opacity: isHovered ? 0.55 : [0.1, 0.18, 0.1],
        }}
        transition={prefersReducedMotion ? { duration: 0 } : { duration: 4, repeat: Infinity, ease: 'easeInOut' }}
      />
      
      {/* Dark UI Blob with Pure White Core */}
      <motion.div
        className="w-14 h-14 md:w-16 md:h-16 flex items-center justify-center relative overflow-hidden backdrop-blur-xl border border-white/30 shadow-[0_0_16px_rgba(255,255,255,0.18),inset_0_0_12px_rgba(255,255,255,0.18)] bg-[#0d0d0d] rounded-full"
        animate={{
          scale: isHovered ? 1.1 : 1,
        }}
        transition={{
          scale: { type: "spring", stiffness: 300, damping: 20 }
        }}
      >
        {/* White Core Icon */}
        <motion.div 
          className="relative z-10 flex items-center justify-center"
          animate={{ scale: isHovered ? 1.15 : 1 }}
          transition={{ duration: 0.2 }}
        >
           <Sparkles className="w-6 h-6 text-white drop-shadow-[0_0_12px_rgba(255,255,255,1)]" />
        </motion.div>
      </motion.div>
    </motion.div>
  );
}
