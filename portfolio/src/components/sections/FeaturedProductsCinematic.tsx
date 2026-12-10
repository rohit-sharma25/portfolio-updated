import { useState } from 'react';
import { motion, AnimatePresence, useReducedMotion } from 'framer-motion';
import { ArrowUpRight } from 'lucide-react';
import { SectionHeading } from '../ui/SectionHeading';
import { FullScreenCaseStudy, type CinematicProject } from '../ui/FullScreenCaseStudy';

const EXPAND_EASE: [number, number, number, number] = [0.16, 1, 0.3, 1];

interface FeaturedIndexProject {
  id: string;
  number: string;
  title: string;
  category: string;
  shortLabel: string;
  description: string;
  technologies: string[];
  imageUrl?: string;
  imageAlt?: string;
  liveUrl?: string;
  githubUrl?: string;
  caseStudy?: CinematicProject;
}

const FEATURED_PROJECTS: FeaturedIndexProject[] = [
  {
    id: 'astra',
    number: '01',
    title: 'ASTRA',
    category: 'AI Financial Intelligence',
    shortLabel: 'AI Financial Intelligence Platform',
    description:
      'An AI-powered financial intelligence platform designed to simplify financial workflows through intelligent assistance, financial tools and automated insights.',
    technologies: ['React', 'Node.js', 'FastAPI', 'Python', 'Machine Learning', 'LLM Integration'],
  },
  {
    id: 'mediai',
    number: '02',
    title: 'MediAI OS',
    category: 'AI Healthcare System',
    shortLabel: 'AI Healthcare System',
    description:
      'An intelligent healthcare ecosystem combining AI-powered assistance, healthcare navigation, medical insights and intelligent triage workflows.',
    technologies: ['React', 'Vite', 'Tailwind CSS', 'Gemini API', 'Groq API', 'RAG'],
    imageUrl: '/medi-1.webp',
    imageAlt: 'MediAI OS — AI Healthcare System interface preview',
    liveUrl: 'https://medi-ai-os.vercel.app/',
    githubUrl: 'https://github.com/rohit-sharma25/MediAI-OS',
    caseStudy: {
      id: 'mediai',
      title: 'MediAI OS',
      category: 'AI Healthcare System',
      summary: 'Multi-agent healthcare AI platform orchestrating specialized medical agents.',
      status: 'Active',
      badge: 'AI / ML',
      problem:
        'Healthcare data is siloed, and medical professionals spend too much time navigating disparate systems instead of focusing on patient care.',
      imageUrl: '/medi-1.webp',
      liveUrl: 'https://medi-ai-os.vercel.app/',
      githubUrl: 'https://github.com/rohit-sharma25/MediAI-OS',
      bgGradient: 'rgba(139, 92, 246, 0.06)',
      metrics: [
        { label: 'Role', value: 'AI Engineer' },
        { label: 'Type', value: 'Multi-Agent System' },
        { label: 'Tech', value: 'FastAPI, Gemini' },
        { label: 'Status', value: 'Beta' },
      ],
      scrollReveals: [],
      caseStudySections: [
        {
          title: 'The Problem',
          content: (
            <p>
              Medical professionals deal with fragmented information systems, and general-purpose models often lack the specialized structure needed for triage and clinical navigation.
            </p>
          ),
        },
        {
          title: 'Architecture & Orchestration',
          content: (
            <p>
              MediAI OS coordinates specialized medical agents (such as CardioShield, CareNav, and Sanjeevani) through a central routing layer with RAG-backed context retrieval.
            </p>
          ),
        },
      ],
    },
  },
  {
    id: 'novalaura',
    number: '03',
    title: 'NovalAura',
    category: 'Interactive Storytelling Platform',
    shortLabel: 'Interactive Storytelling Platform',
    description:
      'A digital storytelling ecosystem combining reading, listening, publishing and interactive experiences for readers and writers.',
    technologies: [
      'Web Development',
      'JavaScript',
      'Audio Integration',
      'Interactive UI',
      'Backend Integration',
    ],
  },
  {
    id: 'autofixnow',
    number: '04',
    title: 'AutoFixNow',
    category: 'Automotive Service Platform',
    shortLabel: 'Automotive Service Platform',
    description:
      'A vehicle service platform connecting customers and mechanics through service requests, quotations and service management workflows.',
    technologies: ['Python', 'Flask', 'SQLite', 'Geolocation', 'Database Integration'],
    imageUrl: '/AutoFixNow.webp',
    imageAlt: 'AutoFixNow — Automotive Service Platform interface preview',
    liveUrl: 'https://autofixnow.onrender.com',
    githubUrl: 'https://github.com/rohit-sharma25/AutoFixNow',
    caseStudy: {
      id: 'autofixnow',
      title: 'AutoFixNow',
      category: 'Automotive Service Platform',
      summary: 'Real-time vehicle assistance platform connecting users with nearby service providers.',
      status: 'Live MVP',
      badge: 'Full Stack',
      problem:
        'Vehicle breakdowns create immense stress, and finding immediate reliable help is often a fragmented, slow process.',
      imageUrl: '/AutoFixNow.webp',
      liveUrl: 'https://autofixnow.onrender.com',
      githubUrl: 'https://github.com/rohit-sharma25/AutoFixNow',
      bgGradient: 'rgba(139, 92, 246, 0.06)',
      metrics: [
        { label: 'Role', value: 'Team Leader' },
        { label: 'Type', value: 'Hackathon Project' },
        { label: 'Tech', value: 'Python, Flask' },
        { label: 'Status', value: 'Live MVP' },
      ],
      scrollReveals: [],
      caseStudySections: [
        {
          title: 'The Problem',
          content: (
            <p>
              Roadside emergencies happen without warning, and traditional assistance involves opaque quotations and slow coordination between drivers and mechanics.
            </p>
          ),
        },
        {
          title: 'The Solution',
          content: (
            <p>
              AutoFixNow connects customers with nearby mechanics using geolocation, structured service requests, automated quotations, and service management workflows.
            </p>
          ),
        },
      ],
    },
  },
  {
    id: 'sahayak',
    number: '05',
    title: 'Sahayak',
    category: 'AI Patient Assistant',
    shortLabel: 'AI Patient Assistant',
    description:
      'An AI-powered patient assistance system designed to help users navigate healthcare information through conversational interaction.',
    technologies: ['Python', 'FastAPI', 'Speech-to-Text', 'Text-to-Speech', 'AI Integration'],
    imageUrl: '/sahayak.webp',
    imageAlt: 'Sahayak — AI Patient Assistant interface preview',
    githubUrl: 'https://github.com/rohit-sharma25/AIIMS_Hospital_Query-bot',
    caseStudy: {
      id: 'sahayak',
      title: 'Sahayak',
      category: 'AI Patient Assistant',
      summary: 'AI-powered patient assistance platform for AIIMS Jodhpur.',
      status: 'Deployed',
      badge: 'AI / NLP',
      problem:
        'Patients in large hospitals often feel lost navigating departments, understanding prescriptions, and managing appointments.',
      imageUrl: '/sahayak.webp',
      githubUrl: 'https://github.com/rohit-sharma25/AIIMS_Hospital_Query-bot',
      bgGradient: 'rgba(139, 92, 246, 0.06)',
      metrics: [
        { label: 'Role', value: 'Lead Developer' },
        { label: 'Type', value: 'Healthcare AI' },
        { label: 'Tech', value: 'Python, FastAPI' },
        { label: 'Interface', value: 'Voice & Text' },
      ],
      scrollReveals: [],
      caseStudySections: [
        {
          title: 'The Problem',
          content: (
            <p>
              Large hospitals handle thousands of routine patient inquiries daily regarding department locations, schedules, and basic protocols.
            </p>
          ),
        },
        {
          title: 'Solution & Architecture',
          content: (
            <p>
              Sahayak provides conversational healthcare navigation powered by Python, FastAPI, Speech-to-Text, and Text-to-Speech integration grounded in verified hospital information.
            </p>
          ),
        },
      ],
    },
  },
];

export function FeaturedProductsCinematic() {
  const [activeIndex, setActiveIndex] = useState<number | null>(null);
  const [selectedCaseStudy, setSelectedCaseStudy] = useState<CinematicProject | null>(null);
  const prefersReducedMotion = useReducedMotion() ?? false;

  const canHoverExpand = () =>
    typeof window !== 'undefined' &&
    window.matchMedia('(min-width: 768px) and (hover: hover)').matches;

  const handleExplore = (project: FeaturedIndexProject) => {
    if (project.caseStudy) {
      setSelectedCaseStudy(project.caseStudy);
      return;
    }
    const externalUrl = project.liveUrl || project.githubUrl;
    if (externalUrl) {
      window.open(externalUrl, '_blank', 'noopener,noreferrer');
      return;
    }
    const contactEl = document.querySelector('#contact');
    if (contactEl) {
      contactEl.scrollIntoView({ behavior: prefersReducedMotion ? 'auto' : 'smooth' });
    }
  };

  return (
    <section
      id="product"
      className="relative py-24 sm:py-32 border-t border-[color-mix(in_srgb,var(--color-text-main)_10%,transparent)] overflow-hidden bg-[var(--color-background)]"
    >
      <div className="container max-w-7xl mx-auto px-6">
        {/* Editorial Section Header */}
        <div className="mb-14 sm:mb-20">
          <SectionHeading title="Featured Projects" subtitle="Selected Work" />
          <p className="mt-6 text-sm sm:text-lg text-[var(--color-text-muted)] max-w-2xl font-body leading-relaxed">
            A curated index of systems and products built across AI intelligence, healthcare, storytelling, and real-time service platforms.
          </p>
        </div>

        {/* Horizontal Project Index */}
        <div
          className="border-t border-[color-mix(in_srgb,var(--color-text-main)_12%,transparent)]"
          onPointerLeave={(e) => {
            if (e.pointerType === 'mouse' && canHoverExpand()) {
              setActiveIndex(null);
            }
          }}
        >
          {FEATURED_PROJECTS.map((project, index) => {
            const isActive = activeIndex === index;

            return (
              <div
                key={project.id}
                data-ai-context={project.id}
                onPointerEnter={(e) => {
                  if (e.pointerType === 'mouse' && canHoverExpand()) {
                    setActiveIndex(index);
                  }
                }}
                className="relative"
              >
                {/* Compact Horizontal Row Trigger */}
                <button
                  type="button"
                  aria-expanded={isActive}
                  onClick={() => setActiveIndex((prev) => (prev === index ? null : index))}
                  className="group w-full py-6 sm:py-8 flex items-center justify-between gap-4 sm:gap-8 text-left cursor-pointer focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-[#8B5CF6]/70 rounded-sm"
                >
                  <div className="flex items-baseline gap-4 sm:gap-8 min-w-0 flex-1">
                    <span
                      className={`text-xs sm:text-sm font-mono tracking-[0.2em] shrink-0 transition-colors duration-300 ${
                        isActive ? 'text-[#A78BFA]' : 'text-[var(--color-text-muted)]'
                      }`}
                    >
                      {project.number}
                    </span>

                    <h3
                      className={`font-heading text-2xl sm:text-3xl lg:text-4xl font-bold uppercase tracking-tight transition-all duration-300 truncate ${
                        isActive
                          ? 'text-[var(--color-text-main)] translate-x-1.5'
                          : 'text-[var(--color-text-main)]/85 group-hover:text-[var(--color-text-main)]'
                      }`}
                    >
                      {project.title}
                    </h3>
                  </div>

                  <div className="flex items-center gap-4 sm:gap-8 shrink-0">
                    <span className="hidden md:inline-block text-xs sm:text-sm font-mono text-[var(--color-text-muted)] tracking-wide">
                      {project.shortLabel}
                    </span>

                    <span
                      className={`w-8 h-8 rounded-full border flex items-center justify-center transition-all duration-300 ${
                        isActive
                          ? 'border-[#8B5CF6]/50 bg-[#8B5CF6]/10 text-[#A78BFA]'
                          : 'border-[color-mix(in_srgb,var(--color-text-main)_12%,transparent)] text-[var(--color-text-muted)] group-hover:border-[color-mix(in_srgb,var(--color-text-main)_28%,transparent)] group-hover:text-[var(--color-text-main)]'
                      }`}
                    >
                      <ArrowUpRight
                        className={`w-4 h-4 transition-transform duration-300 ${
                          isActive ? 'rotate-45' : 'group-hover:translate-x-0.5 group-hover:-translate-y-0.5'
                        }`}
                        strokeWidth={1.75}
                      />
                    </span>
                  </div>
                </button>

                {/* Expanded Horizontal Content Panel */}
                <AnimatePresence initial={false}>
                  {isActive && (
                    <motion.div
                      initial={prefersReducedMotion ? { opacity: 1 } : { height: 0, opacity: 0 }}
                      animate={{ height: 'auto', opacity: 1 }}
                      exit={prefersReducedMotion ? { opacity: 0 } : { height: 0, opacity: 0 }}
                      transition={{
                        duration: prefersReducedMotion ? 0.01 : 0.42,
                        ease: EXPAND_EASE,
                      }}
                      className="overflow-hidden"
                    >
                      <div className="pb-8 sm:pb-10 pt-2 grid grid-cols-1 md:grid-cols-12 gap-6 lg:gap-10 items-center">
                        {/* Left Column: Details, Tech Stack & Action */}
                        <motion.div
                          initial={prefersReducedMotion ? { opacity: 1 } : { opacity: 0, y: 10 }}
                          animate={{ opacity: 1, y: 0 }}
                          transition={{
                            duration: prefersReducedMotion ? 0.01 : 0.35,
                            delay: prefersReducedMotion ? 0 : 0.08,
                            ease: EXPAND_EASE,
                          }}
                          className="md:col-span-6 lg:col-span-7 space-y-5"
                        >
                          <div className="space-y-2">
                            <span className="block text-[11px] font-mono uppercase tracking-[0.2em] text-[#A78BFA]">
                              {project.category}
                            </span>
                            <h4 className="font-heading text-xl sm:text-2xl font-bold text-[var(--color-text-main)]">
                              {project.title}
                            </h4>
                            <p className="text-sm sm:text-base text-[var(--color-text-muted)] font-body leading-relaxed max-w-xl">
                              {project.description}
                            </p>
                          </div>

                          {/* Technology Stack */}
                          <div className="flex flex-wrap gap-1.5 sm:gap-2">
                            {project.technologies.map((tech) => (
                              <span
                                key={tech}
                                className="px-2.5 py-1 rounded-md text-[11px] sm:text-xs font-mono text-[var(--color-text-main)]/90 bg-[var(--color-surface)] border border-[color-mix(in_srgb,var(--color-text-main)_12%,transparent)]"
                              >
                                {tech}
                              </span>
                            ))}
                          </div>

                          {/* Minimal Explore Action */}
                          <div className="pt-1">
                            <button
                              type="button"
                              onClick={() => handleExplore(project)}
                              className="group/btn inline-flex items-center gap-2 px-4 py-2 rounded-lg border border-[#8B5CF6]/40 bg-[#8B5CF6]/10 text-xs sm:text-sm font-mono uppercase tracking-wider text-[var(--color-text-main)] hover:bg-[#8B5CF6]/20 hover:border-[#8B5CF6]/70 transition-colors cursor-pointer"
                            >
                              <span>Explore Project</span>
                              <ArrowUpRight className="w-3.5 h-3.5 text-[#A78BFA] transition-transform duration-300 group-hover/btn:translate-x-0.5 group-hover/btn:-translate-y-0.5" />
                            </button>
                          </div>
                        </motion.div>

                        {/* Right Column: Actual Screenshot or Clean Text Preview */}
                        <motion.div
                          initial={prefersReducedMotion ? { opacity: 1 } : { opacity: 0, y: 10 }}
                          animate={{ opacity: 1, y: 0 }}
                          transition={{
                            duration: prefersReducedMotion ? 0.01 : 0.35,
                            delay: prefersReducedMotion ? 0 : 0.14,
                            ease: EXPAND_EASE,
                          }}
                          className="md:col-span-6 lg:col-span-5"
                        >
                          {project.imageUrl ? (
                            <div className="group/img relative aspect-[16/10] w-full rounded-xl overflow-hidden border border-[color-mix(in_srgb,var(--color-text-main)_12%,transparent)] bg-[var(--color-surface)]">
                              <img
                                src={project.imageUrl}
                                alt={project.imageAlt ?? `${project.title} preview`}
                                loading="lazy"
                                decoding="async"
                                className="w-full h-full object-cover object-top transition-transform duration-500 ease-out group-hover/img:scale-[1.03]"
                              />
                            </div>
                          ) : (
                            <div className="relative aspect-[16/10] w-full rounded-xl overflow-hidden border border-[color-mix(in_srgb,var(--color-text-main)_12%,transparent)] bg-[var(--color-surface)] p-6 flex flex-col justify-between">
                              <div className="flex items-center justify-between">
                                <span className="text-xs font-mono tracking-[0.2em] text-[#A78BFA]">
                                  {project.number} // INDEX
                                </span>
                                <span className="text-[10px] font-mono uppercase tracking-[0.2em] text-[var(--color-text-muted)]">
                                  {project.category}
                                </span>
                              </div>

                              <div>
                                <p className="font-heading text-2xl sm:text-3xl font-bold uppercase tracking-tight text-[var(--color-text-main)]">
                                  {project.title}
                                </p>
                                <p className="mt-1.5 text-xs font-mono text-[var(--color-text-muted)]">
                                  {project.technologies.slice(0, 3).join(' · ')}
                                </p>
                              </div>
                            </div>
                          )}
                        </motion.div>
                      </div>
                    </motion.div>
                  )}
                </AnimatePresence>

                {/* Thin Horizontal Divider with Animated Purple Accent */}
                <div className="relative h-px w-full bg-[color-mix(in_srgb,var(--color-text-main)_12%,transparent)]">
                  <motion.div
                    initial={false}
                    animate={{ scaleX: isActive ? 1 : 0 }}
                    transition={{
                      duration: prefersReducedMotion ? 0.01 : 0.4,
                      ease: EXPAND_EASE,
                    }}
                    style={{ transformOrigin: 'left center' }}
                    className="absolute inset-0 bg-[#8B5CF6]"
                  />
                </div>
              </div>
            );
          })}
        </div>
      </div>

      <FullScreenCaseStudy
        isOpen={!!selectedCaseStudy}
        onClose={() => setSelectedCaseStudy(null)}
        project={selectedCaseStudy}
      />
    </section>
  );
}
