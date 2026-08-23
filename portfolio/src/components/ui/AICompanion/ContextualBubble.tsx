import { motion, AnimatePresence } from 'framer-motion';
import { X, ExternalLink, Download, MessageCircle, Eye, Sparkles } from 'lucide-react';
import type { ContextAction } from '../../../lib/ai/responseEngine';

interface ContextualBubbleProps {
  isVisible: boolean;
  message: string;
  actions?: ContextAction[];
  onClose: () => void;
  onActionClick: (action: ContextAction) => void;
}

const getActionIcon = (type: ContextAction['type']) => {
  switch (type) {
    case 'open_github': return <ExternalLink className="w-3.5 h-3.5" />;
    case 'download_resume': return <Download className="w-3.5 h-3.5" />;
    case 'contact': return <MessageCircle className="w-3.5 h-3.5" />;
    case 'view_case_study':
    case 'view_project': return <Eye className="w-3.5 h-3.5" />;
    default: return null;
  }
};

function formatBubbleMessage(message: string) {
  const cleaned = message
    .replace(/[*_`>#-]/g, '')
    .replace(/\s+/g, ' ')
    .trim();

  if (!cleaned) return 'Exploring this section...';

  // Return the first two sentences for a richer preview
  const sentences = cleaned.match(/[^.!?]+[.!?]+/g) || [cleaned];
  const preview = sentences.slice(0, 2).join(' ').trim();
  
  if (!preview) return 'Exploring this section...';
  if (preview.length <= 150) return preview;

  return `${preview.slice(0, 147).trimEnd()}...`;
}

export function ContextualBubble({ isVisible, message, actions, onClose, onActionClick }: ContextualBubbleProps) {
  return (
    <AnimatePresence>
      {isVisible && (
        <motion.div
          initial={{ opacity: 0, x: 30, scale: 0.95, filter: 'blur(10px)' }}
          animate={{ opacity: 1, x: 0, scale: 1, filter: 'blur(0px)' }}
          exit={{ opacity: 0, x: 20, scale: 0.95, filter: 'blur(10px)' }}
          transition={{ type: 'spring', stiffness: 400, damping: 30 }}
          className="absolute right-[calc(100%+16px)] top-1/2 -translate-y-1/2 w-[min(280px,calc(100vw-120px))] md:w-[320px] rounded-2xl p-4 md:p-5 shadow-[0_20px_40px_rgba(0,0,0,0.3)] z-40 overflow-hidden bg-[var(--color-surface)] border border-[color-mix(in_srgb,var(--color-text-main)_15%,transparent)]"
        >
          {/* Soft white/gray background glow */}
          <motion.div 
            className="absolute -top-20 -left-20 w-40 h-40 bg-[color-mix(in_srgb,var(--color-primary)_10%,transparent)] rounded-full blur-[40px] pointer-events-none"
            animate={{ x: [0, 50, 0], y: [0, 30, 0] }}
            transition={{ duration: 10, repeat: Infinity, ease: "linear" }}
          />
          
          <button
            onClick={onClose}
            aria-label="Dismiss R.AI message"
            className="absolute top-3 right-3 text-[var(--color-text-muted)] hover:text-[var(--color-text-main)] transition-colors bg-[color-mix(in_srgb,var(--color-text-main)_5%,transparent)] hover:bg-[color-mix(in_srgb,var(--color-text-main)_10%,transparent)] rounded-full p-1 cursor-pointer"
          >
            <X className="w-3.5 h-3.5" />
          </button>
          
          <div className="flex items-center gap-2 mb-3 relative z-10">
            <div className="flex items-center justify-center w-5 h-5 rounded-md bg-[var(--color-primary)] text-[var(--color-background)] shadow-[0_0_10px_rgba(128,128,128,0.3)]">
              <Sparkles className="w-3 h-3 text-[var(--color-background)]" />
            </div>
            <span className="text-[11px] font-bold uppercase tracking-widest text-[var(--color-text-main)]">
              R.AI Companion
            </span>
          </div>
          
          <p className="text-sm leading-relaxed mb-4 text-[var(--color-text-muted)] font-body relative z-10 line-clamp-4">
            {formatBubbleMessage(message)}
          </p>

          {actions && actions.length > 0 && (
            <div className="flex flex-wrap gap-2 pt-3 border-t border-[color-mix(in_srgb,var(--color-text-main)_10%,transparent)] relative z-10">
              {actions.map((action, i) => (
                <button
                  key={i}
                  onClick={() => onActionClick(action)}
                  className="flex items-center gap-1.5 text-xs font-medium bg-[color-mix(in_srgb,var(--color-text-main)_5%,transparent)] hover:bg-[color-mix(in_srgb,var(--color-text-main)_15%,transparent)] text-[color-mix(in_srgb,var(--color-text-main)_90%,transparent)] px-3 py-1.5 rounded-lg transition-all duration-300 border border-[color-mix(in_srgb,var(--color-text-main)_10%,transparent)] hover:border-[color-mix(in_srgb,var(--color-text-main)_30%,transparent)] cursor-pointer group"
                >
                  <span className="text-[color-mix(in_srgb,var(--color-text-main)_60%,transparent)] group-hover:text-[var(--color-text-main)] transition-colors">
                    {getActionIcon(action.type)}
                  </span>
                  {action.label}
                </button>
              ))}
            </div>
          )}
        </motion.div>
      )}
    </AnimatePresence>
  );
}
