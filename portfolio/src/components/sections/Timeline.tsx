import { useRef, useState, type ReactNode } from 'react';
import { motion, useScroll, useTransform } from 'framer-motion';
import { Trophy, Code, Rocket, Brain, ChevronDown, Award, FileText } from 'lucide-react';
import { SectionHeading } from '../ui/SectionHeading';
import { PremiumCard } from '../ui/PremiumCard';
import { JourneyModal } from '../ui/JourneyModal';

// Only render document links when a real URL is provided (data uses '#' as placeholder)
function isValidDocLink(url?: string) {
  return !!url && url.trim() !== '' && url.trim() !== '#';
}

interface ExperienceBase {
  id: number;
  company: string;
  role: string;
  duration: string;
  project?: string;
  achievement?: string;
  badges: string[];
  icon: ReactNode;
}

interface InternshipExperience extends ExperienceBase {
  type: 'internship';
  expanded: {
    responsibilities: string;
    projects: string;
    technologies: string[];
    skillsLearned: string;
    reflection: string;
    certificate?: string;
    offerLetter?: string;
  };
}

interface HackathonExperience extends ExperienceBase {
  type: 'hackathon';
  expanded: {
    problem: string;
    solution: string;
    leadership: string;
    team: string;
    technologies: string[];
    outcome: string;
    futureScope: string;
    certificate?: string;
  };
}

type Experience = InternshipExperience | HackathonExperience;

export function Timeline() {
  const containerRef = useRef<HTMLDivElement>(null);
  const { scrollYProgress } = useScroll({
    target: containerRef,
    offset: ["start center", "end center"]
  });

  const lineHeight = useTransform(scrollYProgress, [0, 1], ["0%", "100%"]);
  
  const [selectedExperience, setSelectedExperience] = useState<Experience | null>(null);

  const openModal = (exp: Experience) => setSelectedExperience(exp);
  const closeModal = () => setSelectedExperience(null);

  const experiences: Experience[] = [
    {
      id: 1,
      type: 'internship',
      company: 'TechieHelp',
      role: 'Web Development Intern',
      duration: 'July 2025 – August 2025',
      achievement: '🏆 3rd Best Intern of the Month',
      badges: ['🚀 Product Builder'],
      icon: <Code className="w-5 h-5" />,
      expanded: {
        responsibilities: 'Spearheaded frontend web development, building responsive UI components and ensuring cross-browser compatibility.',
        projects: 'Corporate Websites, Internal Admin Dashboards.',
        technologies: ['HTML', 'CSS', 'JavaScript', 'React', 'Tailwind CSS', 'Git'],
        skillsLearned: 'Agile workflows, Component Architecture, State Management, CSS optimizations.',
        reflection: 'This internship taught me that building for production is very different from building personal projects. It honed my attention to detail and taught me how to collaborate effectively within a fast-paced development team.',
        certificate: '/certificates/certificate-techi.jpg',
        offerLetter: '/certificates/Techiehelp_OfferLetter.pdf'
      }
    },
    {
      id: 2,
      type: 'hackathon',
      company: 'SUNHACKS-2K25',
      role: '🏆 Team Leader',
      duration: 'August 2025',
      project: 'TCP10',
      badges: ['🏆 Team Leader'],
      icon: <Trophy className="w-5 h-5" />,
      expanded: {
        problem: 'Citizens struggle to report civic issues like potholes, water supply disruptions, and drainage overflow to government authorities transparently.',
        solution: 'Built TCP10, a location-based civic engagement platform enabling users to report issues directly to authorities with tracking capabilities.',
        leadership: 'Guided technical architecture, delegated tasks across 4 team members, managed the 24-hour development timeline, and delivered the final pitch to the jury.',
        team: '4 Members (Frontend, Backend, UI/UX, Presentation)',
        technologies: ['React', 'Node.js', 'MongoDB', 'Express', 'Maps API'],
        outcome: 'Delivered a fully functional MVP within 24 hours, receiving praise for UI/UX and practical applicability.',
        futureScope: 'Integrating AI to automatically route complaints to the correct departmental official based on image analysis of the issue.',
        certificate: '/certificates/Sunhack-Certificate.png'
      }
    },
    {
      id: 3,
      type: 'internship',
      company: 'Enginow',
      role: 'Artificial Intelligence Intern',
      duration: 'January 2026 – February 2026',
      badges: ['🤖 AI Engineer'],
      icon: <Brain className="w-5 h-5" />,
      expanded: {
        responsibilities: 'Focused on data preprocessing, model training, evaluation, and API integration for machine learning pipelines.',
        projects: 'Predictive Analytics Model, NLP Sentiment Analysis Pipeline.',
        technologies: ['Python', 'TensorFlow', 'PyTorch', 'Scikit-Learn', 'Pandas'],
        skillsLearned: 'Deep Learning Architectures, Model Optimization, Data Wrangling, API Deployment.',
        reflection: 'This experience completely changed my perspective on data. I realized that the quality of data and the preprocessing pipeline are just as important, if not more so, than the model architecture itself.',
        certificate: '#',
        offerLetter: '/certificates/Enginow_offerletter.jpg'
      }
    },
    {
      id: 4,
      type: 'hackathon',
      company: 'Sabka AI: AI For Inclusion',
      role: '🏆 Team Leader',
      duration: 'January 2026',
      project: 'AutoFixNow',
      badges: ['🚀 Product Builder'],
      icon: <Trophy className="w-5 h-5" />,
      expanded: {
        problem: 'Stranded drivers facing vehicle breakdowns lack immediate access to verified, nearby mechanics, leading to unsafe situations.',
        solution: 'AutoFixNow—an AI-powered roadside assistance platform that geolocates users and matches them with the nearest available emergency service provider.',
        leadership: 'Orchestrated frontend and backend integration, formulated business logic, ensured system resilience, and successfully pitched the product.',
        team: '3 Members',
        technologies: ['React Native', 'Node.js', 'Python', 'MongoDB', 'WebSockets'],
        outcome: 'Successfully demonstrated real-time tracking and intelligent matching capabilities.',
        futureScope: 'Predictive maintenance alerts based on vehicle OBD-II port data to prevent breakdowns before they occur.',
        certificate: '/certificates/SABKA-AI.png'
      }
    },
    {
      id: 5,
      type: 'hackathon',
      company: 'RECKON 2026',
      role: '🏆 Team Leader',
      duration: 'Early 2026',
      project: 'Expensifer',
      badges: ['🏆 Team Leader'],
      icon: <Rocket className="w-5 h-5" />,
      expanded: {
        problem: 'Young professionals and students struggle to track their daily expenses and lack intuitive tools to understand their spending habits.',
        solution: 'Expensifer—a smart, AI-driven expense management platform designed to simplify budgeting and financial tracking with visual analytics.',
        leadership: 'Defined product roadmap, mentored the team on UI/UX principles, and managed full-stack deployment.',
        team: '4 Members',
        technologies: ['Next.js', 'Node.js', 'PostgreSQL', 'Chart.js', 'Tailwind CSS'],
        outcome: 'Built a polished, consumer-ready FinTech dashboard application.',
        futureScope: 'Automated receipt parsing using OCR and auto-categorization of expenses.',
        certificate: '/certificates/reckon-certificate.jpeg'
      }
    },
    {
      id: 6,
      type: 'internship',
      company: 'SIN Education & Technologies',
      role: 'Generative AI Research Intern',
      duration: 'May 2026 – August 2026',
      badges: ['🤖 AI Engineer', '🚀 Product Builder'],
      icon: <Brain className="w-5 h-5" />,
      expanded: {
        responsibilities: 'Explored Large Language Models (LLMs), RAG architectures, and analyzed the market viability of upcoming AI products.',
        projects: 'AI Solution Prototypes, Extensive Market Analysis Reports.',
        technologies: ['Generative AI', 'LLMs', 'Prompt Engineering', 'LangChain', 'OpenAI API'],
        skillsLearned: 'AI Product Strategy, RAG Implementation, Prompt Engineering, Market Positioning.',
        reflection: 'Working at the bleeding edge of Generative AI taught me how to bridge the gap between abstract AI capabilities and concrete, marketable product solutions. It transformed me from an engineer into a product thinker.',
        offerLetter: '/certificates/SIN-offer.pdf',
        certificate: '/certificates/SIN-certificate.png'
      }
    }
  ];

  return (
    <section id="timeline" className="relative py-24 md:py-32 border-t border-[color-mix(in_srgb,var(--color-text-main)_5%,transparent)] overflow-hidden">
      <div className="container max-w-5xl mx-auto px-6" ref={containerRef}>
        <SectionHeading title="Building Through Experience" subtitle="A journey through internships, hackathons, and product leadership." />

        <motion.div 
          initial={{ opacity: 0, y: 20 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true }}
          className="flex flex-wrap justify-center gap-4 md:gap-8 mt-12 mb-20"
        >
          {['3 Internships', '3 Hackathons', '17+ Projects', 'AI & Full Stack Developer'].map((metric, idx) => (
            <div key={idx} className="px-6 py-3 bg-[var(--color-background)]/50 border border-[var(--color-primary)]/20 rounded-full shadow-[0_0_15px_rgba(168,85,247,0.1)] backdrop-blur-sm">
              <span className="text-[var(--color-text-main)] font-semibold text-sm md:text-base font-heading">{metric}</span>
            </div>
          ))}
        </motion.div>

        <div className="relative mt-12 pl-8 md:pl-0">
          {/* Minimal White Progress Line */}
          <div className="absolute left-8 md:left-1/2 top-0 bottom-0 w-px bg-[color-mix(in_srgb,var(--color-text-main)_10%,transparent)] -translate-x-1/2">
            <motion.div 
              className="absolute top-0 w-full bg-[color-mix(in_srgb,var(--color-text-main)_60%,transparent)] shadow-[0_0_12px_rgba(128,128,128,0.3)]"
              style={{ height: lineHeight }}
            />
          </div>

          <div className="space-y-12 md:space-y-16">
            {experiences.map((exp, i) => {
              const isEven = i % 2 === 0;
              
              return (
                <div key={exp.id} className={`relative flex items-start justify-between md:justify-normal ${isEven ? 'md:flex-row-reverse' : ''}`}>
                  <motion.div 
                    initial={{ scale: 0 }}
                    whileInView={{ scale: 1 }}
                    viewport={{ once: true, margin: "-100px" }}
                    transition={{ type: "spring", stiffness: 300, damping: 22, delay: 0.15 }}
                    className="absolute left-0 md:left-1/2 w-10 h-10 rounded-full bg-[var(--color-surface)] border border-[color-mix(in_srgb,var(--color-text-main)_40%,transparent)] -translate-x-[20px] md:-translate-x-1/2 z-10 shadow-lg flex items-center justify-center text-[var(--color-text-main)]"
                  >
                    {exp.icon}
                  </motion.div>

                  <div className={`w-full md:w-[45%] pl-8 md:pl-0 mt-1 md:mt-0 ${isEven ? 'md:pl-12' : 'md:pr-12'}`}>
                    <motion.div
                      initial={{ opacity: 0, x: isEven ? 30 : -30, y: 20 }}
                      whileInView={{ opacity: 1, x: 0, y: 0 }}
                      viewport={{ once: true, margin: "-100px" }}
                      transition={{ duration: 0.6 }}
                      className="h-full"
                    >
                      {/* Minimal Dark Card */}
                      <PremiumCard
                        className="text-left transition-all duration-300 group cursor-pointer !p-0 overflow-hidden bg-[var(--color-surface)] border-[var(--color-border)] hover:border-[var(--color-primary)]/25 shadow-xl"
                        onClick={() => openModal(exp)}
                      >
                        {/* Thin accent line at top */}
                        <div className="h-[2px] w-full bg-[var(--color-border)]" />

                        <div className="flex items-stretch p-6 md:p-7">
                          {/* Content body */}
                          <div className="flex-1 min-w-0">
                            {/* Badges row */}
                            <div className="flex flex-wrap items-center gap-2 mb-3">
                              {exp.achievement && (
                                <span className="px-2.5 py-0.5 rounded-full text-[10px] font-mono tracking-wider uppercase bg-[color-mix(in_srgb,var(--color-text-main)_10%,transparent)] text-[var(--color-text-main)] border border-[color-mix(in_srgb,var(--color-text-main)_20%,transparent)]">
                                  {exp.achievement}
                                </span>
                              )}
                              {exp.badges.map((badge, idx) => (
                                <span
                                  key={idx}
                                  className="px-2.5 py-0.5 rounded-full text-[10px] font-mono tracking-wider uppercase bg-[color-mix(in_srgb,var(--color-text-main)_5%,transparent)] text-[color-mix(in_srgb,var(--color-text-main)_70%,transparent)] border border-[color-mix(in_srgb,var(--color-text-main)_10%,transparent)]"
                                >
                                  {badge}
                                </span>
                              ))}
                            </div>

                            {/* Company / Project title */}
                            <h3 className="text-lg md:text-xl font-medium font-heading text-[var(--color-text-main)] leading-tight mb-1 transition-colors break-words">
                              {exp.project ?? exp.company}
                            </h3>
                            {exp.project && (
                              <p className="text-xs font-mono text-[color-mix(in_srgb,var(--color-text-main)_40%,transparent)] mb-2">
                                @ {exp.company}
                              </p>
                            )}

                            {/* Role + Duration */}
                            <p className="text-xs text-[color-mix(in_srgb,var(--color-text-main)_60%,transparent)] mb-5">
                              <span className="font-semibold text-[color-mix(in_srgb,var(--color-text-main)_90%,transparent)]">
                                {exp.role}
                              </span>
                              <span className="mx-2 text-[color-mix(in_srgb,var(--color-text-main)_20%,transparent)]">·</span>
                              {exp.duration}
                            </p>

                            {/* CTA */}
                            <div className="flex items-center gap-1.5 text-xs font-medium text-[color-mix(in_srgb,var(--color-text-main)_70%,transparent)] transition-colors">
                              <span>View full story</span>
                              <ChevronDown className="w-3.5 h-3.5 -rotate-90 group-hover:translate-x-1 transition-transform duration-200" />
                            </div>
                          </div>
                        </div>
                      </PremiumCard>
                    </motion.div>
                  </div>
                </div>
              );
            })}
          </div>
        </div>
      </div>

      {/* Experience Detail Modal */}
      <JourneyModal
        isOpen={selectedExperience !== null}
        onClose={closeModal}
        title={selectedExperience ? (selectedExperience.project ? `${selectedExperience.project} (${selectedExperience.company})` : selectedExperience.company) : ''}
      >
        {selectedExperience && (
          <div className="space-y-6 text-[var(--color-text-muted)] font-body pb-4">
            
            {/* Internship specific fields */}
            {selectedExperience.type === 'internship' && (
              <>
                <div className="flex flex-wrap items-center gap-2 mb-2">
                  {selectedExperience.achievement && (
                    <span className="px-3 py-1 bg-yellow-500/10 text-yellow-500 border border-yellow-500/20 rounded-full text-xs font-bold">
                      {selectedExperience.achievement}
                    </span>
                  )}
                </div>
                <div>
                  <h4 className="text-[var(--color-primary)] font-semibold text-sm uppercase tracking-wider mb-2">Responsibilities</h4>
                  <p className="text-[var(--color-text-main)]">{selectedExperience.expanded.responsibilities}</p>
                </div>
                <div>
                  <h4 className="text-[var(--color-primary)] font-semibold text-sm uppercase tracking-wider mb-2">Projects Worked On</h4>
                  <p className="text-[var(--color-text-main)]">{selectedExperience.expanded.projects}</p>
                </div>
                <div>
                  <h4 className="text-[var(--color-primary)] font-semibold text-sm uppercase tracking-wider mb-2">Skills Learned</h4>
                  <p className="text-[var(--color-text-main)]">{selectedExperience.expanded.skillsLearned}</p>
                </div>
                <div>
                  <h4 className="text-[var(--color-primary)] font-semibold text-sm uppercase tracking-wider mb-2">Reflection</h4>
                  <p className="text-[var(--color-text-main)] italic border-l-2 border-[var(--color-primary)] pl-3 py-1">"{selectedExperience.expanded.reflection}"</p>
                </div>
              </>
            )}

            {/* Hackathon specific fields */}
            {selectedExperience.type === 'hackathon' && (
              <>
                <div>
                  <h4 className="text-[var(--color-primary)] font-semibold text-sm uppercase tracking-wider mb-2">Problem Statement</h4>
                  <p className="text-[var(--color-text-main)]">{selectedExperience.expanded.problem}</p>
                </div>
                <div>
                  <h4 className="text-[var(--color-primary)] font-semibold text-sm uppercase tracking-wider mb-2">Solution</h4>
                  <p className="text-[var(--color-text-main)]">{selectedExperience.expanded.solution}</p>
                </div>
                <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
                  <div>
                    <h4 className="text-[var(--color-primary)] font-semibold text-sm uppercase tracking-wider mb-2">Leadership Role</h4>
                    <p className="text-[var(--color-text-main)]">{selectedExperience.expanded.leadership}</p>
                  </div>
                  <div>
                    <h4 className="text-[var(--color-primary)] font-semibold text-sm uppercase tracking-wider mb-2">Team & Outcome</h4>
                    <p className="text-[var(--color-text-main)]">{selectedExperience.expanded.team}. {selectedExperience.expanded.outcome}</p>
                  </div>
                </div>
                <div>
                  <h4 className="text-[var(--color-primary)] font-semibold text-sm uppercase tracking-wider mb-2">Future Scope</h4>
                  <p className="text-[var(--color-text-main)]">{selectedExperience.expanded.futureScope}</p>
                </div>
              </>
            )}

            {/* Common Fields */}
            <div>
              <h4 className="text-[var(--color-primary)] font-semibold text-sm uppercase tracking-wider mb-3">Technologies</h4>
              <div className="flex flex-wrap gap-2">
                {selectedExperience.expanded.technologies?.map((tech, idx) => (
                  <span key={idx} className="px-3 py-1 bg-[var(--color-primary)]/10 text-[var(--color-primary)] rounded-full text-xs font-medium border border-[var(--color-primary)]/20">
                    {tech}
                  </span>
                ))}
              </div>
            </div>

            {/* Documents */}
            <div className="flex flex-wrap gap-3 pt-6 border-t border-[color-mix(in_srgb,var(--color-text-main)_10%,transparent)]">
              {(selectedExperience.type === 'internship' || selectedExperience.type === 'hackathon') && (
                isValidDocLink(selectedExperience.expanded.certificate) ? (
                  <a href={selectedExperience.expanded.certificate} target="_blank" rel="noopener noreferrer" className="px-4 py-2 bg-[var(--color-primary)] text-[var(--color-background)] rounded-lg font-medium text-sm flex items-center gap-2 hover:bg-[var(--color-primary)]/80 transition-colors">
                    <Award className="w-4 h-4" /> View Certificate
                  </a>
                ) : (
                  <span className="px-4 py-2 bg-[var(--color-primary)]/10 border border-[var(--color-primary)]/20 text-[var(--color-text-muted)] rounded-lg font-medium text-sm flex items-center gap-2 cursor-default" aria-disabled="true">
                    <Award className="w-4 h-4 text-[var(--color-text-muted)]/50" /> Certificate Coming Soon
                  </span>
                )
              )}
              {selectedExperience.type === 'internship' && (
                isValidDocLink(selectedExperience.expanded.offerLetter) ? (
                  <a href={selectedExperience.expanded.offerLetter} target="_blank" rel="noopener noreferrer" className="px-4 py-2 bg-transparent border border-[var(--color-text-main)]/20 text-[var(--color-text-main)] rounded-lg font-medium text-sm flex items-center gap-2 hover:bg-[var(--color-text-main)]/5 transition-colors">
                    <FileText className="w-4 h-4" /> View Offer Letter
                  </a>
                ) : (
                  <span className="px-4 py-2 bg-transparent border border-[var(--color-text-main)]/10 text-[var(--color-text-muted)] rounded-lg font-medium text-sm flex items-center gap-2 cursor-default" aria-disabled="true">
                    <FileText className="w-4 h-4 text-[var(--color-text-muted)]/30" /> Offer Letter Coming Soon
                  </span>
                )
              )}
            </div>

            <div className="flex items-center gap-2 pt-4 text-sm text-[var(--color-text-muted)] border-t border-[color-mix(in_srgb,var(--color-text-main)_5%,transparent)]">
              <span>{selectedExperience.role}</span>
              <span className="opacity-30">•</span>
              <span>{selectedExperience.duration}</span>
            </div>
          </div>
        )}
      </JourneyModal>
    </section>
  );
}
