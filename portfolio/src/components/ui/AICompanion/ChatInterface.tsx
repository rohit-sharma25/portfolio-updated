import React, { useState, useEffect, useRef, useCallback } from 'react';
import { motion, AnimatePresence } from 'framer-motion';
import { X, Send, Command, CornerDownLeft, Cpu, Sparkles } from 'lucide-react';
import { aiEngine } from '../../../lib/ai/responseEngine';
import type { ContextAction } from '../../../lib/ai/responseEngine';
import { personality } from '../../../lib/ai/personality';

interface ChatInterfaceProps {
  isOpen: boolean;
  onClose: () => void;
  currentContext: string | null;
}

interface Message {
  id: string;
  sender: 'user' | 'ai';
  text: string;
  actions?: ContextAction[];
}

export function ChatInterface({ isOpen, onClose, currentContext }: ChatInterfaceProps) {
  const [input, setInput] = useState('');
  const [messages, setMessages] = useState<Message[]>([
    {
      id: 'welcome',
      sender: 'ai',
      text: `Hello! I'm ${personality.name}, ${personality.identity} How can I help you explore Rohit's work today?`,
    }
  ]);
  const [isTyping, setIsTyping] = useState(false);
  const messagesEndRef = useRef<HTMLDivElement>(null);
  const chatContainerRef = useRef<HTMLDivElement>(null);
  const modalRef = useRef<HTMLDivElement>(null);
  const inputRef = useRef<HTMLInputElement>(null);
  const messageIdRef = useRef(0);
  const [userScrolledUp, setUserScrolledUp] = useState(false);

  const nextMessageId = () => `message-${++messageIdRef.current}`;

  // Stop Lenis (global smooth scroll) from hijacking wheel events inside the chat modal.
  const stopScrollPropagation = useCallback((e: WheelEvent) => {
    const container = chatContainerRef.current;
    if (!container) return;

    const { scrollTop, scrollHeight, clientHeight } = container;
    const isScrollable = scrollHeight > clientHeight;
    if (!isScrollable) return;

    const scrollingUp = e.deltaY < 0;
    const scrollingDown = e.deltaY > 0;
    const atTop = scrollTop === 0;
    const atBottom = scrollTop + clientHeight >= scrollHeight - 1;

    if ((scrollingUp && !atTop) || (scrollingDown && !atBottom)) {
      e.stopPropagation();
    } else if (isScrollable) {
      e.stopPropagation();
    }
  }, []);

  // Attach/detach wheel blocker when modal opens/closes
  useEffect(() => {
    const modal = modalRef.current;
    if (!modal || !isOpen) return;
    modal.addEventListener('wheel', stopScrollPropagation, { passive: false });
    return () => modal.removeEventListener('wheel', stopScrollPropagation);
  }, [isOpen, stopScrollPropagation]);

  // Detect if user has scrolled up manually
  useEffect(() => {
    const container = chatContainerRef.current;
    if (!container) return;

    const handleScroll = () => {
      const { scrollTop, scrollHeight, clientHeight } = container;
      const isNearBottom = scrollHeight - scrollTop - clientHeight < 100;
      setUserScrolledUp(!isNearBottom);
    };

    container.addEventListener('scroll', handleScroll, { passive: true });
    return () => container.removeEventListener('scroll', handleScroll);
  }, []);

  // Auto-scroll only when user hasn't scrolled up
  useEffect(() => {
    if (messagesEndRef.current && !userScrolledUp) {
      messagesEndRef.current.scrollIntoView({ behavior: 'smooth' });
    }
  }, [messages, isTyping, userScrolledUp]);

  useEffect(() => {
    const handleKeyDown = (e: KeyboardEvent) => {
      if (e.key === 'Escape' && isOpen) onClose();
    };
    window.addEventListener('keydown', handleKeyDown);
    return () => window.removeEventListener('keydown', handleKeyDown);
  }, [isOpen, onClose]);

  // Focus input when modal opens
  useEffect(() => {
    if (isOpen) {
      // Small delay to let animation finish
      const timer = setTimeout(() => inputRef.current?.focus(), 300);
      return () => clearTimeout(timer);
    }
  }, [isOpen]);

  const handleSend = async (overrideText?: string) => {
    const text = overrideText ?? input;
    if (!text.trim()) return;

    const userMessage: Message = { id: nextMessageId(), sender: 'user', text };
    setMessages(prev => [...prev, userMessage]);
    setInput('');
    setIsTyping(true);

    try {
      const response = await aiEngine.getResponse(text, currentContext || undefined);

      const aiMessage: Message = {
        id: nextMessageId(),
        sender: 'ai',
        text: response.text,
        actions: response.actions
      };

      setMessages(prev => [...prev, aiMessage]);
    } catch (error) {
      console.error('AI companion failed to respond', error);
      setMessages(prev => [...prev, {
        id: nextMessageId(),
        sender: 'ai',
        text: "Sorry, I encountered an error. Please try again."
      }]);
    } finally {
      setIsTyping(false);
    }
  };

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
          onClose();
        }
      } else {
        window.open(action.url, '_blank');
      }
    }
  };

  const handleSuggestedPrompt = (prompt: string) => {
    handleSend(prompt).catch(() => {});
  };

  return (
    <AnimatePresence>
      {isOpen && (
        <motion.div
          initial={{ opacity: 0 }}
          animate={{ opacity: 1 }}
          exit={{ opacity: 0 }}
          transition={{ duration: 0.3 }}
          className="fixed inset-0 z-[100] flex items-center justify-center bg-black/60 backdrop-blur-md px-4 py-[5vh] sm:p-4 md:p-8"
        >
          <motion.div
            ref={modalRef}
            initial={{ scale: 0.95, y: 20, opacity: 0 }}
            animate={{ scale: 1, y: 0, opacity: 1 }}
            exit={{ scale: 0.95, y: 20, opacity: 0 }}
            transition={{ type: 'spring', damping: 25, stiffness: 300 }}
            role="dialog"
            aria-modal="true"
            aria-label="R.AI chat assistant"
            className="relative w-full sm:max-w-4xl h-full max-h-[90dvh] bg-[var(--color-background)] border border-[color-mix(in_srgb,var(--color-text-main)_10%,transparent)] rounded-3xl shadow-2xl flex flex-col"
            style={{ 
              overflow: 'hidden',
              paddingBottom: 'env(safe-area-inset-bottom, 0px)'
            }}
          >
            {/* Header */}
            <div className="flex items-center justify-between px-4 sm:px-6 py-3 sm:py-4 border-b border-[color-mix(in_srgb,var(--color-text-main)_10%,transparent)] bg-[var(--color-surface)] shrink-0">
              <div className="flex items-center gap-2.5 sm:gap-3">
                <div className="relative flex items-center justify-center w-9 h-9 sm:w-10 sm:h-10 rounded-full bg-[color-mix(in_srgb,var(--color-primary)_10%,transparent)] shadow-[0_0_15px_rgba(128,128,128,0.15)] border border-[color-mix(in_srgb,var(--color-text-main)_20%,transparent)]">
                   <Cpu className="w-4 h-4 sm:w-5 sm:h-5 text-[var(--color-text-main)]" />
                </div>
                <div>
                  <h2 className="text-base sm:text-lg font-medium text-[var(--color-text-main)]">{personality.name}</h2>
                  <p className="text-[10px] sm:text-xs text-[var(--color-text-muted)] flex items-center gap-1">
                    <Sparkles className="w-2.5 h-2.5 sm:w-3 sm:h-3 text-[var(--color-text-main)]" /> Digital Twin
                  </p>
                </div>
              </div>
              <button
                onClick={onClose}
                aria-label="Close R.AI chat"
                className="p-2 text-[var(--color-text-muted)] hover:text-[var(--color-text-main)] hover:bg-[color-mix(in_srgb,var(--color-text-main)_10%,transparent)] rounded-full transition-colors cursor-pointer"
              >
                <X className="w-5 h-5" />
              </button>
            </div>

            {/* Chat Area */}
            <div
              ref={chatContainerRef}
              className="flex-1 min-h-0 p-3 sm:p-4 md:p-6 space-y-3 sm:space-y-4 md:space-y-6 custom-scrollbar bg-[var(--color-background)]"
              style={{ overflowY: 'scroll', overscrollBehavior: 'contain' }}
            >
              {messages.map((msg) => (
                <motion.div
                  key={msg.id}
                  initial={{ opacity: 0, y: 10 }}
                  animate={{ opacity: 1, y: 0 }}
                  className={`flex ${msg.sender === 'user' ? 'justify-end' : 'justify-start'}`}
                >
                  <div className={`max-w-[85%] sm:max-w-[80%] md:max-w-[70%] rounded-2xl px-4 py-3 sm:px-5 sm:py-4 ${
                    msg.sender === 'user' 
                      ? 'bg-[color-mix(in_srgb,var(--color-primary)_15%,transparent)] border border-[color-mix(in_srgb,var(--color-primary)_20%,transparent)] text-[var(--color-text-main)] shadow-md' 
                      : 'bg-[var(--color-surface)] border border-[color-mix(in_srgb,var(--color-text-main)_10%,transparent)] text-[var(--color-text-main)]/80'
                  }`}>
                    <p className="leading-relaxed text-sm sm:text-base">{msg.text}</p>
                    
                    {/* Context Actions */}
                    {msg.actions && msg.actions.length > 0 && (
                      <div className="flex flex-wrap gap-2 mt-3 sm:mt-4 pt-2.5 sm:pt-3 border-t border-[color-mix(in_srgb,var(--color-text-main)_10%,transparent)]">
                        {msg.actions.map((action, i) => (
                          <button
                            key={i}
                            onClick={() => handleActionClick(action)}
                            className="text-[10px] sm:text-xs px-3 sm:px-3.5 py-1.5 rounded-full bg-[color-mix(in_srgb,var(--color-primary)_10%,transparent)] hover:bg-[color-mix(in_srgb,var(--color-primary)_20%,transparent)] text-[var(--color-text-main)] transition-colors border border-[color-mix(in_srgb,var(--color-primary)_20%,transparent)] flex items-center gap-2 cursor-pointer"
                          >
                            {action.label}
                          </button>
                        ))}
                      </div>
                    )}
                  </div>
                </motion.div>
              ))}
              
              {isTyping && (
                <motion.div
                  initial={{ opacity: 0 }}
                  animate={{ opacity: 1 }}
                  className="flex justify-start"
                >
                  <div className="bg-[var(--color-surface)] border border-[color-mix(in_srgb,var(--color-text-main)_10%,transparent)] rounded-2xl px-5 py-4 flex items-center gap-1.5">
                    <div className="w-2 h-2 rounded-full bg-[var(--color-text-main)] animate-bounce" style={{ animationDelay: '0ms' }} />
                    <div className="w-2 h-2 rounded-full bg-[var(--color-text-main)] animate-bounce" style={{ animationDelay: '150ms' }} />
                    <div className="w-2 h-2 rounded-full bg-[var(--color-text-main)] animate-bounce" style={{ animationDelay: '300ms' }} />
                  </div>
                </motion.div>
              )}
              <div ref={messagesEndRef} />
            </div>

            {/* Input Area */}
            <div className="px-3 pt-3 pb-[max(12px,env(safe-area-inset-bottom,12px))] sm:px-4 sm:pt-4 sm:pb-4 md:px-6 md:pt-6 md:pb-6 border-t border-[color-mix(in_srgb,var(--color-text-main)_10%,transparent)] bg-[var(--color-surface)] shrink-0">
              {/* Suggested Prompts */}
              <div className="flex gap-2 mb-2.5 sm:mb-3 md:mb-4 overflow-x-auto pb-1.5 scrollbar-hide" role="group" aria-label="Suggested prompts">
                {['Who is Rohit?', 'What hackathons has he won?', 'Show me his best projects', 'What are his AI skills?', 'Tell me about his internships', 'Download resume'].map((prompt, i) => (
                  <button
                    key={i}
                    onClick={() => handleSuggestedPrompt(prompt)}
                    className="whitespace-nowrap text-[10px] sm:text-xs text-[var(--color-text-muted)] hover:text-[var(--color-text-main)] bg-[color-mix(in_srgb,var(--color-text-main)_5%,transparent)] hover:bg-[color-mix(in_srgb,var(--color-text-main)_10%,transparent)] px-2.5 sm:px-3.5 py-1 sm:py-1.5 rounded-full border border-[color-mix(in_srgb,var(--color-text-main)_10%,transparent)] transition-colors cursor-pointer"
                  >
                    {prompt}
                  </button>
                ))}
              </div>
              
              {/* Input Form */}
              <form 
                id="chat-form"
                onSubmit={(e) => { e.preventDefault(); handleSend().catch(() => {}); }}
                className="relative flex items-center"
              >
                {/* Command icon — hidden on mobile, keyboard shortcuts aren't relevant on touch */}
                <Command className="hidden sm:block absolute left-3.5 md:left-4 w-4 h-4 md:w-5 md:h-5 text-[var(--color-text-muted)]" />
                <input
                  ref={inputRef}
                  type="text"
                  value={input}
                  onChange={(e) => setInput(e.target.value)}
                  placeholder="Ask R.AI anything..."
                  aria-label="Chat message input"
                  className="w-full bg-[var(--color-background)] border border-[color-mix(in_srgb,var(--color-text-main)_15%,transparent)] rounded-xl py-3 sm:py-3.5 md:py-4 pl-3.5 sm:pl-10 md:pl-12 pr-12 sm:pr-14 md:pr-16 text-[var(--color-text-main)] placeholder-[var(--color-text-muted)]/30 focus:outline-none focus:ring-1 focus:ring-[var(--color-primary)]/50 transition-all text-sm"
                />
                <button
                  type="submit"
                  disabled={!input.trim() || isTyping}
                  className="absolute right-1.5 sm:right-2 md:right-2.5 p-2 sm:p-2.5 bg-[var(--color-primary)] text-[var(--color-background)] hover:opacity-90 disabled:bg-[color-mix(in_srgb,var(--color-primary)_10%,transparent)] disabled:text-[var(--color-text-muted)]/30 rounded-lg transition-colors flex items-center justify-center cursor-pointer"
                >
                  <Send className="w-3.5 h-3.5 sm:w-4 sm:h-4" />
                </button>
              </form>

              {/* Hint text — hidden on mobile, shown on sm+ */}
              <div className="hidden sm:flex mt-2.5 md:mt-3 text-center text-[10px] font-mono text-[var(--color-text-muted)] items-center justify-center gap-1">
                Press <span className="px-1 py-0.5 rounded bg-[color-mix(in_srgb,var(--color-text-main)_10%,transparent)] border border-[color-mix(in_srgb,var(--color-text-main)_10%,transparent)]">Enter <CornerDownLeft className="inline w-2 h-2" /></span> to send, <span className="px-1 py-0.5 rounded bg-[color-mix(in_srgb,var(--color-text-main)_10%,transparent)] border border-[color-mix(in_srgb,var(--color-text-main)_10%,transparent)]">Esc</span> to close
              </div>
            </div>
          </motion.div>
        </motion.div>
      )}
    </AnimatePresence>
  );
}
