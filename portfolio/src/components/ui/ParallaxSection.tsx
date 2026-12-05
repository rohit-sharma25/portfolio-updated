import { useRef, type ReactNode } from 'react';
import { motion, useScroll, useTransform } from 'framer-motion';

interface ParallaxSectionProps {
  children: ReactNode;
  className?: string;
  offset?: number;
  id?: string;
}

export function ParallaxSection({ children, className = '', offset = 35, id }: ParallaxSectionProps) {
  const sectionRef = useRef<HTMLDivElement>(null);
  const { scrollYProgress } = useScroll({
    target: sectionRef,
    offset: ['start end', 'end start'],
  });

  const isMobileOrReducedMotion = typeof window !== 'undefined' && (
    window.innerWidth < 768 ||
    window.matchMedia('(prefers-reduced-motion: reduce)').matches
  );

  // Restrained offset range (30-40px target) for grounded depth
  const effectiveOffset = isMobileOrReducedMotion ? 0 : Math.min(offset, 40);
  const y = useTransform(scrollYProgress, [0, 1], [effectiveOffset, -effectiveOffset]);
  const opacity = useTransform(scrollYProgress, [0, 0.15, 0.85, 1], isMobileOrReducedMotion ? [1, 1, 1, 1] : [0.85, 1, 1, 0.85]);

  return (
    <div ref={sectionRef} id={id} className="relative overflow-hidden">
      <motion.div style={{ y, opacity }} className={className}>
        {children}
      </motion.div>
    </div>
  );
}
