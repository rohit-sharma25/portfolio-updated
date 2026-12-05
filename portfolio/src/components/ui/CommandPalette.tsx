import { useCallback, useEffect, useRef, useState } from 'react';
import { motion, AnimatePresence } from 'framer-motion';
import {
  Search,
  Home,
  Briefcase,
  FolderOpen,
  History,
  Mail,
  ArrowRight,
  Command,
  TrendingUp,
  Cpu,
  Lightbulb,
  BookOpen,
  Award,
} from 'lucide-react';

interface CommandPaletteProps {
  isOpen: boolean;
  setIsOpen: (open: boolean) => void;
}

const commands = [
  { id: 'home', title: 'Home', desc: 'Back to the top — hero & intro', icon: Home, href: '#home' },
  { id: 'about', title: 'About', desc: 'Who I am, my mission & background', icon: Briefcase, href: '#about' },
  { id: 'impact', title: 'Impact', desc: 'Key achievements, metrics & GitHub stats', icon: TrendingUp, href: '#impact' },
  { id: 'capabilities', title: 'Capabilities', desc: 'AI engineering, systems & technical skills', icon: Cpu, href: '#capabilities' },
  { id: 'projects', title: 'Projects', desc: 'Featured work, side projects & case studies', icon: FolderOpen, href: '#projects' },
  { id: 'experience', title: 'Experience', desc: 'Professional journey & career timeline', icon: History, href: '#timeline' },
  { id: 'philosophy', title: 'Philosophy', desc: 'How I think about building software', icon: Lightbulb, href: '#philosophy' },
  { id: 'learning', title: 'Learning', desc: 'Currently reading, studying & exploring', icon: BookOpen, href: '#learning' },
  { id: 'certifications', title: 'Certifications', desc: 'Credentials, badges & qualifications', icon: Award, href: '#certifications' },
  { id: 'contact', title: 'Contact', desc: "Let's build something together", icon: Mail, href: '#contact' },
];

type NavigationCommand = (typeof commands)[number];

export function CommandPalette({ isOpen, setIsOpen }: CommandPaletteProps) {
  useEffect(() => {
    const handleKeyDown = (event: KeyboardEvent) => {
      if ((event.metaKey || event.ctrlKey) && event.key.toLowerCase() === 'k') {
        event.preventDefault();
        setIsOpen(!isOpen);
      }
      if (event.key === 'Escape' && isOpen) setIsOpen(false);
    };
    window.addEventListener('keydown', handleKeyDown);
    return () => window.removeEventListener('keydown', handleKeyDown);
  }, [isOpen, setIsOpen]);

  return (
    <AnimatePresence>
      {isOpen && <CommandPaletteDialog setIsOpen={setIsOpen} />}
    </AnimatePresence>
  );
}

function CommandPaletteDialog({ setIsOpen }: Pick<CommandPaletteProps, 'setIsOpen'>) {
  const [query, setQuery] = useState('');
  const [activeIndex, setActiveIndex] = useState(0);
  const inputRef = useRef<HTMLInputElement>(null);

  useEffect(() => {
    const timeout = window.setTimeout(() => inputRef.current?.focus(), 80);
    return () => window.clearTimeout(timeout);
  }, []);

  const filtered = query
    ? commands.filter((command) =>
        command.title.toLowerCase().includes(query.toLowerCase())
        || command.desc.toLowerCase().includes(query.toLowerCase())
      )
    : commands;

  const navigate = useCallback((item: NavigationCommand) => {
    const lenis = window.__lenis;
    if (lenis) {
      lenis.scrollTo(item.href, {
        duration: 1.2,
        easing: (t: number) => Math.min(1, 1.001 - Math.pow(2, -10 * t)),
      });
    } else {
      document.querySelector(item.href)?.scrollIntoView({ behavior: 'smooth' });
    }
    setIsOpen(false);
  }, [setIsOpen]);

  useEffect(() => {
    const handleKey = (event: KeyboardEvent) => {
      if (event.key === 'ArrowDown') {
        event.preventDefault();
        setActiveIndex((index) => Math.min(index + 1, filtered.length - 1));
      }
      if (event.key === 'ArrowUp') {
        event.preventDefault();
        setActiveIndex((index) => Math.max(index - 1, 0));
      }
      if (event.key === 'Enter' && filtered[activeIndex]) navigate(filtered[activeIndex]);
    };
    window.addEventListener('keydown', handleKey);
    return () => window.removeEventListener('keydown', handleKey);
  }, [activeIndex, filtered, navigate]);

  return (
    <motion.div
      initial={{ opacity: 0 }}
      animate={{ opacity: 1 }}
      exit={{ opacity: 0 }}
      className="fixed inset-0 z-[200] flex items-start justify-center pt-[16vh] px-4"
      role="dialog"
      aria-modal="true"
      aria-label="Command palette"
    >
      {/* Backdrop */}
      <motion.div
        initial={{ opacity: 0 }}
        animate={{ opacity: 1 }}
        exit={{ opacity: 0 }}
        transition={{ duration: 0.18 }}
        className="absolute inset-0 bg-black/70 backdrop-blur-sm"
        onClick={() => setIsOpen(false)}
      />

      {/* Palette Panel */}
      <motion.div
        initial={{ opacity: 0, scale: 0.97, y: -12 }}
        animate={{ opacity: 1, scale: 1, y: 0 }}
        exit={{ opacity: 0, scale: 0.97, y: -12 }}
        transition={{ type: 'spring', damping: 30, stiffness: 380 }}
        className="relative w-full max-w-[560px] overflow-hidden rounded-2xl shadow-2xl"
        style={{
          background: 'var(--color-surface)',
          border: '1px solid var(--color-border)',
          boxShadow: '0 32px 80px rgba(0,0,0,0.3)',
        }}
      >
        {/* Search Input */}
        <div className="flex items-center gap-3 px-5 py-4 border-b border-[color-mix(in_srgb,var(--color-text-main)_7%,transparent)]">
          <Search className="w-5 h-5 text-[var(--color-text-muted)] shrink-0" />
          <input
            ref={inputRef}
            value={query}
            onChange={(event) => {
              setQuery(event.target.value);
              setActiveIndex(0);
            }}
            placeholder="Search or jump to…"
            aria-label="Search navigation"
            className="flex-1 bg-transparent text-[var(--color-text-main)] placeholder-[var(--color-text-muted)] outline-none text-[15px] font-body"
          />
          <div className="flex items-center gap-1.5 shrink-0">
            <kbd className="px-2 py-1 rounded-md text-[10px] font-mono text-[color-mix(in_srgb,var(--color-text-main)_30%,transparent)] border" style={{ background: 'color-mix(in srgb, var(--color-text-main) 5%, transparent)', borderColor: 'color-mix(in srgb, var(--color-text-main) 8%, transparent)' }}>ESC</kbd>
          </div>
        </div>

        {/* Results */}
        <div className="p-2 max-h-[360px] overflow-y-auto" data-lenis-prevent>
          {filtered.length === 0 ? (
            <div className="py-12 text-center text-sm text-[color-mix(in_srgb,var(--color-text-main)_30%,transparent)] font-body">No results for "{query}"</div>
          ) : (
            <>
              <div className="px-3 py-2 text-[11px] font-mono text-[color-mix(in_srgb,var(--color-text-main)_25%,transparent)] uppercase tracking-widest">Navigation</div>
              {filtered.map((command, index) => (
                <motion.button
                  key={command.id}
                  onClick={() => navigate(command)}
                  onMouseEnter={() => setActiveIndex(index)}
                  className="w-full flex items-center gap-4 px-3 py-3 rounded-xl transition-colors text-left group"
                  animate={{ backgroundColor: activeIndex === index ? 'color-mix(in srgb, var(--color-text-main) 6%, transparent)' : 'rgba(0,0,0,0)' }}
                  transition={{ duration: 0.12 }}
                >
                  <div className="w-9 h-9 rounded-lg flex items-center justify-center shrink-0 border"
                    style={{ background: 'color-mix(in srgb, var(--color-text-main) 4%, transparent)', borderColor: 'color-mix(in srgb, var(--color-text-main) 8%, transparent)' }}>
                    <command.icon className="w-4 h-4 text-[color-mix(in_srgb,var(--color-text-main)_50%,transparent)] group-hover:text-[color-mix(in_srgb,var(--color-text-main)_80%,transparent)] transition-colors" />
                  </div>
                  <div className="flex-1 min-w-0">
                    <div className="text-sm font-medium text-[color-mix(in_srgb,var(--color-text-main)_80%,transparent)] group-hover:text-[var(--color-text-main)] transition-colors">{command.title}</div>
                    <div className="text-[12px] text-[color-mix(in_srgb,var(--color-text-main)_30%,transparent)] mt-0.5">{command.desc}</div>
                  </div>
                  <ArrowRight className="w-4 h-4 text-[color-mix(in_srgb,var(--color-text-main)_20%,transparent)] opacity-0 group-hover:opacity-100 transition-opacity" />
                </motion.button>
              ))}
            </>
          )}
        </div>

        {/* Footer hint */}
        <div className="px-5 py-3 border-t flex items-center gap-3 text-[11px] text-[color-mix(in_srgb,var(--color-text-main)_20%,transparent)] font-mono"
          style={{ borderColor: 'color-mix(in srgb, var(--color-text-main) 6%, transparent)' }}>
          <span className="flex items-center gap-1"><kbd className="px-1.5 py-0.5 rounded border border-[color-mix(in_srgb,var(--color-text-main)_10%,transparent)] bg-[color-mix(in_srgb,var(--color-text-main)_5%,transparent)]">↑↓</kbd> navigate</span>
          <span className="flex items-center gap-1"><kbd className="px-1.5 py-0.5 rounded border border-[color-mix(in_srgb,var(--color-text-main)_10%,transparent)] bg-[color-mix(in_srgb,var(--color-text-main)_5%,transparent)]">↵</kbd> open</span>
          <span className="flex items-center gap-1"><kbd className="px-1.5 py-0.5 rounded border border-[color-mix(in_srgb,var(--color-text-main)_10%,transparent)] bg-[color-mix(in_srgb,var(--color-text-main)_5%,transparent)]">esc</kbd> close</span>
          <div className="ml-auto flex items-center gap-1">
            <Command className="w-3 h-3" />
            <span>K to toggle</span>
          </div>
        </div>
      </motion.div>
    </motion.div>
  );
}
