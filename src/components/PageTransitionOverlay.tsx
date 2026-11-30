import React, { useEffect, useRef, useState } from 'react';
import { motion, AnimatePresence } from 'motion/react';

interface PageTransitionOverlayProps {
  pageKey: string;
}

const PAGE_ELEGANCE_THEMES: Record<string, { emojiLeft: string; emojiRight: string; label: string }> = {
  'page-0': { emojiLeft: '✨', emojiRight: '👑', label: 'Élégance & Prestige' },
  'page-1': { emojiLeft: '👔', emojiRight: '✨', label: 'Boutique Royale' },
  'page-2': { emojiLeft: '🎩', emojiRight: '💎', label: 'Espace Privilège' },
  'page-3': { emojiLeft: '⚜️', emojiRight: '🪡', label: 'Maison de Stylistes' },
  'exp-measure': { emojiLeft: '🪡', emojiRight: '✨', label: 'Style Sur-Mesure' },
  'exp-boutique': { emojiLeft: '👑', emojiRight: '⚜️', label: 'Univers Boutique' },
  'exp-choice': { emojiLeft: '💎', emojiRight: '✨', label: 'Univers Habé' },
};

export const PageTransitionOverlay: React.FC<PageTransitionOverlayProps> = ({ pageKey }) => {
  const isFirstMount = useRef(true);
  const [visibleTheme, setVisibleTheme] = useState<{ emojiLeft: string; emojiRight: string; label: string; id: number } | null>(null);

  useEffect(() => {
    if (isFirstMount.current) {
      isFirstMount.current = false;
      return;
    }

    const theme = PAGE_ELEGANCE_THEMES[pageKey] || { emojiLeft: '✨', emojiRight: '👑', label: 'Habé Style' };
    setVisibleTheme({ ...theme, id: Date.now() });

    const timer = setTimeout(() => {
      setVisibleTheme(null);
    }, 850);

    return () => clearTimeout(timer);
  }, [pageKey]);

  return (
    <AnimatePresence>
      {visibleTheme && (
        <motion.div
          key={visibleTheme.id}
          initial={{ opacity: 0, y: -18, scale: 0.9 }}
          animate={{ opacity: 1, y: 0, scale: 1 }}
          exit={{ opacity: 0, y: -14, scale: 0.94 }}
          transition={{ duration: 0.35, ease: [0.22, 1, 0.36, 1] }}
          className="fixed top-20 sm:top-24 left-1/2 -translate-x-1/2 z-[9990] pointer-events-none select-none"
        >
          <div className="flex items-center gap-2.5 px-4 py-2 rounded-full bg-stone-950/85 backdrop-blur-xl border border-amber-400/35 shadow-[0_12px_32px_rgba(0,0,0,0.28)]">
            <motion.span
              animate={{ rotate: [0, -14, 14, 0], scale: [1, 1.25, 1] }}
              transition={{ duration: 0.7, ease: 'easeInOut' }}
              className="text-sm leading-none"
            >
              {visibleTheme.emojiLeft}
            </motion.span>
            <span className="text-[10px] sm:text-[11px] font-heading font-extrabold uppercase tracking-[0.2em] text-amber-100 whitespace-nowrap">
              {visibleTheme.label}
            </span>
            <motion.span
              animate={{ y: [0, -3, 0], scale: [1, 1.2, 1] }}
              transition={{ duration: 0.7, ease: 'easeInOut' }}
              className="text-sm leading-none"
            >
              {visibleTheme.emojiRight}
            </motion.span>
          </div>
        </motion.div>
      )}
    </AnimatePresence>
  );
};
