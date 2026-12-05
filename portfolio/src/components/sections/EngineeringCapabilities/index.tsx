import { useState } from 'react';
import { motion } from 'framer-motion';
import { ArrowUpRight } from 'lucide-react';
import { CapabilityModal } from './CapabilityModal';
import { CAPABILITIES_DATA, type CapabilityPillar } from './data';

interface CapabilityItem {
  id: string;
  number: string;
  title: string;
  technologies: string;
  description: string;
  image: string;
  imageAlt: string;
  pillarId: string;
}

const CAPABILITIES: CapabilityItem[] = [
  {
    id: 'ai-generative-ai',
    number: '01',
    title: 'AI / GENERATIVE AI',
    technologies: 'Python · NLP · RAG · LLMs',
    description: 'Architecting intelligent context retrieval systems, fine-tuned agent workflows, and domain-adapted language models.',
    image: '/medi-1.webp',
    imageAlt: 'MediAI OS and Generative AI Interface Preview',
    pillarId: 'ai-engineering',
  },
  {
    id: 'full-stack-dev',
    number: '02',
    title: 'FULL-STACK DEVELOPMENT',
    technologies: 'React · FastAPI · Flask · Firebase',
    description: 'Building high-performance, real-time web platforms with clean component architecture and scalable API design.',
    image: '/AutoFixNow.webp',
    imageAlt: 'AutoFixNow Full-Stack Application Preview',
    pillarId: 'full-stack',
  },
  {
    id: 'computer-vision',
    number: '03',
    title: 'COMPUTER VISION',
    technologies: 'Python · OpenCV · Machine Learning',
    description: 'Developing spatial analysis pipelines, real-time facial recognition algorithms, and video stream feature extraction.',
    image: '/face-detection.webp',
    imageAlt: 'FaceInsight Computer Vision Interface Preview',
    pillarId: 'ai-engineering',
  },
  {
    id: 'ai-systems-automation',
    number: '04',
    title: 'AI SYSTEMS & AUTOMATION',
    technologies: 'APIs · Agents · Automation · AI',
    description: 'Orchestrating multi-agent networks, autonomous tool-calling systems, and background workflow pipelines.',
    image: '/Edith.webp',
    imageAlt: 'EDITH Autonomous Systems Preview',
    pillarId: 'deployment-tools',
  },
];

export function EngineeringCapabilities() {
  const [hoveredIndex, setHoveredIndex] = useState<number | null>(null);
  const [selectedCapability, setSelectedCapability] = useState<CapabilityPillar | null>(null);

  const handleRowClick = (pillarId: string) => {
    const pillar = CAPABILITIES_DATA.find((p) => p.id === pillarId) || CAPABILITIES_DATA[0];
    setSelectedCapability(pillar);
  };

  const prefersReducedMotion =
    typeof window !== 'undefined' &&
    window.matchMedia('(prefers-reduced-motion: reduce)').matches;

  return (
    <section
      id="capabilities"
      className="relative py-24 sm:py-32 border-t border-[color-mix(in_srgb,var(--color-text-main)_10%,transparent)] overflow-hidden bg-[var(--color-background)]"
      data-ai-context="capabilities"
    >
      <div className="container max-w-7xl mx-auto px-6">
        {/* Editorial Section Header */}
        <div className="mb-16 sm:mb-24 text-left">
          <motion.div
            initial={prefersReducedMotion ? { opacity: 1 } : { opacity: 0, y: 24 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true, margin: '-15%' }}
            transition={{ duration: 0.8, ease: [0.16, 1, 0.3, 1] }}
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

        {/* Numbered Editorial Capability Rows */}
        <div
          className="border-t border-[color-mix(in_srgb,var(--color-text-main)_12%,transparent)]"
          onMouseLeave={() => setHoveredIndex(null)}
        >
          {CAPABILITIES.map((cap, index) => {
            const isHovered = hoveredIndex === index;
            const isAnyHovered = hoveredIndex !== null;
            const isQuiet = isAnyHovered && !isHovered;

            return (
              <motion.div
                key={cap.id}
                initial={prefersReducedMotion ? { opacity: 1 } : { opacity: 0, y: 20 }}
                whileInView={{ opacity: 1, y: 0 }}
                viewport={{ once: true, margin: '-10%' }}
                transition={{ duration: 0.7, delay: index * 0.08, ease: [0.16, 1, 0.3, 1] }}
                onMouseEnter={() => setHoveredIndex(index)}
                onClick={() => handleRowClick(cap.pillarId)}
                className={`group relative border-b border-[color-mix(in_srgb,var(--color-text-main)_12%,transparent)] py-8 sm:py-12 lg:py-14 transition-all duration-300 cursor-pointer ${
                  isQuiet ? 'opacity-55 scale-[0.995]' : 'opacity-100'
                }`}
              >
                <div className="flex flex-col lg:flex-row lg:items-center justify-between gap-6 lg:gap-12">
                  {/* Left Column: Number, Title, Technologies & Description */}
                  <div className="flex-1 min-w-0">
                    <div className="flex items-baseline gap-4 sm:gap-6 mb-3 sm:mb-4">
                      <span className="text-xs sm:text-sm font-mono text-[var(--color-text-muted)] group-hover:text-[var(--color-text-main)] transition-colors">
                        {cap.number}
                      </span>
                      <h3 className="text-2xl sm:text-4xl lg:text-5xl font-heading font-bold uppercase tracking-tight text-[var(--color-text-main)] group-hover:translate-x-1.5 transition-transform duration-300">
                        {cap.title}
                      </h3>
                    </div>

                    <div className="flex flex-col sm:flex-row sm:items-center gap-2 sm:gap-4 pl-8 sm:pl-10">
                      <p className="text-xs sm:text-sm font-mono tracking-wide text-[var(--color-text-muted)] group-hover:text-[var(--color-text-main)]/80 transition-colors">
                        {cap.technologies}
                      </p>
                    </div>

                    <p className="mt-3 pl-8 sm:pl-10 text-xs sm:text-sm text-[var(--color-text-muted)]/80 max-w-2xl font-body leading-relaxed hidden sm:block">
                      {cap.description}
                    </p>
                  </div>

                  {/* Right Column: Editorial Visual Preview */}
                  <div className="relative shrink-0 w-full lg:w-[320px] xl:w-[380px]">
                    <div className="relative h-44 sm:h-52 lg:h-48 w-full rounded-xl overflow-hidden border border-[color-mix(in_srgb,var(--color-text-main)_12%,transparent)] bg-[color-mix(in_srgb,var(--color-text-main)_3%,transparent)] transition-all duration-500 group-hover:border-[color-mix(in_srgb,var(--color-text-main)_30%,transparent)] group-hover:shadow-xl">
                      <img
                        src={cap.image}
                        alt={cap.imageAlt}
                        loading="lazy"
                        decoding="async"
                        className="w-full h-full object-cover object-top filter grayscale contrast-[1.05] opacity-80 group-hover:opacity-100 group-hover:scale-105 transition-all duration-500 ease-out"
                        style={{ transform: 'translateZ(0)' }}
                      />
                      <div className="absolute inset-0 bg-gradient-to-t from-[var(--color-background)]/60 via-transparent to-transparent opacity-60 group-hover:opacity-30 transition-opacity duration-300" />

                      {/* Subtly animated Arrow Indicator */}
                      <div className="absolute top-3 right-3 w-8 h-8 rounded-full bg-[var(--color-background)]/80 border border-[color-mix(in_srgb,var(--color-text-main)_15%,transparent)] backdrop-blur-sm flex items-center justify-center text-[var(--color-text-main)] opacity-70 group-hover:opacity-100 group-hover:scale-110 transition-all duration-300">
                        <ArrowUpRight className="w-4 h-4 group-hover:translate-x-0.5 group-hover:-translate-y-0.5 transition-transform" />
                      </div>
                    </div>
                  </div>
                </div>
              </motion.div>
            );
          })}
        </div>
      </div>

      {/* Deep-Dive Capability Modal */}
      <CapabilityModal
        key={selectedCapability?.id ?? 'closed'}
        capability={selectedCapability}
        onClose={() => setSelectedCapability(null)}
      />
    </section>
  );
}
