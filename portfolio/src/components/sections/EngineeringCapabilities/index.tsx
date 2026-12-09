import { useState } from 'react';
import { motion, AnimatePresence, useReducedMotion } from 'framer-motion';
import { Plus } from 'lucide-react';
import { CAPABILITY_PANELS, type CapabilityPanel } from './data';

const EXPAND_EASE: [number, number, number, number] = [0.16, 1, 0.3, 1];

interface DesktopPanelProps {
  panel: CapabilityPanel;
  isExpanded: boolean;
  isAnyExpanded: boolean;
  prefersReducedMotion: boolean;
  onActivate: () => void;
  onToggle: () => void;
}

function DesktopCapabilityPanel({
  panel,
  isExpanded,
  isAnyExpanded,
  prefersReducedMotion,
  onActivate,
  onToggle,
}: DesktopPanelProps) {
  const flexTarget = isAnyExpanded ? (isExpanded ? 3.8 : 0.75) : 1;

  return (
    <motion.div
      role="button"
      tabIndex={0}
      aria-expanded={isExpanded}
      aria-label={`${panel.number} ${panel.title}`}
      onMouseEnter={onActivate}
      onFocus={onActivate}
      onClick={onToggle}
      onKeyDown={(e) => {
        if (e.key === 'Enter' || e.key === ' ') {
          e.preventDefault();
          onToggle();
        }
      }}
      initial={false}
      animate={{ flex: flexTarget }}
      transition={
        prefersReducedMotion
          ? { duration: 0.01 }
          : { flex: { duration: 0.55, ease: EXPAND_EASE } }
      }
      className={`group relative min-w-0 h-full rounded-2xl border overflow-hidden cursor-pointer select-none transition-colors duration-300 focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-[#8B5CF6]/70 ${
        isExpanded
          ? 'bg-[var(--color-secondary)] border-[#8B5CF6]/45'
          : 'bg-[var(--color-surface)] border-[color-mix(in_srgb,var(--color-text-main)_10%,transparent)] hover:border-[color-mix(in_srgb,var(--color-text-main)_22%,transparent)]'
      }`}
    >
      {/* Restrained top purple accent indicator */}
      <div
        className={`absolute top-0 left-0 right-0 h-[2px] bg-[#8B5CF6] transition-opacity duration-300 ${
          isExpanded ? 'opacity-90' : 'opacity-0'
        }`}
      />

      {/* Collapsed State: Number at top, vertical label in centre, + icon at bottom */}
      <div
        aria-hidden={isExpanded}
        className={`absolute inset-0 flex flex-col items-center justify-between py-7 px-3 transition-opacity duration-250 ${
          isExpanded ? 'opacity-0 pointer-events-none' : 'opacity-100'
        }`}
      >
        <span className="text-xs lg:text-sm font-mono tracking-[0.2em] text-[var(--color-text-muted)] transition-colors duration-300 group-hover:text-[var(--color-text-main)]">
          {panel.number}
        </span>

        <span
          className="font-heading text-lg lg:text-2xl font-semibold uppercase tracking-[0.24em] text-[var(--color-text-main)]/85 whitespace-nowrap transition-colors duration-300 group-hover:text-[var(--color-text-main)]"
          style={{ writingMode: 'vertical-rl', transform: 'rotate(180deg)' }}
        >
          {panel.shortLabel}
        </span>

        <span className="w-7 h-7 rounded-full border border-[color-mix(in_srgb,var(--color-text-main)_12%,transparent)] flex items-center justify-center text-[var(--color-text-muted)] transition-colors duration-300 group-hover:border-[#8B5CF6]/40 group-hover:text-[#A78BFA]">
          <Plus className="w-3.5 h-3.5" strokeWidth={1.75} />
        </span>
      </div>

      {/* Expanded State: Full horizontal title, description, technologies & projects */}
      <AnimatePresence mode="wait">
        {isExpanded && (
          <motion.div
            key={panel.id}
            initial={prefersReducedMotion ? { opacity: 1 } : { opacity: 0 }}
            animate={{ opacity: 1 }}
            exit={prefersReducedMotion ? { opacity: 0 } : { opacity: 0 }}
            transition={{ duration: prefersReducedMotion ? 0.01 : 0.22 }}
            className="relative h-full w-full p-6 lg:p-8 flex flex-col justify-between overflow-hidden"
          >
            {/* Header Row */}
            <motion.div
              initial={prefersReducedMotion ? { opacity: 1 } : { opacity: 0, y: 8 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{
                duration: prefersReducedMotion ? 0.01 : 0.35,
                delay: prefersReducedMotion ? 0 : 0.08,
                ease: EXPAND_EASE,
              }}
              className="flex items-center justify-between gap-4"
            >
              <div className="flex items-center gap-3">
                <span className="text-xs lg:text-sm font-mono tracking-[0.2em] text-[#A78BFA]">
                  {panel.number}
                </span>
                <span className="h-px w-6 bg-[#8B5CF6]/40" />
                <span className="text-[11px] font-mono uppercase tracking-[0.2em] text-[var(--color-text-muted)]">
                  {panel.shortLabel}
                </span>
              </div>

              <span className="w-7 h-7 rounded-full border border-[#8B5CF6]/35 bg-[#8B5CF6]/10 flex items-center justify-center text-[#A78BFA]">
                <Plus className="w-3.5 h-3.5 rotate-45" strokeWidth={1.75} />
              </span>
            </motion.div>

            {/* Middle: Title & Description */}
            <div className="my-auto py-4">
              <motion.h3
                initial={prefersReducedMotion ? { opacity: 1 } : { opacity: 0, y: 12 }}
                animate={{ opacity: 1, y: 0 }}
                transition={{
                  duration: prefersReducedMotion ? 0.01 : 0.4,
                  delay: prefersReducedMotion ? 0 : 0.12,
                  ease: EXPAND_EASE,
                }}
                className="font-heading text-2xl lg:text-3xl xl:text-4xl font-bold uppercase tracking-tight text-[var(--color-text-main)] mb-3"
              >
                {panel.title}
              </motion.h3>

              <motion.p
                initial={prefersReducedMotion ? { opacity: 1 } : { opacity: 0, y: 12 }}
                animate={{ opacity: 1, y: 0 }}
                transition={{
                  duration: prefersReducedMotion ? 0.01 : 0.4,
                  delay: prefersReducedMotion ? 0 : 0.17,
                  ease: EXPAND_EASE,
                }}
                className="text-xs lg:text-sm xl:text-[15px] text-[var(--color-text-muted)] font-body leading-relaxed max-w-xl"
              >
                {panel.description}
              </motion.p>
            </div>

            {/* Bottom: Technologies & Associated Projects */}
            <motion.div
              initial={prefersReducedMotion ? { opacity: 1 } : { opacity: 0, y: 12 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{
                duration: prefersReducedMotion ? 0.01 : 0.4,
                delay: prefersReducedMotion ? 0 : 0.22,
                ease: EXPAND_EASE,
              }}
              className="space-y-4 pt-4 border-t border-[color-mix(in_srgb,var(--color-text-main)_8%,transparent)]"
            >
              <div className="flex flex-wrap gap-1.5 lg:gap-2">
                {panel.technologies.map((tech) => (
                  <span
                    key={tech}
                    className="px-2.5 py-1 rounded-md text-[11px] lg:text-xs font-mono text-[var(--color-text-main)]/90 bg-[color-mix(in_srgb,var(--color-text-main)_4%,transparent)] border border-[color-mix(in_srgb,var(--color-text-main)_10%,transparent)]"
                  >
                    {tech}
                  </span>
                ))}
              </div>

              <div className="flex flex-wrap items-baseline gap-x-2 gap-y-1">
                <span className="text-[10px] font-mono uppercase tracking-[0.2em] text-[#A78BFA]/90 shrink-0">
                  Projects
                </span>
                <span className="text-xs font-mono text-[var(--color-text-muted)]">
                  {panel.projects.join(' · ')}
                </span>
              </div>
            </motion.div>
          </motion.div>
        )}
      </AnimatePresence>
    </motion.div>
  );
}

interface MobileAccordionItemProps {
  panel: CapabilityPanel;
  isExpanded: boolean;
  prefersReducedMotion: boolean;
  onToggle: () => void;
}

function MobileCapabilityAccordion({
  panel,
  isExpanded,
  prefersReducedMotion,
  onToggle,
}: MobileAccordionItemProps) {
  return (
    <div
      className={`rounded-2xl border overflow-hidden transition-colors duration-300 ${
        isExpanded
          ? 'bg-[var(--color-secondary)] border-[#8B5CF6]/45'
          : 'bg-[var(--color-surface)] border-[color-mix(in_srgb,var(--color-text-main)_10%,transparent)]'
      }`}
    >
      <button
        type="button"
        aria-expanded={isExpanded}
        onClick={onToggle}
        className="w-full flex items-center justify-between gap-4 px-5 py-4 text-left cursor-pointer focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-[#8B5CF6]/70"
      >
        <div className="flex items-center gap-3.5 min-w-0">
          <span
            className={`text-xs font-mono tracking-[0.2em] shrink-0 transition-colors ${
              isExpanded ? 'text-[#A78BFA]' : 'text-[var(--color-text-muted)]'
            }`}
          >
            {panel.number}
          </span>
          <span className="text-[11px] font-mono uppercase tracking-[0.18em] text-[var(--color-text-muted)] shrink-0">
            {panel.shortLabel}
          </span>
          <span className="font-heading text-base sm:text-lg font-bold uppercase tracking-tight text-[var(--color-text-main)] truncate">
            {panel.title}
          </span>
        </div>

        <span
          className={`w-7 h-7 rounded-full border shrink-0 flex items-center justify-center transition-colors duration-300 ${
            isExpanded
              ? 'border-[#8B5CF6]/40 bg-[#8B5CF6]/10 text-[#A78BFA]'
              : 'border-[color-mix(in_srgb,var(--color-text-main)_12%,transparent)] text-[var(--color-text-muted)]'
          }`}
        >
          <Plus
            className={`w-3.5 h-3.5 transition-transform duration-300 ${
              isExpanded ? 'rotate-45' : 'rotate-0'
            }`}
            strokeWidth={1.75}
          />
        </span>
      </button>

      <AnimatePresence initial={false}>
        {isExpanded && (
          <motion.div
            initial={prefersReducedMotion ? { opacity: 1 } : { height: 0, opacity: 0 }}
            animate={{ height: 'auto', opacity: 1 }}
            exit={prefersReducedMotion ? { opacity: 0 } : { height: 0, opacity: 0 }}
            transition={{
              duration: prefersReducedMotion ? 0.01 : 0.35,
              ease: EXPAND_EASE,
            }}
            className="overflow-hidden"
          >
            <div className="px-5 pb-5 pt-1 space-y-4 border-t border-[color-mix(in_srgb,var(--color-text-main)_8%,transparent)]">
              <p className="text-xs sm:text-sm text-[var(--color-text-muted)] font-body leading-relaxed pt-3">
                {panel.description}
              </p>

              <div className="flex flex-wrap gap-1.5">
                {panel.technologies.map((tech) => (
                  <span
                    key={tech}
                    className="px-2.5 py-1 rounded-md text-[11px] font-mono text-[var(--color-text-main)]/90 bg-[color-mix(in_srgb,var(--color-text-main)_4%,transparent)] border border-[color-mix(in_srgb,var(--color-text-main)_10%,transparent)]"
                  >
                    {tech}
                  </span>
                ))}
              </div>

              <div className="flex flex-wrap items-baseline gap-x-2 gap-y-1 pt-1">
                <span className="text-[10px] font-mono uppercase tracking-[0.2em] text-[#A78BFA]/90 shrink-0">
                  Projects
                </span>
                <span className="text-xs font-mono text-[var(--color-text-muted)]">
                  {panel.projects.join(' · ')}
                </span>
              </div>
            </div>
          </motion.div>
        )}
      </AnimatePresence>
    </div>
  );
}

export function EngineeringCapabilities() {
  const [activeIndex, setActiveIndex] = useState<number | null>(null);
  const [mobileIndex, setMobileIndex] = useState<number | null>(0);
  const prefersReducedMotion = useReducedMotion() ?? false;

  return (
    <section
      id="capabilities"
      className="relative py-24 sm:py-32 border-t border-[color-mix(in_srgb,var(--color-text-main)_10%,transparent)] overflow-hidden bg-[var(--color-background)]"
      data-ai-context="capabilities"
    >
      <div className="container max-w-7xl mx-auto px-6">
        {/* Editorial Section Header */}
        <div className="mb-14 sm:mb-20 text-left">
          <motion.div
            initial={prefersReducedMotion ? { opacity: 1 } : { opacity: 0, y: 24 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true, margin: '-15%' }}
            transition={{ duration: prefersReducedMotion ? 0.01 : 0.8, ease: EXPAND_EASE }}
          >
            <span className="block text-xs sm:text-sm font-mono tracking-[0.25em] uppercase text-[var(--color-text-muted)] mb-3">
              INDEX 03
            </span>
            <h2 className="text-4xl sm:text-6xl lg:text-7xl font-bold font-heading uppercase tracking-tight text-[var(--color-text-main)] mb-4">
              ENGINEERING CAPABILITIES
            </h2>
            <p className="text-sm sm:text-lg text-[var(--color-text-muted)] font-body max-w-2xl leading-relaxed">
              Areas I explore through projects, experiments, and real-world builds.
            </p>
          </motion.div>
        </div>

        {/* Desktop & Tablet: Five-Panel Horizontal Expandable Row */}
        <div
          className="hidden md:flex flex-row w-full gap-3 lg:gap-4 h-[440px] lg:h-[480px]"
          onMouseLeave={() => setActiveIndex(null)}
        >
          {CAPABILITY_PANELS.map((panel, index) => (
            <DesktopCapabilityPanel
              key={panel.id}
              panel={panel}
              isExpanded={activeIndex === index}
              isAnyExpanded={activeIndex !== null}
              prefersReducedMotion={prefersReducedMotion}
              onActivate={() => setActiveIndex(index)}
              onToggle={() => setActiveIndex((prev) => (prev === index ? null : index))}
            />
          ))}
        </div>

        {/* Mobile: Touch-Friendly Expandable Accordion */}
        <div className="flex flex-col gap-3 md:hidden">
          {CAPABILITY_PANELS.map((panel, index) => (
            <MobileCapabilityAccordion
              key={panel.id}
              panel={panel}
              isExpanded={mobileIndex === index}
              prefersReducedMotion={prefersReducedMotion}
              onToggle={() => setMobileIndex((prev) => (prev === index ? null : index))}
            />
          ))}
        </div>
      </div>
    </section>
  );
}
