import React, { useState } from 'react';
import { Drone } from './Drone';
import { ContextualBubble } from './ContextualBubble';
import { ChatInterface } from './ChatInterface';
import { useAIContext } from '../../../hooks/useAIContext';
import { usePortfolioTour } from '../../../hooks/usePortfolioTour';
import type { ContextAction } from '../../../lib/ai/responseEngine';
import { motion, AnimatePresence } from 'framer-motion';


export function AICompanion() {
  const { currentContext } = useAIContext();
  const tour = usePortfolioTour();
  
  const [isChatOpen, setIsChatOpen] = useState(false);
  const [isDroneHovered, setIsDroneHovered] = useState(false);
  
  const [dismissedStepIndex, setDismissedStepIndex] = useState<number | null>(null);
  const bubbleActions: ContextAction[] = [];
  const isBubbleVisible = tour.isActive && dismissedStepIndex !== tour.currentStepIndex;
  const bubbleMessage = tour.currentStep.message;

  const handleActionClick = (action: ContextAction) => {
    if (action.url) {
      if (action.url.startsWith('#')) {
        const el = document.querySelector<HTMLElement>(action.url);
        if (el) {
          const lenis = window.__lenis;
          if (lenis) {
            lenis.scrollTo(el, { duration: 1.2 });
          } else {
            el.scrollIntoView({ behavior: 'smooth' });
          }
        }
      } else {
        window.open(action.url, '_blank');
      }
    }
  };

  return (
    <>
      {/* Floating Drone Anchor */}
      <motion.div
        className="fixed z-[90] flex items-center"
        style={{ bottom: '5rem', right: '1.25rem' }}
      >
        <ContextualBubble 
          isVisible={isBubbleVisible} 
          message={bubbleMessage}
          actions={bubbleActions}
          onClose={() => setDismissedStepIndex(tour.currentStepIndex)}
          onActionClick={handleActionClick}
        />

        <div className="relative">
          <Drone 
            onClick={() => setIsChatOpen(true)}
            isHovered={isDroneHovered}
            onMouseEnter={() => setIsDroneHovered(true)}
            onMouseLeave={() => setIsDroneHovered(false)}
          />

          {/* Tour Mode Controls - Rendered below drone if active */}
          <AnimatePresence>
            {tour.isActive && (
              <motion.div
                initial={{ opacity: 0, y: 10 }}
                animate={{ opacity: 1, y: 0 }}
                exit={{ opacity: 0, y: 10 }}
                className="absolute top-full mt-4 right-0 flex gap-2"
              >
                <button onClick={tour.prevStep} disabled={tour.currentStepIndex === 0} className="px-3 py-1.5 bg-[var(--color-surface)] backdrop-blur text-xs rounded-full border border-[var(--color-border)] text-[var(--color-text-main)] disabled:opacity-40 cursor-pointer">Prev</button>
                <button onClick={tour.nextStep} className="px-3 py-1.5 bg-[var(--color-primary)] text-[var(--color-background)] text-xs font-medium rounded-full hover:opacity-90 border border-[var(--color-primary)] transition-all cursor-pointer">
                  {tour.currentStepIndex === tour.totalSteps - 1 ? 'Finish' : 'Next'}
                </button>
              </motion.div>
            )}
          </AnimatePresence>
        </div>
      </motion.div>

      {/* Full Screen Chat Overlay */}
      <ChatInterface 
        isOpen={isChatOpen} 
        onClose={() => setIsChatOpen(false)} 
        currentContext={currentContext}
      />
      




    </>
  );
}
