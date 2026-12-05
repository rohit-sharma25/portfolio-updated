import { useEffect, useRef, useState, useCallback, lazy, Suspense } from 'react';
import { motion, AnimatePresence } from 'framer-motion';
import Lenis from '@studio-freight/lenis';
import { gsap } from 'gsap';
import { ScrollTrigger } from 'gsap/ScrollTrigger';

import { SEO } from './components/SEO';
import { personStructuredData } from './components/seoData';

// UI Components — critical path
import { ParallaxSection } from './components/ui/ParallaxSection';
import { MacDock } from './components/ui/MacDock';
import { BackgroundEffects } from './components/ui/BackgroundEffects';
import { StoryConnector } from './components/ui/StoryConnector';

// Lazy-loaded non-critical components
const CommandPalette = lazy(() => import('./components/ui/CommandPalette').then(m => ({ default: m.CommandPalette })));
const AICompanion = lazy(() => import('./components/ui/AICompanion').then(m => ({ default: m.AICompanion })));

// Sections — critical path (above fold)
import { Hero } from './components/sections/Hero';

// Sections — lazy loaded (below fold)
const FeaturedImpact = lazy(() => import('./components/sections/FeaturedImpact').then(m => ({ default: m.FeaturedImpact })));
const About = lazy(() => import('./components/sections/About').then(m => ({ default: m.About })));
const EngineeringCapabilities = lazy(() => import('./components/sections/EngineeringCapabilities').then(m => ({ default: m.EngineeringCapabilities })));
const FeaturedProductsCinematic = lazy(() => import('./components/sections/FeaturedProductsCinematic').then(m => ({ default: m.FeaturedProductsCinematic })));
const Projects = lazy(() => import('./components/sections/Projects').then(m => ({ default: m.Projects })));
const Timeline = lazy(() => import('./components/sections/Timeline').then(m => ({ default: m.Timeline })));
const GitHubStats = lazy(() => import('./components/sections/GitHubStats').then(m => ({ default: m.GitHubStats })));
const BuildPhilosophy = lazy(() => import('./components/sections/BuildPhilosophy').then(m => ({ default: m.BuildPhilosophy })));
const Certifications = lazy(() => import('./components/sections/Certifications').then(m => ({ default: m.Certifications })));
const CurrentlyReading = lazy(() => import('./components/sections/CurrentlyReading').then(m => ({ default: m.CurrentlyReading })));
const Contact = lazy(() => import('./components/sections/Contact').then(m => ({ default: m.Contact })));

gsap.registerPlugin(ScrollTrigger);

function App() {
  const lenisRef = useRef<Lenis | null>(null);
  const [isCommandPaletteOpen, setIsCommandPaletteOpen] = useState(false);
  const [theme, setTheme] = useState<'dark' | 'light'>(() => {
    if (typeof window === 'undefined') return 'dark';
    const stored = window.localStorage.getItem('theme');
    if (stored === 'dark' || stored === 'light') return stored;
    return window.matchMedia('(prefers-color-scheme: light)').matches ? 'light' : 'dark';
  });
  const [themeTransitioning, setThemeTransitioning] = useState(false);

  const toggleTheme = useCallback(() => {
    setThemeTransitioning(true);
    // After the overlay starts fading in, switch the theme
    setTimeout(() => {
      setTheme((prev) => (prev === 'dark' ? 'light' : 'dark'));
    }, 80);
    // Let the overlay fade out after the theme swap
    setTimeout(() => {
      setThemeTransitioning(false);
    }, 350);
  }, []);

  useEffect(() => {
    document.documentElement.dataset.theme = theme;
    window.localStorage.setItem('theme', theme);
  }, [theme]);

  useEffect(() => {
    // Damped (lerp) scrolling: each wheel tick eases toward a target instead of
    // restarting a timed 1.2s animation, which keeps fast scrolls responsive.
    // Programmatic scrolls still pass their own `duration` via lenis.scrollTo().
    const lenis = new Lenis({
      lerp: 0.08,
      orientation: 'vertical',
      gestureOrientation: 'vertical',
      smoothWheel: true,
      wheelMultiplier: 0.95,
      touchMultiplier: 1.5,
    });
    lenisRef.current = lenis;
    window.__lenis = lenis;

    // Connect Lenis to GSAP's ticker as the single update loop.
    const raf = (time: number) => {
      lenis.raf(time * 1000); // Lenis expects milliseconds
    };
    lenis.on('scroll', ScrollTrigger.update);
    gsap.ticker.add(raf);
    // Restore GSAP lag smoothing (500ms max lag, 33ms target frame interval)
    // so momentary rendering spikes don't cause sudden hard animation jumps
    gsap.ticker.lagSmoothing(500, 33);

    // Route in-page anchors (#home, #contact, skip-link…) through Lenis so they
    // glide instead of triggering the browser's instant jump.
    const resolveHash = (hash: string | null) => {
      if (!hash || hash === '#') return null;
      try {
        return document.querySelector<HTMLElement>(hash);
      } catch {
        return null; // not a valid selector
      }
    };

    const scrollToHash = (target: HTMLElement) => {
      lenis.scrollTo(target, {
        duration: 1.0,
        easing: (t: number) => Math.min(1, 1.001 - Math.pow(2, -10 * t)),
      });
      // Move focus without re-triggering a scroll (skip-link accessibility)
      if (!target.hasAttribute('tabindex')) target.setAttribute('tabindex', '-1');
      target.focus({ preventScroll: true });
    };

    const handleAnchorClick = (event: MouseEvent) => {
      if (event.defaultPrevented || event.button !== 0 || event.metaKey || event.ctrlKey || event.shiftKey || event.altKey) return;
      const anchor = (event.target as Element | null)?.closest?.('a[href^="#"]');
      const hash = anchor?.getAttribute('href') ?? null;
      const target = resolveHash(hash);
      if (!target || !hash) return;
      event.preventDefault();
      // Keep deep links and back/forward working now that the native jump is prevented
      if (window.location.hash !== hash) window.history.pushState(null, '', hash);
      scrollToHash(target);
    };

    const handleHashChange = () => {
      const target = resolveHash(window.location.hash);
      if (target) scrollToHash(target);
    };

    document.addEventListener('click', handleAnchorClick);
    window.addEventListener('hashchange', handleHashChange);

    return () => {
      document.removeEventListener('click', handleAnchorClick);
      window.removeEventListener('hashchange', handleHashChange);
      lenis.destroy();
      window.__lenis = undefined;
      gsap.ticker.remove(raf);
    };
  }, []);

  // Lazy sections, swapped web fonts and decoding images all change page height
  // WITHOUT firing a window resize — so ScrollTrigger's cached trigger positions
  // (SectionHeading, About) go stale and reveals fire at the wrong scroll offset.
  // Recompute them whenever the document actually changes size.
  useEffect(() => {
    let refreshTimer: ReturnType<typeof setTimeout> | undefined;
    let disposed = false;
    let lastHeight = -1;

    const scheduleRefresh = () => {
      clearTimeout(refreshTimer);
      refreshTimer = setTimeout(() => {
        if (!disposed) ScrollTrigger.refresh();
      }, 200);
    };

    // Only react to real size changes (and converge if a refresh itself nudges layout)
    const observer = new ResizeObserver((entries) => {
      const height = entries[0]?.contentRect.height ?? 0;
      if (height === lastHeight) return;
      lastHeight = height;
      scheduleRefresh();
    });
    observer.observe(document.body);

    // Web fonts reflow headings after first paint, also without a resize event
    document.fonts?.ready.then(() => {
      if (!disposed) scheduleRefresh();
    });

    return () => {
      disposed = true;
      observer.disconnect();
      clearTimeout(refreshTimer);
    };
  }, []);

  return (
    <div className="min-h-screen bg-[var(--color-background)] text-[var(--color-text-main)] font-body selection:bg-[var(--color-primary)] selection:text-white">
      <SEO
        jsonLd={personStructuredData()}
        ogType="profile"
      />
      <a href="#main-content" className="skip-to-content">Skip to content</a>
      <BackgroundEffects theme={theme} />
      <Suspense fallback={null}>
        <AICompanion />
        <CommandPalette isOpen={isCommandPaletteOpen} setIsOpen={setIsCommandPaletteOpen} />
      </Suspense>
      <MacDock onOpenCommandPalette={() => setIsCommandPaletteOpen(true)} />
      
      <main id="main-content" className="relative z-10 w-full overflow-x-clip">
        <div data-ai-context="hero">
          <Hero theme={theme} toggleTheme={toggleTheme} />
        </div>

        {/* Theme transition overlay — a brief crossfade that makes the change feel deliberate */}
        <AnimatePresence>
          {themeTransitioning && (
            <motion.div
              key="theme-overlay"
              initial={{ opacity: 0 }}
              animate={{ opacity: 1 }}
              exit={{ opacity: 0 }}
              transition={{ duration: 0.15, ease: 'easeInOut' }}
              className="fixed inset-0 z-[100] pointer-events-none"
              style={{
                background: theme === 'dark'
                  ? 'rgba(255,255,255,0.50)'
                  : 'rgba(5,5,5,0.55)',
                backdropFilter: 'blur(6px)',
                WebkitBackdropFilter: 'blur(6px)',
              }}
            />
          )}
        </AnimatePresence>
        <Suspense fallback={null}>
          <div data-ai-context="impact">
            <ParallaxSection offset={120}><FeaturedImpact /></ParallaxSection>
          </div>
          
          <StoryConnector text="Every great product starts with a problem." />
          
          <div data-ai-context="about">
            <ParallaxSection offset={80}><About /></ParallaxSection>
          </div>
          <ParallaxSection offset={80}><EngineeringCapabilities /></ParallaxSection>
          
          <FeaturedProductsCinematic />
          
          <StoryConnector text="My curiosity evolved into intelligent systems." />
          
          <div data-ai-context="projects">
            <ParallaxSection offset={70}><Projects /></ParallaxSection>
          </div>
          
          <StoryConnector text="Every project became another lesson in product design." />
          
          <div data-ai-context="experience">
            <ParallaxSection offset={60}><Timeline /></ParallaxSection>
          </div>
          
          <StoryConnector text="Experience isn't just time spent, it's problems solved." />
          <div data-ai-context="github">
            <ParallaxSection offset={50}><GitHubStats /></ParallaxSection>
          </div>
          
          <StoryConnector text="How do I think about software?" />
          
          <div data-ai-context="philosophy">
            <ParallaxSection offset={80}><BuildPhilosophy /></ParallaxSection>
          </div>
          <div data-ai-context="learning">
            <ParallaxSection offset={60}><CurrentlyReading /></ParallaxSection>
          </div>
          
          <StoryConnector text="Learning never stops." />
          
          <div data-ai-context="certifications">
            <ParallaxSection offset={100}><Certifications /></ParallaxSection>
          </div>
          
          <StoryConnector text="Now let's build something meaningful." />
          
          <div data-ai-context="contact">
            <ParallaxSection offset={120}><Contact resumeUrl="/resume.pdf" /></ParallaxSection>
          </div>
        </Suspense>
      </main>
    </div>
  );
}

export default App;
