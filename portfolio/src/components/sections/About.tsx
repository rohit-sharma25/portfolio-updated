import { useState, useRef, useEffect } from 'react';
import { motion, AnimatePresence } from 'framer-motion';
import { HeroIdCard } from './HeroIdCard';
import { CreditCard, X } from 'lucide-react';
import { useRef as useRefGsap } from 'react';
import { gsap } from 'gsap';
import { useGSAP } from '@gsap/react';

export function About() {
  const [isBadgeOpen, setIsBadgeOpen] = useState(false);
  const badgeContainerRef = useRef<HTMLDivElement>(null);

  // Heading animation
  const headingRef = useRefGsap<HTMLDivElement>(null);
  useGSAP(() => {
    if (!headingRef.current) return;
    gsap.fromTo(
      headingRef.current.children,
      { y: 40, opacity: 0 },
      { y: 0, opacity: 1, stagger: 0.1, duration: 0.9, ease: 'power3.out',
        scrollTrigger: { trigger: headingRef.current, start: 'top 85%' } }
    );
  }, { scope: headingRef });

  useEffect(() => {
    const handleKeyDown = (e: KeyboardEvent) => {
      if (e.key === 'Escape' && isBadgeOpen) setIsBadgeOpen(false);
    };
    window.addEventListener('keydown', handleKeyDown);
    return () => window.removeEventListener('keydown', handleKeyDown);
  }, [isBadgeOpen]);



  return (
    <section id="about" className="relative py-28 md:py-36 border-t border-[var(--color-border)] bg-[var(--color-background)] text-[var(--color-text-main)] overflow-hidden">
      <div className="container max-w-7xl mx-auto px-6">

        {/* ── Split Panel Layout ── */}
        <div className="flex flex-col lg:flex-row items-start gap-16 lg:gap-24">

          {/* ── LEFT: Sticky text ── */}
          <div className="flex-1 min-w-0 lg:sticky lg:top-[12vh]">

            {/* Heading */}
            <div ref={headingRef} className="mb-10">
              <span className="text-[11px] font-mono uppercase tracking-[0.25em] text-[var(--color-text-muted)]/35 mb-5 block">
                About Me
              </span>
              <h2 className="text-4xl md:text-5xl lg:text-6xl font-bold font-heading tracking-tight leading-[1.08] text-[var(--color-text-main)]">
                AI Engineer &amp; Full&#8209;Stack{' '}
                <span className="italic font-light text-[var(--color-text-main)]/50">Architect</span>
              </h2>
            </div>

            {/* Summary paragraphs */}
            <motion.div
              className="space-y-5 mb-12"
              initial={{ opacity: 0, y: 20 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true }}
              transition={{ duration: 0.7, delay: 0.15, ease: [0.16, 1, 0.3, 1] }}
            >
              <p className="text-[var(--color-text-muted)] text-base md:text-lg leading-relaxed font-body">
                I bridge the gap between complex AI algorithms and intuitive, human-centric
                product design — architecting autonomous agents, RAG pipelines, and scalable
                enterprise workflows from the ground up.
              </p>
              <p className="text-[var(--color-text-muted)] text-base md:text-lg leading-relaxed font-body">
                I approach engineering as a product builder first. Code is the medium;
                solving the right problem is the goal. I obsess over performance, clean
                architecture, and 60fps micro-interactions.
              </p>
            </motion.div>



            {/* CTA Button */}
            <motion.div
              initial={{ opacity: 0, y: 12 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true }}
              transition={{ duration: 0.5, delay: 0.3 }}
            >
              <button
                onClick={() => setIsBadgeOpen((v) => !v)}
                className="group relative inline-flex items-center gap-3 px-6 py-3 rounded-full bg-[var(--color-surface)] border border-[var(--color-border)] text-[var(--color-text-main)] text-sm font-medium tracking-wide hover:border-[var(--color-primary)]/30 transition-all duration-300 cursor-pointer shadow-[0_2px_16px_rgba(0,0,0,0.1)] hover:shadow-[0_4px_24px_rgba(0,0,0,0.15)] hover:-translate-y-0.5"
              >
                <CreditCard className="w-4 h-4 text-[var(--color-text-muted)] group-hover:text-[var(--color-text-main)] transition-colors duration-300" />
                <span>{isBadgeOpen ? 'Hide Conference Badge' : 'Show Conference Badge'}</span>
                {isBadgeOpen && (
                  <span className="w-1.5 h-1.5 rounded-full bg-[var(--color-primary)] animate-ping" />
                )}
              </button>
            </motion.div>

          </div>

          {/* ── RIGHT: Badge Drop Zone ── */}
          <div className="lg:w-[420px] xl:w-[460px] flex-shrink-0">
            <AnimatePresence mode="wait">
              {isBadgeOpen ? (
                <motion.div
                  key="badge"
                  initial={{ y: -280, opacity: 0, scale: 0.88, rotateZ: -3 }}
                  animate={{ y: 0, opacity: 1, scale: 1, rotateZ: 0 }}
                  exit={{ y: -280, opacity: 0, scale: 0.88, rotateZ: -3 }}
                  transition={{
                    type: 'spring',
                    stiffness: 130,
                    damping: 15,
                    mass: 1.2,
                  }}
                >
                  {/* Top hint */}
                  <motion.div
                    initial={{ opacity: 0 }}
                    animate={{ opacity: 1 }}
                    transition={{ delay: 0.55, duration: 0.4 }}
                    className="flex items-center justify-between mb-3 px-1"
                  >
                    <div className="flex items-center gap-2">
                      <span className="w-1.5 h-1.5 rounded-full bg-emerald-400 animate-ping" />
                      <span className="text-[9px] font-mono uppercase tracking-widest text-[var(--color-text-muted)]/30">
                        Drag · Swing · Double-click to flip
                      </span>
                    </div>
                    <button
                      onClick={() => setIsBadgeOpen(false)}
                      className="group/close text-[9px] font-mono uppercase tracking-widest text-[var(--color-text-muted)]/30 hover:text-[var(--color-text-main)]/70 flex items-center gap-1 transition-colors cursor-pointer"
                    >
                      <X className="w-3 h-3 transition-transform group-hover/close:rotate-90 duration-300" />
                      Close
                    </button>
                  </motion.div>

                  {/* Badge */}
                  <div
                    ref={badgeContainerRef}
                    className="relative w-full h-[360px] sm:h-[480px] md:h-[580px]"
                  >
                    <HeroIdCard containerRef={badgeContainerRef} />
                  </div>
                </motion.div>
              ) : (
                /* ── Floating Skill Tags Cloud ── */
                <motion.div
                  key="skills"
                  initial={{ opacity: 0 }}
                  animate={{ opacity: 1 }}
                  exit={{ opacity: 0 }}
                  transition={{ duration: 0.5 }}
                  className="hidden lg:block relative w-full select-none"
                  style={{ height: '580px' }}
                >
                  {[
                    // ── TOP: AI & ML ──
                    { label: 'AI Agents',    x: '4%',   y: '2%',   size: 'text-sm',   opacity: 'text-[var(--color-text-main)]/75', delay: 0,    dur: 4.1 },
                    { label: 'LangChain',    x: '40%',  y: '0%',   size: 'text-sm',   opacity: 'text-[var(--color-text-main)]/80', delay: 0.5,  dur: 3.6 },
                    { label: 'GPT-4o',       x: '72%',  y: '3%',   size: 'text-sm',   opacity: 'text-[var(--color-text-main)]/70', delay: 1.0,  dur: 4.5 },
                    { label: 'RAG Pipelines',x: '14%',  y: '14%',  size: 'text-xs',   opacity: 'text-[var(--color-text-main)]/55', delay: 0.7,  dur: 3.9 },
                    { label: 'OpenAI',       x: '55%',  y: '13%',  size: 'text-xs',   opacity: 'text-[var(--color-text-main)]/50', delay: 1.3,  dur: 4.8 },
                    { label: 'Hugging Face', x: '80%',  y: '16%',  size: 'text-xs',   opacity: 'text-[var(--color-text-main)]/45', delay: 0.3,  dur: 3.4 },

                    // ── CENTRE: Languages (prominent) ──
                    { label: 'Python',       x: '2%',   y: '38%',  size: 'text-lg',   opacity: 'text-[var(--color-text-main)]/95', delay: 0.1,  dur: 4.3 },
                    { label: 'TypeScript',   x: '34%',  y: '36%',  size: 'text-base', opacity: 'text-[var(--color-text-main)]/90', delay: 0.8,  dur: 3.8 },
                    { label: 'JavaScript',   x: '68%',  y: '39%',  size: 'text-base', opacity: 'text-[var(--color-text-main)]/85', delay: 0.4,  dur: 4.6 },
                    { label: 'React',        x: '10%',  y: '52%',  size: 'text-base', opacity: 'text-[var(--color-text-main)]/88', delay: 0.6,  dur: 3.5 },
                    { label: 'FastAPI',      x: '42%',  y: '50%',  size: 'text-sm',   opacity: 'text-[var(--color-text-main)]/80', delay: 1.1,  dur: 4.2 },
                    { label: 'Next.js',      x: '74%',  y: '53%',  size: 'text-sm',   opacity: 'text-[var(--color-text-main)]/75', delay: 0.2,  dur: 5.0 },
                    { label: 'Node.js',      x: '24%',  y: '64%',  size: 'text-sm',   opacity: 'text-[var(--color-text-main)]/70', delay: 1.4,  dur: 3.7 },

                    // ── BOTTOM: Tools & Infra ──
                    { label: 'Docker',       x: '6%',   y: '76%',  size: 'text-xs',   opacity: 'text-[var(--color-text-main)]/40', delay: 1.6,  dur: 5.2 },
                    { label: 'PostgreSQL',   x: '34%',  y: '74%',  size: 'text-xs',   opacity: 'text-[var(--color-text-main)]/40', delay: 0.9,  dur: 4.0 },
                    { label: 'Vercel',       x: '62%',  y: '77%',  size: 'text-xs',   opacity: 'text-[var(--color-text-main)]/38', delay: 1.8,  dur: 3.3 },
                    { label: 'Redis',        x: '83%',  y: '73%',  size: 'text-xs',   opacity: 'text-[var(--color-text-main)]/35', delay: 0.5,  dur: 4.7 },
                    { label: 'Streamlit',    x: '15%',  y: '88%',  size: 'text-xs',   opacity: 'text-[var(--color-text-main)]/30', delay: 2.1,  dur: 5.1 },
                    { label: 'Tailwind CSS', x: '44%',  y: '87%',  size: 'text-xs',   opacity: 'text-[var(--color-text-main)]/30', delay: 1.2,  dur: 4.4 },
                    { label: 'MongoDB',      x: '72%',  y: '89%',  size: 'text-xs',   opacity: 'text-[var(--color-text-main)]/28', delay: 2.3,  dur: 3.6 },
                    { label: 'Pydantic',     x: '0%',   y: '27%',  size: 'text-xs',   opacity: 'text-[var(--color-text-main)]/38', delay: 1.7,  dur: 4.1 },
                    { label: 'Git',          x: '88%',  y: '63%',  size: 'text-xs',   opacity: 'text-[var(--color-text-main)]/35', delay: 0.9,  dur: 3.9 },
                  ].map((tag) => (
                    <motion.div
                      key={tag.label}
                      className="absolute"
                      style={{ left: tag.x, top: tag.y }}
                      initial={{ opacity: 0, y: 10 }}
                      animate={{ opacity: 1, y: 0 }}
                      transition={{ duration: 0.5, delay: tag.delay * 0.4 }}
                    >
                      <motion.span
                        animate={{ y: [0, -7, 0] }}
                        transition={{
                          repeat: Infinity,
                          duration: tag.dur,
                          delay: tag.delay,
                          ease: 'easeInOut',
                        }}
                        className={`inline-flex items-center gap-1.5 px-3 py-1.5 rounded-full bg-[color-mix(in_srgb,var(--color-text-main)_4%,transparent)] border border-[color-mix(in_srgb,var(--color-text-main)_10%,transparent)] font-mono whitespace-nowrap ${tag.size} ${tag.opacity} hover:text-[var(--color-text-main)] hover:border-[color-mix(in_srgb,var(--color-text-main)_30%,transparent)] hover:bg-[color-mix(in_srgb,var(--color-text-main)_8%,transparent)] transition-all duration-300 cursor-default`}
                      >
                        {tag.label}
                      </motion.span>
                    </motion.div>
                  ))}

                  {/* Radial glow centred on the languages zone */}
                  <div className="absolute inset-0 pointer-events-none"
                    style={{ background: 'radial-gradient(ellipse 80% 45% at 50% 50%, color-mix(in srgb, var(--color-text-main) 3%, transparent) 0%, transparent 75%)' }}
                  />
                </motion.div>
              )}
            </AnimatePresence>
          </div>

        </div>
      </div>
    </section>
  );
}
