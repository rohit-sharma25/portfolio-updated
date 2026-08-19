import { useEffect, useRef, useState, useCallback, lazy, Suspense } from 'react';
import { motion, AnimatePresence } from 'framer-motion';
import Lenis from '@studio-freight/lenis';
import { gsap } from 'gsap';
import { ScrollTrigger } from 'gsap/ScrollTrigger';

import { SEO, personStructuredData } from './components/SEO';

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
    const lenis = new Lenis({
      duration: 1.2,
      easing: (t) => Math.min(1, 1.001 - Math.pow(2, -10 * t)),
      orientation: 'vertical',
      gestureOrientation: 'vertical',
      smoothWheel: true,
      wheelMultiplier: 1,
      touchMultiplier: 2,
    });
    lenisRef.current = lenis;
    (window as any).__lenis = lenis;

    // Connect Lenis to GSAP's ticker as the single update loop
    lenis.on('scroll', ScrollTrigger.update);
    gsap.ticker.add((time) => {
      lenis.raf(time * 1000); // Lenis expects milliseconds
    });
    gsap.ticker.lagSmoothing(0);

    return () => {
      lenis.destroy();
      (window as any).__lenis = undefined;
      gsap.ticker.remove((time) => lenis.raf(time * 1000));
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
