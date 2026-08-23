import { useState, useMemo, useRef } from 'react';
import { motion, AnimatePresence } from 'framer-motion';
import { SectionHeading } from '../ui/SectionHeading';
import { Award, ExternalLink, ChevronRight, ChevronLeft } from 'lucide-react';

type CertCategory = 'All' | 'Hackathons' | 'Internships' | 'Courses & Certs';

interface Certification {
  id: string;
  title: string;
  issuer: string;
  category: CertCategory;
  date: string;
  url: string;
}

// Only render the View button when a real, absolute URL is provided
function isValidCertLink(url: string) {
  return !!url && url.trim() !== '' && url.trim() !== '#' && /^https?:\/\//i.test(url);
}

const CERTIFICATIONS: Certification[] = [
  {
    id: 'cert-1',
    title: 'Capture the Flags',
    issuer: 'IIT Jodhpur',
    category: 'Hackathons',
    date: 'Jan 2026',
    url: 'https://drive.google.com/file/d/1x6mK_fMqAB1gWt7Z8kgCSYIWoH-WKyth/view?usp=sharing'
  },
  {
    id: 'cert-2',
    title: 'RAG based agent',
    issuer: 'Microsoft',
    category: 'Courses & Certs',
    date: 'November 2025',
    url: 'https://drive.google.com/file/d/1nb-q6XeJjTVIq5d8BYy_t7GlnYyMskd8/view?usp=sharing'
  },
  {
    id: 'cert-3',
    title: 'Completion of C',
    issuer: 'Infosys',
    category: 'Courses & Certs',
    date: 'November 2025',
    url: 'https://drive.google.com/file/d/1cdhrJd0VSXqmWxyM5NU-ai2L5Tsw-uOY/view?usp=sharing'
  },
  {
    id: 'cert-4',
    title: 'Web Dev Internship',
    issuer: 'TechieHelp',
    category: 'Internships',
    date: 'August 2025',
    url: 'https://drive.google.com/file/d/1oJes43SiA_rawGPQp-cmhIf2mQLaIbx8/view?usp=sharing'
  },
  {
    id: 'cert-5',
    title: 'Sunhack Hackathon',
    issuer: 'Sandip University',
    category: 'Hackathons',
    date: 'August 2025',
    url: 'https://drive.google.com/file/d/1YLwceMXQ8n8NvhmY_YnJXo6S9o9Q7pad/view'
  },
  {
    id: 'cert-6',
    title: 'Completion of Front-End',
    issuer: 'JIET',
    category: 'Courses & Certs',
    date: 'June 2025',
    url: 'https://drive.google.com/file/d/1MkMq8n2t-dIXMKp2TDcKmeMa7s19cc7d/view?usp=sharing'
  },
  {
    id: 'cert-7',
    title: 'Generative AI',
    issuer: 'Google Cloud',
    category: 'Courses & Certs',
    date: 'June 2025',
    url: 'https://drive.google.com/file/d/1chq6EzPkqUAk-4xyTCbHNTmMvgYHQ1m_/view?usp=sharing'
  },
  {
    id: 'cert-8',
    title: 'Cybersecurity Analyst Job',
    issuer: 'Forage',
    category: 'Internships',
    date: 'May 2025',
    url: 'https://forage-uploads-prod.s3.amazonaws.com/completion-certificates/ifobHAoMjQs9s6bKS/gmf3ypEXBj2wvfQWC_ifobHAoMjQs9s6bKS_6qR2GjddxRkToWraJ_1743617831127_completion_certificate.pdf'
  },
  {
    id: 'cert-9',
    title: 'Accenture Development',
    issuer: 'Forage',
    category: 'Internships',
    date: 'April 2025',
    url: 'https://forage-uploads-prod.s3.amazonaws.com/completion-certificates/ovyvuqqNRQKBjNxbj/3xnZEj9kfpoQKW885_ovyvuqqNRQKBjNxbj_6qR2GjddxRkToWraJ_1743615956907_completion_certificate.pdf'
  }
];

const CATEGORIES: CertCategory[] = ['All', 'Hackathons', 'Internships', 'Courses & Certs'];

export function Certifications() {
  const [activeCategory, setActiveCategory] = useState<CertCategory>('All');
  const scrollContainerRef = useRef<HTMLDivElement>(null);

  const filteredCerts = useMemo(() => {
    if (activeCategory === 'All') return CERTIFICATIONS;
    return CERTIFICATIONS.filter(c => c.category === activeCategory);
  }, [activeCategory]);

  const scrollLeft = () => {
    if (scrollContainerRef.current) {
      scrollContainerRef.current.scrollBy({ left: -350, behavior: 'smooth' });
    }
  };

  const scrollRight = () => {
    if (scrollContainerRef.current) {
      scrollContainerRef.current.scrollBy({ left: 350, behavior: 'smooth' });
    }
  };

  return (
    <section id="certifications" className="relative py-28 md:py-36 border-t border-[var(--color-border)] bg-[var(--color-background)] text-[var(--color-text-main)] overflow-hidden">
      <div className="container max-w-7xl mx-auto px-6">
        <div className="flex flex-col md:flex-row md:items-end justify-between mb-12 gap-6">
          <SectionHeading title="Learning Journey" subtitle="Certifications & Milestones" className="mb-0" />
          
          <div className="flex gap-3">              <button 
                onClick={scrollLeft}
                className="p-3 rounded-full bg-[var(--color-surface)] hover:bg-[var(--color-primary)]/10 transition-all duration-300 border border-[var(--color-border)] text-[var(--color-text-main)] cursor-pointer"
              aria-label="Scroll left"
            >
              <ChevronLeft className="w-5 h-5" />
            </button>              <button 
                onClick={scrollRight}
                className="p-3 rounded-full bg-[var(--color-surface)] hover:bg-[var(--color-primary)]/10 transition-all duration-300 border border-[var(--color-border)] text-[var(--color-text-main)] cursor-pointer"
              aria-label="Scroll right"
            >
              <ChevronRight className="w-5 h-5" />
            </button>
          </div>
        </div>

        {/* Filters */}
        <div className="flex flex-wrap items-center gap-3 mb-12">
          {CATEGORIES.map(cat => {
            const isActive = activeCategory === cat;
            return (
              <button
                key={cat}
                onClick={() => setActiveCategory(cat)}
                className={`px-5 py-2.5 rounded-full text-xs font-mono tracking-widest uppercase transition-all duration-300 cursor-pointer ${
                  isActive
                    ? 'bg-[var(--color-primary)] text-[var(--color-background)] border border-[var(--color-primary)] shadow-[0_4px_20px_rgba(0,0,0,0.1)]'
                    : 'bg-transparent text-[var(--color-text-muted)] border border-[var(--color-border)] hover:border-[var(--color-primary)]/40 hover:text-[var(--color-text-main)] hover:bg-[var(--color-primary)]/5'
                }`}
              >
                {cat}
              </button>
            );
          })}
        </div>

        {/* Horizontal Scroll Container (X-Axis) */}
        <div 
          ref={scrollContainerRef}
          className="flex overflow-x-auto gap-6 pb-8 snap-x snap-mandatory hide-scrollbar"
          style={{ scrollbarWidth: 'none', msOverflowStyle: 'none' }}
        >
          <AnimatePresence mode="popLayout">
            {filteredCerts.map((cert, index) => (
              <motion.div
                layout
                initial={{ opacity: 0, x: 20 }}
                animate={{ opacity: 1, x: 0 }}
                exit={{ opacity: 0, scale: 0.9 }}
                transition={{ duration: 0.4, delay: index * 0.05 }}
                key={cert.id}
                className="relative min-w-[300px] md:min-w-[360px] flex-shrink-0 snap-start group"
              >
                <div className="h-full p-7 rounded-3xl bg-[var(--color-surface)] border border-[var(--color-border)] transition-all duration-300 group-hover:border-[var(--color-primary)]/25 group-hover:-translate-y-1 relative overflow-hidden flex flex-col justify-between shadow-xl">
                  
                  <div>
                    <div className="w-12 h-12 rounded-2xl bg-[var(--color-background)] border border-[var(--color-border)] flex items-center justify-center mb-6 group-hover:border-[var(--color-primary)]/40 transition-all duration-300">
                      <Award className="w-6 h-6 text-[var(--color-text-muted)] group-hover:text-[var(--color-text-main)] transition-colors duration-300" />
                    </div>

                    <h3 className="text-xl font-medium font-heading text-[var(--color-text-main)] transition-colors line-clamp-2 mb-2">
                      {cert.title}
                    </h3>
                    <p className="text-[var(--color-text-muted)] text-sm mb-4">{cert.issuer}</p>
                  </div>

                  <div className="pt-6 mt-4 border-t border-[color-mix(in_srgb,var(--color-text-main)_10%,transparent)] flex items-center justify-between">
                    <span className="text-xs font-mono text-[var(--color-text-muted)]/40 tracking-wider">
                      {cert.date}
                    </span>
                    {isValidCertLink(cert.url) && (
                      <a
                        href={cert.url}
                        target="_blank"
                        rel="noopener noreferrer"
                        className="flex items-center gap-2 px-4 py-2 bg-[var(--color-primary)] text-[var(--color-background)] rounded-full text-xs font-medium hover:opacity-90 transition-all duration-300"
                      >
                        <ExternalLink className="w-3.5 h-3.5" /> View
                      </a>
                    )}
                  </div>

                </div>
              </motion.div>
            ))}
          </AnimatePresence>

          {filteredCerts.length === 0 && (
            <div className="w-full py-12 text-center text-[var(--color-text-muted)]/40 text-sm">
              No certifications found in this category.
            </div>
          )}
        </div>
      </div>
      {/* Add global hide-scrollbar style for this component specifically if not in global CSS */}
      <style>{`
        .hide-scrollbar::-webkit-scrollbar {
          display: none;
        }
      `}</style>
    </section>
  );
}
