import { useState } from 'react';
import { motion, AnimatePresence } from 'framer-motion';
import { DashboardView } from './DashboardView';
import { SkillsView } from './SkillsView';
import { CapabilityModal } from './CapabilityModal';
import type { CapabilityPillar } from './data';
import { Layers, Terminal } from 'lucide-react';

export function EngineeringCapabilities() {
  const [activeView, setActiveView] = useState<'dashboard' | 'skills'>('dashboard');
  const [selectedCapability, setSelectedCapability] = useState<CapabilityPillar | null>(null);

  return (
    <section id="capabilities" className="relative py-24 border-t border-[color-mix(in_srgb,var(--color-text-main)_5%,transparent)] overflow-hidden" data-ai-context="capabilities">
      <div className="container max-w-7xl mx-auto px-6">
        
        {/* Header & Toggle */}
        <div className="flex flex-col items-center text-center mb-16 gap-6">
          <div>
            <h2 className="text-4xl md:text-5xl font-bold font-heading mb-4 text-transparent bg-clip-text bg-gradient-to-r from-[var(--color-primary)] to-[#22D3EE]">
              Engineering Capabilities
            </h2>
            <p className="text-[var(--color-text-muted)] text-lg md:text-xl max-w-2xl mx-auto">
              How I transform ideas into intelligent digital products.
            </p>
          </div>

          {/* Premium Toggle */}
          <div className="flex items-center p-1.5 rounded-2xl bg-[var(--color-surface)] border border-[var(--color-border)] shrink-0 relative w-fit">
            <button
              onClick={() => setActiveView('dashboard')}
              className={`relative z-10 flex items-center gap-2 px-6 py-2.5 rounded-xl text-sm font-medium transition-colors ${
                activeView === 'dashboard' ? 'text-[var(--color-background)] font-semibold' : 'text-[var(--color-text-muted)] hover:text-[var(--color-text-main)]'
              }`}
            >
              <Layers className="w-4 h-4" />
              Capabilities
            </button>
            <button
              onClick={() => setActiveView('skills')}
              className={`relative z-10 flex items-center gap-2 px-6 py-2.5 rounded-xl text-sm font-medium transition-colors ${
                activeView === 'skills' ? 'text-[var(--color-background)] font-semibold' : 'text-[var(--color-text-muted)] hover:text-[var(--color-text-main)]'
              }`}
            >
              <Terminal className="w-4 h-4" />
              Skills
            </button>
            
            {/* Animated Pill Background */}
            <div 
              className={`absolute top-1.5 bottom-1.5 rounded-xl bg-[var(--color-primary)] shadow-[0_4px_20px_rgba(0,0,0,0.1)] transition-all duration-300 ease-out z-0`}
              style={{
                left: activeView === 'dashboard' ? '6px' : 'calc(50% + 3px)',
                width: 'calc(50% - 9px)'
              }}
            />
          </div>
        </div>

        {/* Dynamic Views */}
        <div className="relative min-h-[600px]">
          <AnimatePresence mode="wait">
            {activeView === 'dashboard' ? (
              <motion.div
                key="dashboard"
                initial={{ opacity: 0, y: 20 }}
                animate={{ opacity: 1, y: 0 }}
                exit={{ opacity: 0, y: -20 }}
                transition={{ duration: 0.4 }}
              >
                <DashboardView onSelectCapability={setSelectedCapability} />
              </motion.div>
            ) : (
              <motion.div
                key="skills"
                initial={{ opacity: 0, y: 20 }}
                animate={{ opacity: 1, y: 0 }}
                exit={{ opacity: 0, y: -20 }}
                transition={{ duration: 0.4 }}
              >
                <SkillsView />
              </motion.div>
            )}
          </AnimatePresence>
        </div>

      </div>

      {/* Immersive Modal */}
      <CapabilityModal 
        capability={selectedCapability} 
        onClose={() => setSelectedCapability(null)} 
      />
    </section>
  );
}
