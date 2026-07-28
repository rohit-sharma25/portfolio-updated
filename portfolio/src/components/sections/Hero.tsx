import { useEffect, useRef, useState, useCallback } from 'react';
import { motion, useScroll, useTransform } from 'framer-motion';
import { ArrowRight, Mail } from 'lucide-react';
import { MagneticButton } from '../ui/MagneticButton';

interface HeroProps {
  theme: 'dark' | 'light';
  toggleTheme: () => void;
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
    const SIZE = 300;
    canvas.width = SIZE;
    canvas.height = SIZE;

    let frame = 0;
    const loop = () => {
      frame++;
      if (frame % 4 === 0) {
        const imgData = ctx.createImageData(SIZE, SIZE);
        const d = imgData.data;
        for (let i = 0; i < d.length; i += 4) {
          const v = Math.random() * 255;
          d[i] = v; d[i + 1] = v; d[i + 2] = v;
          d[i + 3] = 15; // very faint
        }
        ctx.putImageData(imgData, 0, 0);
      }
      animId = requestAnimationFrame(loop);
    };
    loop();
    return () => cancelAnimationFrame(animId);
  }, []);

  return (
    <canvas
      ref={canvasRef}
      aria-hidden="true"
      className="absolute inset-0 w-full h-full pointer-events-none z-[1] mix-blend-overlay"
      style={{ opacity: 0.35, imageRendering: 'pixelated' }}
    />
  );
}

export function Hero({ theme, toggleTheme }: HeroProps) {
  const sectionRef = useRef<HTMLDivElement>(null);
  const { scrollY } = useScroll();

  // Slow, luxurious parallax on scroll
  const containerOpacity = useTransform(scrollY, [0, 500], [1, 0]);
  const containerY = useTransform(scrollY, [0, 700], [0, 80]);
  const portraitY = useTransform(scrollY, [0, 700], [0, 40]);

  // Soft cursor spotlight
  const [cursor, setCursor] = useState({ x: 50, y: 50 });
  const onMouseMove = useCallback((e: MouseEvent) => {
    setCursor({
      x: (e.clientX / window.innerWidth) * 100,
      y: (e.clientY / window.innerHeight) * 100,
    });
  }, []);
  useEffect(() => {
    window.addEventListener('mousemove', onMouseMove);
    return () => window.removeEventListener('mousemove', onMouseMove);
  }, [onMouseMove]);

  return (
    <section
      ref={sectionRef}
      id="home"
      className="relative w-full min-h-screen bg-[#050505] text-white overflow-hidden flex flex-col"
      style={{ fontFamily: "'Clash Display', 'Inter', sans-serif" }}
    >
      {/* ── Subtle film grain texture ── */}
      <FilmGrain />

      {/* ── Radial vignette — darkens edges ── */}
      <div
        aria-hidden="true"
        className="absolute inset-0 pointer-events-none z-[2]"
        style={{
          background:
            'radial-gradient(ellipse 80% 80% at 50% 50%, transparent 30%, rgba(5,5,5,0.55) 65%, rgba(5,5,5,0.95) 100%)',
        }}
      />

      {/* ── Soft cursor spotlight ── */}
      <div
        aria-hidden="true"
        className="absolute inset-0 pointer-events-none z-[2]"
        style={{
          background: `radial-gradient(700px circle at ${cursor.x}% ${cursor.y}%, rgba(255,255,255,0.035), transparent 55%)`,
          transition: 'background 0.6s ease-out',
        }}
      />

      {/* ══════════════════════════════════════════════
          NAVBAR
      ══════════════════════════════════════════════ */}
      <motion.nav
        initial={{ opacity: 0, y: -16 }}
        animate={{ opacity: 1, y: 0 }}
        transition={{ duration: 1.0, ease: [0.16, 1, 0.3, 1] }}
        className="relative z-40 w-full flex items-center justify-between px-6 md:px-10 lg:px-14 pt-7 pb-4"
      >
        {/* Logo */}
        <a
          href="#home"
          className="text-sm md:text-base font-bold tracking-[0.22em] uppercase text-white hover:opacity-70 transition-opacity duration-300"
          style={{ fontFamily: "'Clash Display', sans-serif" }}
        >
          ROHIT SHARMA
        </a>

        {/* Nav links — centered */}
        <div className="hidden md:flex items-center gap-8 lg:gap-12 text-[11px] lg:text-xs uppercase tracking-[0.18em] font-medium text-white/50">
          {[
            { label: 'Home', href: '#home' },
            { label: 'About', href: '#about' },
            { label: 'Work', href: '#product' },
            { label: 'Contact', href: '#contact' },
          ].map((item) => (
            <a
              key={item.label}
              href={item.href}
              className="relative group py-1 hover:text-white transition-colors duration-300"
            >
              {item.label}
              <span className="absolute bottom-0 left-0 h-[1px] w-0 bg-white transition-all duration-300 group-hover:w-full" />
            </a>
          ))}
        </div>

        {/* Theme toggle */}
        <button
          onClick={toggleTheme}
          aria-label="Toggle theme"
          className="relative w-[52px] h-[28px] rounded-full border border-white/20 bg-[#111] flex items-center px-[4px] cursor-pointer hover:border-white/40 transition-colors duration-300"
        >
          <motion.div
            className="w-[20px] h-[20px] rounded-full bg-white shadow"
            animate={{ x: theme === 'light' ? 22 : 0 }}
            transition={{ type: 'spring', stiffness: 500, damping: 32 }}
          />
        </button>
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
          <div className="relative w-full" style={{ minHeight: 'clamp(380px, 75vh, 820px)' }}>

            {/* ── Central bloom glow — behind both words, from the center ── */}
            <div
              aria-hidden="true"
              className="absolute pointer-events-none select-none z-[1]"
              style={{
                top: '48%',
                left: '50%',
                transform: 'translate(-50%, -50%)',
                width: '70vw',
                height: '40vh',
                background: 'radial-gradient(ellipse 55% 60% at 50% 50%, rgba(255,255,255,0.13) 0%, rgba(255,255,255,0.05) 35%, transparent 70%)',
                filter: 'blur(18px)',
              }}
            />

            {/* ── Layer 0: Giant name typography — asymmetric split (ROHIT 44% / SHARMA 56%) ── */}
            <motion.div
              initial={{ opacity: 0 }}
              animate={{ opacity: 1 }}
              transition={{ duration: 1.4, ease: [0.16, 1, 0.3, 1] }}
              aria-hidden="true"
              className="absolute inset-x-0 flex items-center z-[2] pointer-events-none select-none"
              style={{ top: '48%', transform: 'translateY(-50%)' }}
            >
              {/* ROHIT — 44% of width, pinned to left edge */}
              <div style={{ width: '44%' }} className="flex justify-start items-center overflow-hidden pl-2 sm:pl-3 md:pl-4">
                <span
                  className="font-black uppercase leading-none text-white"
                  style={{
                    fontSize: 'clamp(2.2rem, 10.2vw, 11rem)',
                    letterSpacing: '-0.03em',
                    fontFamily: "'Clash Display', sans-serif",
                    lineHeight: 1,
                    textShadow: '0 0 60px rgba(255,255,255,0.55), 0 0 120px rgba(255,255,255,0.25), 0 0 200px rgba(255,255,255,0.1)',
                    display: 'block',
                    whiteSpace: 'nowrap',
                  }}
                >
                  ROHIT
                </span>
              </div>

              {/* SHARMA — 56% of width, pinned to right edge */}
              <div style={{ width: '56%' }} className="flex justify-end items-center overflow-hidden pr-2 sm:pr-3 md:pr-4">
                <span
                  className="font-black uppercase leading-none text-white"
                  style={{
                    fontSize: 'clamp(2.2rem, 10.2vw, 11rem)',
                    letterSpacing: '-0.03em',
                    fontFamily: "'Clash Display', sans-serif",
                    lineHeight: 1,
                    textShadow: '0 0 60px rgba(255,255,255,0.55), 0 0 120px rgba(255,255,255,0.25), 0 0 200px rgba(255,255,255,0.1)',
                    display: 'block',
                    whiteSpace: 'nowrap',
                  }}
                >
                  SHARMA
                </span>
              </div>
            </motion.div>

            {/* ── Portrait halo glow — soft white bloom behind portrait ── */}
            <div
              aria-hidden="true"
              className="absolute inset-x-0 bottom-0 flex justify-center pointer-events-none z-[9]"
              style={{
                top: '15%',
              }}
            >
              <div
                style={{
                  width: 'clamp(280px, 36vw, 520px)',
                  height: '80%',
                  background: 'radial-gradient(ellipse 60% 75% at 50% 50%, rgba(255,255,255,0.08) 0%, rgba(255,255,255,0.03) 45%, transparent 70%)',
                  filter: 'blur(28px)',
                }}
              />
            </div>

            {/* ── Layer 10: Cinematic portrait — center, overlaps text ── */}
            <motion.div
              style={{ y: portraitY }}
              initial={{ opacity: 0, y: 30 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ duration: 1.6, delay: 0.15, ease: [0.16, 1, 0.3, 1] }}
              className="absolute inset-x-0 top-0 bottom-0 flex items-end justify-center z-10 pointer-events-none"
            >
              <h1 className="sr-only">Rohit Sharma — AI Engineer & Full Stack Architect</h1>
              <img
                src="/rohit_nobg.png"
                onError={(e) => {
                  (e.currentTarget as HTMLImageElement).src = '/rohit.png';
                }}
                alt="Rohit Sharma"
                loading="eager"
                decoding="async"
                className="object-contain object-bottom max-w-[85vw] sm:max-w-[68vw]"
                style={{
                  height: 'clamp(360px, 80vh, 900px)',
                  width: 'auto',
                  filter: 'grayscale(100%) contrast(1.15) brightness(1.08)',
                  marginBottom: '-2px',
                  WebkitMaskImage: 'linear-gradient(to bottom, black 72%, transparent 98%)',
                  maskImage: 'linear-gradient(to bottom, black 72%, transparent 98%)',
                }}
              />
            </motion.div>

            {/* ── Layer 20: Left editorial copy (below ROHIT) ── */}
            <motion.div
              initial={{ opacity: 0, x: -20 }}
              animate={{ opacity: 1, x: 0 }}
              transition={{ duration: 1.2, delay: 0.5, ease: [0.16, 1, 0.3, 1] }}
              className="absolute bottom-4 sm:bottom-6 left-3 sm:left-4 md:left-8 lg:left-10 z-20 max-w-[190px] sm:max-w-[230px] md:max-w-[280px] pointer-events-none"
            >
              <p className="text-[12px] sm:text-[13px] md:text-sm text-white font-medium leading-snug mb-0.5 sm:mb-1">
                Building intelligent digital products
              </p>
              <p className="text-[12px] sm:text-[13px] md:text-sm text-white font-medium leading-snug">
                that solve real-world problems.
              </p>
            </motion.div>

            {/* ── Layer 20: Right editorial copy (below SHARMA) ── */}
            <motion.div
              initial={{ opacity: 0, x: 20 }}
              animate={{ opacity: 1, x: 0 }}
              transition={{ duration: 1.2, delay: 0.6, ease: [0.16, 1, 0.3, 1] }}
              className="absolute bottom-6 right-4 md:right-8 lg:right-10 z-20 text-right max-w-[200px] md:max-w-[240px] pointer-events-none hidden sm:block"
            >
              <p className="text-[12px] md:text-sm text-white/80 font-medium leading-snug">
                I turn ideas into products —<br />
                not just code.
              </p>
            </motion.div>

          </div>

          {/* ══════════════════════════════════════════════
              BOTTOM BAR — social icons left, CTA right (with clearance for floating AI button)
          ══════════════════════════════════════════════ */}
          <motion.div
            initial={{ opacity: 0, y: 16 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 1.0, delay: 0.7, ease: [0.16, 1, 0.3, 1] }}
            className="relative z-30 flex items-center justify-between px-4 md:px-8 lg:px-10 pb-8 md:pb-10 pt-4 pr-16 md:pr-24"
          >
            {/* Social icons */}
            <div className="flex items-center gap-3">
              {/* GitHub */}
              <a
                href="https://github.com/rohit-sharma25"
                target="_blank"
                rel="noopener noreferrer"
                aria-label="GitHub"
                className="w-10 h-10 rounded-full flex items-center justify-center text-white/70 hover:text-white transition-all duration-300"
                style={{ border: '1px solid rgba(255,255,255,0.35)', background: 'rgba(255,255,255,0.04)' }}
              >
                <svg className="w-[16px] h-[16px] fill-current" viewBox="0 0 24 24">
                  <path d="M12 0C5.37 0 0 5.37 0 12c0 5.31 3.435 9.795 8.205 11.385.6.105.825-.255.825-.57 0-.285-.015-1.23-.015-2.235-3.015.555-3.795-.735-4.035-1.41-.135-.345-.72-1.41-1.23-1.695-.42-.225-1.02-.78-.015-.795.945-.015 1.62.87 1.845 1.23 1.08 1.815 2.805 1.305 3.495.99.105-.78.42-1.305.765-1.605-2.67-.3-5.46-1.335-5.46-5.925 0-1.305.465-2.385 1.23-3.225-.12-.3-.54-1.53.12-3.18 0 0 1.005-.315 3.3 1.23.96-.27 1.98-.405 3-.405s2.04.135 3 .405c2.295-1.56 3.3-1.23 3.3-1.23.66 1.65.24 2.88.12 3.18.765.84 1.23 1.905 1.23 3.225 0 4.605-2.805 5.625-5.475 5.925.435.375.81 1.095.81 2.22 0 1.605-.015 2.895-.015 3.3 0 .315.225.69.825.57A12.02 12.02 0 0024 12c0-6.63-5.37-12-12-12z" />
                </svg>
              </a>

              {/* LinkedIn */}
              <a
                href="https://linkedin.com/in/rohit-sharma25"
                target="_blank"
                rel="noopener noreferrer"
                aria-label="LinkedIn"
                className="w-10 h-10 rounded-full flex items-center justify-center text-white/70 hover:text-white transition-all duration-300"
                style={{ border: '1px solid rgba(255,255,255,0.35)', background: 'rgba(255,255,255,0.04)' }}
              >
                <svg className="w-[16px] h-[16px] fill-current" viewBox="0 0 24 24">
                  <path d="M19 0h-14c-2.761 0-5 2.239-5 5v14c0 2.761 2.239 5 5 5h14c2.762 0 5-2.239 5-5v-14c0-2.761-2.262-5-5-5zm-11 19h-3v-11h3v11zm-1.5-12.268c-.966 0-1.75-.79-1.75-1.764s.784-1.764 1.75-1.764 1.75.79 1.75 1.764-.783 1.764-1.75 1.764zm13.5 12.268h-3v-5.604c0-3.368-4-3.113-4 0v5.604h-3v-11h3v1.765c1.396-2.586 7-2.777 7 2.476v6.759z" />
                </svg>
              </a>

              {/* Email */}
              <a
                href="mailto:rohit.sharma.rnks@gmail.com"
                aria-label="Email"
                className="w-10 h-10 rounded-full flex items-center justify-center text-white/70 hover:text-white transition-all duration-300"
                style={{ border: '1px solid rgba(255,255,255,0.35)', background: 'rgba(255,255,255,0.04)' }}
              >
                <Mail className="w-[16px] h-[16px]" />
              </a>
            </div>

            {/* Explore My Work CTA */}
            <MagneticButton
              className="group flex items-center gap-3 text-white text-[13px] md:text-sm font-medium tracking-wider hover:opacity-70 transition-opacity duration-300 cursor-pointer"
              onClick={() => document.getElementById('product')?.scrollIntoView({ behavior: 'smooth' })}
            >
              <span>Explore My Work</span>
              <ArrowRight className="w-4 h-4 transition-transform duration-300 group-hover:translate-x-1" />
            </MagneticButton>
          </motion.div>

        </div>
      </motion.div>
    </section>
  );
}
