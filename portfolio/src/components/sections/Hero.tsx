import { useEffect, useRef, useState } from 'react';
import { motion, useScroll, useTransform, AnimatePresence } from 'framer-motion';
import { Mail, ArrowUpRight, Menu, X } from 'lucide-react';

interface HeroProps {
  theme: 'dark' | 'light';
  toggleTheme: () => void;
}

// GitHub icon SVG
const GitHubIcon = () => (
  <svg className="w-[15px] h-[15px] fill-current" viewBox="0 0 24 24">
    <path d="M12 0C5.37 0 0 5.37 0 12c0 5.31 3.435 9.795 8.205 11.385.6.105.825-.255.825-.57 0-.285-.015-1.23-.015-2.235-3.015.555-3.795-.735-4.035-1.41-.135-.345-.72-1.41-1.23-1.695-.42-.225-1.02-.78-.015-.795.945-.015 1.62.87 1.845 1.23 1.08 1.815 2.805 1.305 3.495.99.105-.78.42-1.305.765-1.605-2.67-.3-5.46-1.335-5.46-5.925 0-1.305.465-2.385 1.23-3.225-.12-.3-.54-1.53.12-3.18 0 0 1.005-.315 3.3 1.23.96-.27 1.98-.405 3-.405s2.04.135 3 .405c2.295-1.56 3.3-1.23 3.3-1.23.66 1.65.24 2.88.12 3.18.765.84 1.23 1.905 1.23 3.225 0 4.605-2.805 5.625-5.475 5.925.435.375.81 1.095.81 2.22 0 1.605-.015 2.895-.015 3.3 0 .315.225.69.825.57A12.02 12.02 0 0024 12c0-6.63-5.37-12-12-12z" />
  </svg>
);

// LinkedIn icon SVG
const LinkedInIcon = () => (
  <svg className="w-[15px] h-[15px] fill-current" viewBox="0 0 24 24">
    <path d="M19 0h-14c-2.761 0-5 2.239-5 5v14c0 2.761 2.239 5 5 5h14c2.762 0 5-2.239 5-5v-14c0-2.761-2.262-5-5-5zm-11 19h-3v-11h3v11zm-1.5-12.268c-.966 0-1.75-.79-1.75-1.764s.784-1.764 1.75-1.764 1.75.79 1.75 1.764-.783 1.764-1.75 1.764zm13.5 12.268h-3v-5.604c0-3.368-4-3.113-4 0v5.604h-3v-11h3v1.765c1.396-2.586 7-2.777 7 2.476v6.759z" />
  </svg>
);

// Premium social icon with fill-on-hover micro-interaction
function SocialIcon({ href, label, children, delay, theme }: {
  href: string;
  label: string;
  children: React.ReactNode;
  delay: number;
  theme: 'dark' | 'light';
}) {
  const isLight = theme === 'light';
  return (
    <motion.a
      href={href}
      target={href.startsWith('mailto') ? undefined : '_blank'}
      rel="noopener noreferrer"
      aria-label={label}
      data-lenis-prevent
      initial={{ opacity: 0, y: 10 }}
      animate={{ opacity: 1, y: 0 }}
      transition={{ duration: 0.7, delay, ease: [0.16, 1, 0.3, 1] }}
      whileHover={{ y: -2, scale: 1.06 }}
      whileTap={{ scale: 0.95 }}
      className="group relative w-10 h-10 rounded-full flex items-center justify-center overflow-hidden cursor-pointer"
      style={{
        border: isLight ? '1px solid rgba(0,0,0,0.18)' : '1px solid rgba(255,255,255,0.20)',
        background: isLight ? 'rgba(0,0,0,0.04)' : 'rgba(255,255,255,0.03)',
        willChange: 'transform',
      }}
    >
      {/* Fill on hover */}
      <span
        className={`absolute inset-0 opacity-0 group-hover:opacity-100 rounded-full ${isLight ? 'bg-black' : 'bg-white'}`}
        style={{ transition: 'opacity 0.28s ease' }}
        aria-hidden="true"
      />
      {/* Icon — inverts on hover */}
      <span
        className={`relative z-10 ${isLight ? 'text-black/60 group-hover:text-white' : 'text-white/60 group-hover:text-black'}`}
        style={{ transition: 'color 0.28s ease' }}
      >
        {children}
      </span>
      {/* Soft shadow on hover */}
      <span
        className="absolute inset-0 rounded-full opacity-0 group-hover:opacity-100"
        style={{ boxShadow: isLight ? '0 4px 16px rgba(0,0,0,0.12)' : '0 4px 16px rgba(255,255,255,0.10)', transition: 'opacity 0.28s ease' }}
        aria-hidden="true"
      />
    </motion.a>
  );
}

// Subtle film grain canvas — editorial texture
function FilmGrain() {
  const canvasRef = useRef<HTMLCanvasElement>(null);

  useEffect(() => {
    const canvas = canvasRef.current;
    if (!canvas) return;
    const ctx = canvas.getContext('2d');
    if (!ctx) return;

    let animId: number;
    let isIntersecting = true;
    const SIZE = 250;
    canvas.width = SIZE;
    canvas.height = SIZE;

    const observer = new IntersectionObserver(
      ([entry]) => {
        isIntersecting = entry.isIntersecting;
      },
      { threshold: 0.01 }
    );
    observer.observe(canvas);

    let frame = 0;
    const loop = () => {
      // Pause when tab is hidden or element is off-screen
      if (document.visibilityState === 'hidden' || !isIntersecting) {
        animId = requestAnimationFrame(loop);
        return;
      }
      frame++;
      if (frame % 6 === 0) {
        const imgData = ctx.createImageData(SIZE, SIZE);
        const d = imgData.data;
        for (let i = 0; i < d.length; i += 4) {
          const v = Math.random() * 255;
          d[i] = v; d[i + 1] = v; d[i + 2] = v;
          d[i + 3] = 12;
        }
        ctx.putImageData(imgData, 0, 0);
      }
      animId = requestAnimationFrame(loop);
    };
    loop();
    return () => {
      cancelAnimationFrame(animId);
      observer.disconnect();
    };
  }, []);

  return (
    <canvas
      ref={canvasRef}
      aria-hidden="true"
      className="absolute inset-0 w-full h-full pointer-events-none z-[1] mix-blend-soft-light"
      style={{ opacity: 0.12, imageRendering: 'pixelated', transform: 'translateZ(0)' }}
    />
  );
}

// Shared nav links — used by the desktop bar and the mobile dropdown
const NAV_ITEMS = [
  { label: 'Home', href: '#home' },
  { label: 'About', href: '#about' },
  { label: 'Work', href: '#product' },
  { label: 'Contact', href: '#contact' },
];

export function Hero({ theme, toggleTheme }: HeroProps) {
  const sectionRef = useRef<HTMLDivElement>(null);
  const { scrollY } = useScroll();

  // Slow, luxurious parallax on scroll
  const containerOpacity = useTransform(scrollY, [0, 500], [1, 0]);
  const containerY = useTransform(scrollY, [0, 700], [0, 80]);
  const portraitY = useTransform(scrollY, [0, 700], [0, 40]);

  // Soft cursor spotlight — uses ref + rAF instead of setState to avoid re-renders
  const spotlightRef = useRef<HTMLDivElement>(null);
  useEffect(() => {
    let rafId: number;
    const onMouseMove = (e: MouseEvent) => {
      if (!rafId) {
        rafId = requestAnimationFrame(() => {
          if (spotlightRef.current) {
            const x = (e.clientX / window.innerWidth) * 100;
            const y = (e.clientY / window.innerHeight) * 100;
            spotlightRef.current.style.background =
              `radial-gradient(650px circle at ${x}% ${y}%, rgba(255,255,255,0.028), transparent 52%)`;
          }
          rafId = 0;
        });
      }
    };
    window.addEventListener('mousemove', onMouseMove, { passive: true });
    return () => {
      window.removeEventListener('mousemove', onMouseMove);
      cancelAnimationFrame(rafId);
    };
  }, []);

  // CTA hover states
  const [primaryHover, setPrimaryHover] = useState(false);
  const [secondaryHover, setSecondaryHover] = useState(false);
  // cursor state removed — spotlight uses ref + rAF for zero re-renders

  // Mobile nav menu
  const [mobileMenuOpen, setMobileMenuOpen] = useState(false);
  const mobileMenuTriggerRef = useRef<HTMLButtonElement>(null);

  // ESC to close mobile menu
  useEffect(() => {
    if (!mobileMenuOpen) return;
    const handleEsc = (e: KeyboardEvent) => {
      if (e.key === 'Escape') {
        setMobileMenuOpen(false);
        mobileMenuTriggerRef.current?.focus();
      }
    };
    window.addEventListener('keydown', handleEsc);
    return () => window.removeEventListener('keydown', handleEsc);
  }, [mobileMenuOpen]);

  const isLight = theme === 'light';

  return (
    <section
      ref={sectionRef}
      id="home"
      className="relative w-full min-h-screen overflow-hidden flex flex-col"
      style={{
        fontFamily: "'Clash Display', 'Inter', sans-serif",
        background: isLight ? '#F5F5F5' : '#050505',
        color: isLight ? '#111111' : '#FFFFFF',
        transition: 'background 0.5s ease, color 0.5s ease',
      }}
    >
      {/* ── Subtle film grain texture ── */}
      <FilmGrain />

      {/* ── Edge fades — only darken top and bottom, no center band ── */}
      <div
        aria-hidden="true"
        className="absolute inset-0 pointer-events-none z-[2]"
        style={{
          background: isLight
            ? 'linear-gradient(to bottom, rgba(245,245,245,0.72) 0%, transparent 15%, transparent 75%, rgba(245,245,245,0.92) 100%)'
            : 'linear-gradient(to bottom, rgba(5,5,5,0.72) 0%, transparent 15%, transparent 75%, rgba(5,5,5,0.92) 100%)',
          transition: 'background 0.5s ease',
        }}
      />

      {/* ── Soft cursor spotlight ── */}
      <div
        ref={spotlightRef}
        aria-hidden="true"
        className="absolute inset-0 pointer-events-none z-[2]"
        style={{
          background: isLight
            ? 'radial-gradient(650px circle at 50% 50%, rgba(0,0,0,0.022), transparent 52%)'
            : 'radial-gradient(650px circle at 50% 50%, rgba(255,255,255,0.028), transparent 52%)',
          transition: 'background 0.7s ease-out',
        }}
      />

      {/* ══════════════════════════════════════════════
          NAVBAR
      ══════════════════════════════════════════════ */}
      <motion.nav
        initial={{ opacity: 0, y: -14 }}
        animate={{ opacity: 1, y: 0 }}
        transition={{ duration: 1.0, ease: [0.16, 1, 0.3, 1] }}
        className="relative z-40 w-full flex items-center justify-between px-6 md:px-10 lg:px-14 pt-7 pb-4"
      >
        {/* Logo */}
        <motion.a
          href="#home"
          className="text-[13px] md:text-[14px] font-bold uppercase"
          style={{ fontFamily: "'Clash Display', sans-serif", letterSpacing: '0.24em', color: isLight ? '#111111' : '#FFFFFF' }}
          whileHover={{ opacity: 0.6, y: -1 }}
          transition={{ duration: 0.2, ease: 'easeOut' }}
        >
          ROHIT SHARMA
        </motion.a>

        {/* Nav links — centered */}
        <div
          className="hidden md:flex items-center gap-8 lg:gap-12 text-[11.5px] lg:text-[12px] uppercase tracking-[0.20em] font-medium"
          style={{ color: isLight ? 'rgba(17,17,17,0.45)' : 'rgba(255,255,255,0.45)' }}
        >
          {NAV_ITEMS.map((item, i) => (
            <motion.a
              key={item.label}
              href={item.href}
              initial={{ opacity: 0, y: -6 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ duration: 0.6, delay: 0.08 + i * 0.07, ease: [0.16, 1, 0.3, 1] }}
              className="relative group py-1"
              style={{ transition: 'color 0.28s ease', color: 'inherit' }}
              whileHover={{ color: isLight ? '#111111' : '#FFFFFF', y: -1 }}
            >
              {item.label}
              <span
                className="absolute bottom-0 left-0 h-[1px] w-0 group-hover:w-full"
                style={{ background: isLight ? 'rgba(17,17,17,0.5)' : 'rgba(255,255,255,0.6)', transition: 'width 0.28s ease' }}
              />
            </motion.a>
          ))}
        </div>

        {/* Right controls — hamburger (mobile only) + theme toggle */}
        <div className="flex items-center gap-2.5">
          {/* Mobile hamburger */}
          <motion.button
            ref={mobileMenuTriggerRef}
            onClick={() => setMobileMenuOpen((o) => !o)}
            aria-label="Toggle navigation menu"
            aria-expanded={mobileMenuOpen}
            aria-controls="mobile-nav"
            initial={{ opacity: 0 }}
            animate={{ opacity: 1 }}
            transition={{ duration: 0.8, delay: 0.4 }}
            whileTap={{ scale: 0.95 }}
            className="md:hidden relative w-10 h-10 rounded-full flex items-center justify-center cursor-pointer"
            style={{
              border: isLight ? '1px solid rgba(0,0,0,0.18)' : '1px solid rgba(255,255,255,0.18)',
              background: isLight ? 'rgba(0,0,0,0.04)' : 'rgba(255,255,255,0.05)',
              transition: 'border-color 0.3s ease, background 0.3s ease',
            }}
          >
            {mobileMenuOpen ? (
              <X className={`w-5 h-5 ${isLight ? 'text-black/70' : 'text-white/70'}`} />
            ) : (
              <Menu className={`w-5 h-5 ${isLight ? 'text-black/70' : 'text-white/70'}`} />)}
          </motion.button>

          {/* Theme toggle — refined to feel like part of the nav */}
          <motion.button
          onClick={toggleTheme}
          aria-label="Toggle theme"
          initial={{ opacity: 0 }}
          animate={{ opacity: 1 }}
          transition={{ duration: 0.8, delay: 0.4 }}
          whileHover={{ scale: 1.04 }}
          whileTap={{ scale: 0.96 }}
          className="relative w-[48px] h-[25px] rounded-full flex items-center px-[3px] cursor-pointer"
          style={{
            border: isLight ? '1px solid rgba(0,0,0,0.18)' : '1px solid rgba(255,255,255,0.18)',
            background: isLight ? 'rgba(0,0,0,0.05)' : 'rgba(255,255,255,0.05)',
            transition: 'border-color 0.3s ease, background 0.3s ease',
          }}
          onMouseEnter={(e) => {
            const el = e.currentTarget as HTMLButtonElement;
            el.style.borderColor = isLight ? 'rgba(0,0,0,0.38)' : 'rgba(255,255,255,0.38)';
            el.style.background = isLight ? 'rgba(0,0,0,0.08)' : 'rgba(255,255,255,0.08)';
          }}
          onMouseLeave={(e) => {
            const el = e.currentTarget as HTMLButtonElement;
            el.style.borderColor = isLight ? 'rgba(0,0,0,0.18)' : 'rgba(255,255,255,0.18)';
            el.style.background = isLight ? 'rgba(0,0,0,0.05)' : 'rgba(255,255,255,0.05)';
          }}
        >
          <motion.div
            className={`w-[18px] h-[18px] rounded-full ${isLight ? 'bg-black' : 'bg-white'}`}
            animate={{ x: theme === 'light' ? 21 : 0 }}
            transition={{ type: 'spring', stiffness: 500, damping: 32 }}
            style={{ boxShadow: isLight ? '0 1px 6px rgba(0,0,0,0.22)' : '0 1px 6px rgba(255,255,255,0.22)' }}
          />
        </motion.button>
        </div>

        {/* Mobile dropdown menu */}
        <AnimatePresence>
          {mobileMenuOpen && (
            <motion.div
              id="mobile-nav"
              role="menu"
              initial={{ opacity: 0, y: -10 }}
              animate={{ opacity: 1, y: 0 }}
              exit={{ opacity: 0, y: -10 }}
              transition={{ duration: 0.28, ease: [0.16, 1, 0.3, 1] }}
              className={`absolute top-full left-0 right-0 md:hidden z-40 backdrop-blur-xl ${isLight ? 'bg-white/95 border-b border-black/10' : 'bg-black/95 border-b border-white/10'}`}
            >
              <div className="flex flex-col px-6 py-3">
                {NAV_ITEMS.map((item) => (
                  <a
                    key={item.href}
                    href={item.href}
                    role="menuitem"
                    onClick={() => { setMobileMenuOpen(false); mobileMenuTriggerRef.current?.focus(); }}
                    className="flex items-center justify-between py-3.5 text-[12px] uppercase tracking-[0.20em] font-medium"
                    style={{ fontFamily: "'Clash Display', sans-serif", transition: 'color 0.28s ease', color: isLight ? 'rgba(17,17,17,0.6)' : 'rgba(255,255,255,0.6)' }}
                  >
                    {item.label}
                    <ArrowUpRight className="w-4 h-4 opacity-50" />
                  </a>
                ))}
              </div>
            </motion.div>
          )}
        </AnimatePresence>
      </motion.nav>

      {/* ══════════════════════════════════════════════
          HERO STAGE  — the key editorial composition
          
          Layer stack (bottom → top):
          z-0  Giant ROHIT + SHARMA text
          z-10 Portrait image (overlaps text)
          z-20 Left copy  (below portrait)
          z-20 Right copy (below portrait)
      ══════════════════════════════════════════════ */}
      <motion.div
        style={{ y: containerY, opacity: containerOpacity }}
        className="relative z-10 flex-1 flex flex-col"
      >
        {/* The stage: full width, relative, holds all layers */}
        <div className="relative w-full flex-1 flex flex-col justify-between">

          {/* ── TYPOGRAPHY + PORTRAIT STAGE ── */}
          <div className="relative w-full" style={{ minHeight: 'clamp(340px, 68vh, 780px)' }}>

            {/* ── Central bloom glow removed — was creating gray band behind text ── */}

            {/* ── Layer 0: Giant name typography — asymmetric split (ROHIT 44% / SHARMA 56%) ── */}
            {/* ROHIT slides from left, SHARMA from right — cinematic entrance */}
            <div
              aria-hidden="true"
              className="absolute inset-x-0 hidden md:flex items-center z-[2] pointer-events-none select-none"
              style={{ top: '52%', transform: 'translateY(-50%)' }}
            >
              {/* ROHIT — slides from left */}
              <motion.div
                initial={{ opacity: 0, x: -70 }}
                animate={{ opacity: 1, x: 0 }}
                transition={{ duration: 1.1, delay: 0.38, ease: [0.16, 1, 0.3, 1] }}
                style={{ width: '44%' }}
                className="flex justify-start items-center overflow-hidden pl-2 sm:pl-3 md:pl-4"
              >
                <span
                  className="font-black uppercase leading-none text-[length:clamp(1.55rem,8vw,2.2rem)] md:text-[length:clamp(2.2rem,10.2vw,11rem)]"
                  style={{
                    letterSpacing: '-0.034em',
                    fontFamily: "'Clash Display', sans-serif",
                    lineHeight: 0.92,
                    color: isLight ? '#111111' : '#FFFFFF',
                    textShadow: isLight
                      ? '0 0 60px rgba(0,0,0,0.08), 0 0 120px rgba(0,0,0,0.03)'
                      : '0 0 60px rgba(255,255,255,0.10), 0 0 120px rgba(255,255,255,0.04)',
                    display: 'block',
                    whiteSpace: 'nowrap',
                    WebkitFontSmoothing: 'antialiased',
                    MozOsxFontSmoothing: 'grayscale',
                    transition: 'color 0.5s ease',
                  } as React.CSSProperties}
                >
                  ROHIT
                </span>
              </motion.div>

              {/* SHARMA — slides from right */}
              <motion.div
                initial={{ opacity: 0, x: 70 }}
                animate={{ opacity: 1, x: 0 }}
                transition={{ duration: 1.1, delay: 0.46, ease: [0.16, 1, 0.3, 1] }}
                style={{ width: '56%' }}
                className="flex justify-end items-center overflow-hidden pr-2 sm:pr-3 md:pr-4"
              >
                <span
                  className="font-black uppercase leading-none text-[length:clamp(1.55rem,8vw,2.2rem)] md:text-[length:clamp(2.2rem,10.2vw,11rem)]"
                  style={{
                    letterSpacing: '-0.034em',
                    fontFamily: "'Clash Display', sans-serif",
                    lineHeight: 0.92,
                    color: isLight ? '#111111' : '#FFFFFF',
                    textShadow: isLight
                      ? '0 0 60px rgba(0,0,0,0.08), 0 0 120px rgba(0,0,0,0.03)'
                      : '0 0 60px rgba(255,255,255,0.10), 0 0 120px rgba(255,255,255,0.04)',
                    display: 'block',
                    whiteSpace: 'nowrap',
                    WebkitFontSmoothing: 'antialiased',
                    MozOsxFontSmoothing: 'grayscale',
                    transition: 'color 0.5s ease',
                  } as React.CSSProperties}
                >
                  SHARMA
                </span>
              </motion.div>
            </div>

            {/* ── Layer 0 Mobile: Staggered ROHIT / SHARMA — fills blank top area on mobile only ── */}
            <div
              aria-hidden="true"
              className="absolute inset-x-0 top-[6%] flex md:hidden flex-col z-[2] pointer-events-none select-none px-4"
            >
              {/* ROHIT — flush left */}
              <motion.span
                initial={{ opacity: 0, x: -30 }}
                animate={{ opacity: 1, x: 0 }}
                transition={{ duration: 1.1, delay: 0.38, ease: [0.16, 1, 0.3, 1] }}
                className="font-black uppercase leading-none"
                style={{
                  fontSize: 'clamp(2.8rem, 17vw, 4.8rem)',
                  letterSpacing: '-0.034em',
                  fontFamily: "'Clash Display', sans-serif",
                  lineHeight: 0.90,
                  color: isLight ? '#111111' : '#FFFFFF',
                  textShadow: isLight
                    ? '0 0 40px rgba(0,0,0,0.06)'
                    : '0 0 40px rgba(255,255,255,0.08)',
                  whiteSpace: 'nowrap',
                  WebkitFontSmoothing: 'antialiased',
                  transition: 'color 0.5s ease',
                  display: 'block',
                  textAlign: 'left',
                } as React.CSSProperties}
              >
                ROHIT
              </motion.span>
              {/* SHARMA — indented right (staggered) */}
              <motion.span
                initial={{ opacity: 0, x: 30 }}
                animate={{ opacity: 1, x: 0 }}
                transition={{ duration: 1.1, delay: 0.46, ease: [0.16, 1, 0.3, 1] }}
                className="font-black uppercase leading-none"
                style={{
                  fontSize: 'clamp(2.8rem, 17vw, 4.8rem)',
                  letterSpacing: '-0.034em',
                  fontFamily: "'Clash Display', sans-serif",
                  lineHeight: 0.90,
                  color: isLight ? '#111111' : '#FFFFFF',
                  textShadow: isLight
                    ? '0 0 40px rgba(0,0,0,0.06)'
                    : '0 0 40px rgba(255,255,255,0.08)',
                  whiteSpace: 'nowrap',
                  WebkitFontSmoothing: 'antialiased',
                  transition: 'color 0.5s ease',
                  display: 'block',
                  textAlign: 'right',
                } as React.CSSProperties}
              >
                SHARMA
              </motion.span>
            </div>

            {/* Portrait halo glow removed */}

            {/* ── Layer 10: Cinematic portrait — center, overlaps text ── */}
            <motion.div
              style={{ y: portraitY, top: '-8%' }}
              initial={{ opacity: 0, y: 34 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ duration: 1.5, delay: 0.22, ease: [0.16, 1, 0.3, 1] }}
              className="absolute inset-x-0 bottom-0 flex items-end justify-center z-10 pointer-events-none"
            >
              <h1 className="sr-only">Rohit Sharma — Computer Science Student | AI &amp; Technology</h1>
              {/* Breathing container — very subtle 9s loop, imperceptible */}
              <motion.div
                animate={{ scale: [1, 1.008, 1] }}
                transition={{ duration: 9, repeat: Infinity, ease: 'easeInOut', repeatType: 'loop' }}
                style={{
                  filter: 'drop-shadow(0 28px 44px rgba(0,0,0,0.72)) drop-shadow(0 4px 10px rgba(0,0,0,0.40))',
                  willChange: 'transform',
                  transformOrigin: 'bottom center',
                }}
              >
                <img
                  src="/rohit_nobg.webp"
                  onError={(e) => {
                    (e.currentTarget as HTMLImageElement).src = '/rohit.webp';
                  }}
                  alt="Rohit Sharma"
                  loading="eager"
                  decoding="async"
                  className="object-contain object-bottom max-w-[94vw] sm:max-w-[68vw] h-[length:clamp(320px,62vh,900px)] md:h-[length:clamp(360px,80vh,900px)]"
                  style={{
                    width: 'auto',
                    filter: 'grayscale(100%) contrast(1.18) brightness(1.06)',
                    marginBottom: '-2px',
                    WebkitMaskImage: 'linear-gradient(to bottom, black 68%, rgba(0,0,0,0.55) 87%, transparent 100%)',
                    maskImage: 'linear-gradient(to bottom, black 68%, rgba(0,0,0,0.55) 87%, transparent 100%)',
                  }}
                />
              </motion.div>
            </motion.div>

            {/* ── Layer 20: Left editorial copy (below ROHIT) — improved size & spacing ── */}
            <motion.div
              initial={{ opacity: 0, x: -24 }}
              animate={{ opacity: 1, x: 0 }}
              transition={{ duration: 1.0, delay: 0.68, ease: [0.16, 1, 0.3, 1] }}
              className="absolute bottom-5 sm:bottom-7 left-3 sm:left-4 md:left-8 lg:left-10 z-20 max-w-[160px] sm:max-w-[250px] md:max-w-[290px] pointer-events-none"
            >
              <p
                className="font-medium"
                style={{
                  fontSize: 'clamp(13px, 1.35vw, 19px)',
                  lineHeight: 1.60,
                  letterSpacing: '0.010em',
                  color: isLight ? 'rgba(17,17,17,0.80)' : 'rgba(255,255,255,0.80)',
                  fontFamily: "'Inter', sans-serif",
                  transition: 'color 0.5s ease',
                }}
              >
                Building intelligent digital products<br />
                that solve real-world problems.
              </p>
            </motion.div>

            {/* ── Layer 20: Right editorial quote — intentionally anchored ── */}
            <motion.div
              initial={{ opacity: 0, x: 24 }}
              animate={{ opacity: 1, x: 0 }}
              transition={{ duration: 1.0, delay: 0.76, ease: [0.16, 1, 0.3, 1] }}
              className="absolute bottom-7 right-4 md:right-8 lg:right-10 z-20 text-right max-w-[210px] md:max-w-[248px] pointer-events-none hidden sm:block"
            >
              {/* Thin editorial rule — anchors the quote visually */}
              <div style={{ width: '100%', height: '1px', background: isLight ? 'rgba(0,0,0,0.12)' : 'rgba(255,255,255,0.14)', marginBottom: '9px', transition: 'background 0.5s ease' }} />
              <p
                style={{
                  fontSize: 'clamp(12px, 1.05vw, 15px)',
                  lineHeight: 1.70,
                  letterSpacing: '0.016em',
                  color: isLight ? 'rgba(17,17,17,0.55)' : 'rgba(255,255,255,0.58)',
                  fontFamily: "'Inter', sans-serif",
                  fontStyle: 'italic',
                  fontWeight: 400,
                  transition: 'color 0.5s ease',
                }}
              >
                "I turn ideas into products —<br />
                not just code."
              </p>
            </motion.div>

          </div>

          {/* ══════════════════════════════════════════════
              BOTTOM BAR — social icons left, CTA right (with clearance for floating AI button)
          ══════════════════════════════════════════════ */}
          <motion.div
            initial={{ opacity: 0, y: 18 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 1.0, delay: 0.88, ease: [0.16, 1, 0.3, 1] }}
            className="relative z-30 flex items-center justify-between px-4 md:px-8 lg:px-10 pb-8 md:pb-10 pt-3 pr-12 md:pr-24"
          >
            {/* ── Social icons — premium fill-on-hover ── */}
            <div className="flex items-center gap-2.5">
              <SocialIcon href="https://github.com/rohit-sharma25" label="GitHub" delay={1.02} theme={theme}>
                <GitHubIcon />
              </SocialIcon>
              <SocialIcon href="https://www.linkedin.com/in/rohit-sharma225/" label="LinkedIn" delay={1.08} theme={theme}>
                <LinkedInIcon />
              </SocialIcon>
              <SocialIcon href="mailto:rohit.sharma.rnks@gmail.com" label="Email" delay={1.14} theme={theme}>
                <Mail className="w-[15px] h-[15px]" />
              </SocialIcon>
            </div>

            {/* ── CTA button group — primary + secondary ── */}
            <motion.div
              initial={{ opacity: 0, y: 10 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ duration: 0.8, delay: 1.0, ease: [0.16, 1, 0.3, 1] }}
              className="flex items-center gap-3"
            >
              {/* Secondary — Let's Build Together */}
              <motion.button
                onClick={() => {
                  const target = document.getElementById('contact');
                  if (!target) return;
                  const lenis = window.__lenis;
                  if (lenis) {
                    lenis.scrollTo(target, { duration: 1.2 });
                  } else {
                    target.scrollIntoView({ behavior: 'smooth' });
                  }
                }}
                onMouseEnter={() => setSecondaryHover(true)}
                onMouseLeave={() => setSecondaryHover(false)}
                whileHover={{ y: -2 }}
                whileTap={{ scale: 0.97 }}
                transition={{ duration: 0.22, ease: [0.16, 1, 0.3, 1] }}
                className="hidden sm:flex items-center gap-2 cursor-pointer"
                style={{
                  height: '46px',
                  padding: '0 22px',
                  borderRadius: '100px',
                  border: isLight
                    ? (secondaryHover ? '1px solid rgba(0,0,0,0.38)' : '1px solid rgba(0,0,0,0.20)')
                    : (secondaryHover ? '1px solid rgba(255,255,255,0.38)' : '1px solid rgba(255,255,255,0.20)'),
                  background: isLight
                    ? (secondaryHover ? 'rgba(0,0,0,0.06)' : 'transparent')
                    : (secondaryHover ? 'rgba(255,255,255,0.06)' : 'transparent'),
                  color: isLight
                    ? (secondaryHover ? 'rgba(17,17,17,0.90)' : 'rgba(17,17,17,0.55)')
                    : (secondaryHover ? 'rgba(255,255,255,0.90)' : 'rgba(255,255,255,0.55)'),
                  fontSize: '12.5px',
                  fontWeight: 500,
                  letterSpacing: '0.055em',
                  fontFamily: "'Inter', sans-serif",
                  transition: 'background 0.28s ease, color 0.28s ease, border-color 0.28s ease, box-shadow 0.28s ease',
                  boxShadow: secondaryHover
                    ? (isLight ? '0 4px 18px rgba(0,0,0,0.06)' : '0 4px 18px rgba(255,255,255,0.05)')
                    : 'none',
                  willChange: 'transform',
                }}
              >
                Let's Build Together
              </motion.button>

              {/* Primary — Explore My Work */}
              <motion.button
                onClick={() => {
                  const target = document.getElementById('product');
                  if (!target) return;
                  const lenis = window.__lenis;
                  if (lenis) {
                    lenis.scrollTo(target, { duration: 1.2 });
                  } else {
                    target.scrollIntoView({ behavior: 'smooth' });
                  }
                }}
                onMouseEnter={() => setPrimaryHover(true)}
                onMouseLeave={() => setPrimaryHover(false)}
                whileHover={{ y: -2 }}
                whileTap={{ scale: 0.97 }}
                transition={{ duration: 0.22, ease: [0.16, 1, 0.3, 1] }}
                className="flex items-center justify-center gap-2.5 cursor-pointer w-[46px] sm:w-auto px-0 sm:px-[26px]"
                style={{
                  height: '46px',
                  borderRadius: '100px',
                  background: isLight ? 'rgba(17,17,17,0.92)' : 'rgba(255,255,255,0.96)',
                  color: isLight ? '#FFFFFF' : '#050505',
                  fontSize: '12.5px',
                  fontWeight: 600,
                  letterSpacing: '0.05em',
                  fontFamily: "'Inter', sans-serif",
                  transition: 'background 0.28s ease, box-shadow 0.28s ease',
                  boxShadow: primaryHover
                    ? (isLight ? '0 6px 26px rgba(0,0,0,0.18), 0 2px 8px rgba(0,0,0,0.10)' : '0 6px 26px rgba(255,255,255,0.20), 0 2px 8px rgba(255,255,255,0.10)')
                    : (isLight ? '0 2px 10px rgba(0,0,0,0.10)' : '0 2px 10px rgba(255,255,255,0.08)'),
                  willChange: 'transform',
                  border: 'none',
                }}
              >
                <span className="hidden sm:inline">Explore My Work</span>
                <motion.span
                  animate={{ x: primaryHover ? 2 : 0 }}
                  transition={{ duration: 0.22, ease: 'easeOut' }}
                  style={{ display: 'flex', alignItems: 'center' }}
                >
                  <ArrowUpRight
                    style={{
                      width: '14px',
                      height: '14px',
                      opacity: primaryHover ? 0.88 : 0.65,
                      transition: 'opacity 0.28s ease',
                    }}
                  />
                </motion.span>
              </motion.button>
            </motion.div>
          </motion.div>

        </div>
      </motion.div>
    </section>
  );
}
