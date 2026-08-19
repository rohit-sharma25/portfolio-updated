import { motion } from 'framer-motion';
import { Mail, ArrowUpRight, Code2, Briefcase, Camera, Download } from 'lucide-react';

export function Contact({ resumeUrl }: { resumeUrl: string }) {
  const socials = [
    { name: 'GitHub', icon: Code2, href: 'https://github.com/rohit-sharma25' },
    { name: 'LinkedIn', icon: Briefcase, href: 'https://www.linkedin.com/in/rohit-sharma225/' },
    { name: 'Instagram', icon: Camera, href: 'https://www.instagram.com/rohiittt.s/' },
  ];

  return (
    <section id="contact" className="relative py-28 md:py-40 bg-[var(--color-background)] text-[var(--color-text-main)] border-t border-[var(--color-border)] overflow-hidden" aria-label="Contact">
      <div className="container relative z-10 max-w-4xl mx-auto px-6 text-center">
        <motion.div
          initial={{ opacity: 0, y: 30 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true, margin: "-100px" }}
          transition={{ duration: 0.8 }}
          className="space-y-8"
        >
          {/* Availability pill */}
          <div className="inline-flex items-center gap-2.5 px-4 py-2 rounded-full border border-[var(--color-border)] bg-[var(--color-surface)] backdrop-blur-md mb-2">
            <div className="w-2 h-2 rounded-full bg-emerald-400 animate-pulse" />
            <span className="text-xs font-mono tracking-wider uppercase text-white/80">Available for new opportunities</span>
          </div>
          
          <h2 className="text-4xl md:text-6xl lg:text-7xl font-bold font-heading tracking-tight text-white leading-tight">
            Let's build <br className="hidden md:block"/> something meaningful.
          </h2>
          
          <div className="flex flex-wrap justify-center gap-3 mt-8 max-w-2xl mx-auto">
            {['Freelance Opportunities', 'Startup Collaborations', 'AI Projects', 'Software Development', 'Innovative Product Ideas'].map((item, i) => (
              <span key={i} className="px-4 py-2 rounded-full bg-[var(--color-surface)] border border-[var(--color-border)] text-xs font-mono tracking-wider text-[var(--color-text-muted)]">
                {item}
              </span>
            ))}
          </div>

          <div className="pt-10 flex flex-col sm:flex-row items-center justify-center gap-4">
            <a
              href="mailto:rohit.sharma.rnks@gmail.com"
              className="flex items-center justify-center gap-2 rounded-full font-medium px-8 py-4 w-full sm:w-auto text-base transform hover:-translate-y-0.5 transition-all duration-300 cursor-pointer bg-white text-black hover:bg-white/90 shadow-sm hover:shadow-[0_4px_25px_rgba(255,255,255,0.2)]"
              data-lenis-prevent
            >
              <Mail className="w-4 h-4" />
              Email Me
            </a>

            <a
              href={resumeUrl}
              download
              className="flex items-center justify-center gap-2 rounded-full border border-white/20 bg-transparent text-white hover:border-white/50 hover:bg-white/5 transition-all duration-300 font-medium px-8 py-4 w-full sm:w-auto text-base transform hover:-translate-y-0.5"
              data-lenis-prevent
            >
              <Download className="w-4 h-4 text-white/80" />
              Download Resume
            </a>

            <a
              href="mailto:rohit.sharma.rnks@gmail.com?subject=Schedule%20a%20call"
              className="flex items-center gap-2 text-white/60 hover:text-white transition-colors py-3 font-medium text-sm group"
              data-lenis-prevent
            >
              <span>Schedule a call</span>
              <ArrowUpRight className="w-4 h-4 group-hover:translate-x-1 group-hover:-translate-y-1 transition-transform" />
            </a>
          </div>

          {/* Social Links */}
          <div className="pt-14">
            <p className="text-xs text-white/40 font-mono tracking-[0.2em] uppercase mb-6">
              Connect
            </p>
            <div className="flex flex-wrap items-center justify-center gap-4">
              {socials.map((social, i) => (
                <motion.a
                  key={i}
                  href={social.href}
                  target="_blank"
                  rel="noopener noreferrer"
                  initial={{ opacity: 0, y: 15 }}
                  whileInView={{ opacity: 1, y: 0 }}
                  viewport={{ once: true }}
                  transition={{ duration: 0.5, delay: i * 0.1 }}
                  className="group flex items-center gap-3.5 px-6 py-3.5 rounded-2xl border border-white/10 bg-[#0a0a0a] hover:bg-white/5 hover:border-white/25 transition-all duration-300"
                >
                  <div className="w-9 h-9 rounded-xl bg-black border border-white/15 flex items-center justify-center group-hover:scale-105 transition-transform duration-300">
                    <social.icon className="w-4 h-4 text-white/70 group-hover:text-white transition-colors" />
                  </div>
                  <div className="text-left">
                    <div className="text-sm font-medium text-white group-hover:text-white/90 transition-colors">
                      {social.name}
                    </div>
                    <div className="text-[10px] font-mono text-white/40 mt-0.5">
                      {social.href.replace('https://www.', '').replace('https://', '')}
                    </div>
                  </div>
                </motion.a>
              ))}
            </div>
          </div>
        </motion.div>

        {/* Footer Minimal Divider & Details */}
        <motion.footer 
          initial={{ opacity: 0 }}
          whileInView={{ opacity: 1 }}
          viewport={{ once: true }}
          transition={{ duration: 1, delay: 0.3 }}
          className="mt-28 pt-10 border-t border-white/10 flex flex-col items-center justify-center gap-6 text-center"
        >
          <div className="space-y-1.5">
            <h4 className="text-lg font-heading font-medium tracking-widest uppercase text-white">ROHIT SHARMA</h4>
            <p className="text-white/40 text-xs font-mono flex flex-col md:flex-row items-center gap-2 md:gap-4 justify-center">
              <span>AI ENGINEER</span>
              <span className="hidden md:inline">•</span>
              <span>FULL STACK ARCHITECT</span>
              <span className="hidden md:inline">•</span>
              <span>BUILDING INTELLIGENT PRODUCTS</span>
            </p>
          </div>
          
          <div className="flex items-center justify-between w-full mt-6 pt-6 border-t border-white/5 text-xs text-white/40 font-mono">
            <p>© {new Date().getFullYear()} Rohit Sharma. All rights reserved.</p>
            <div className="flex items-center gap-5">
              {socials.map((social, i) => (
                <a 
                  key={i} 
                  href={social.href}
                  target="_blank"
                  rel="noopener noreferrer"
                  className="hover:text-white transition-colors"
                  aria-label={social.name}
                >
                  <social.icon className="w-4 h-4" />
                </a>
              ))}
            </div>
          </div>
        </motion.footer>
      </div>
    </section>
  );
}
