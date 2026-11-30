import React, { useRef } from 'react';
import { motion, useScroll, useTransform, useSpring } from 'motion/react';

interface ScrollSectionRevealProps {
  children: React.ReactNode;
  dividerEmojiLeft?: string;
  dividerEmojiRight?: string;
  dividerLabel?: string;
  className?: string;
}

export const ScrollSectionReveal: React.FC<ScrollSectionRevealProps> = ({
  children,
  dividerEmojiLeft,
  dividerEmojiRight,
  dividerLabel,
  className = '',
}) => {
  const sectionRef = useRef<HTMLDivElement | null>(null);

  const { scrollYProgress } = useScroll({
    target: sectionRef,
    offset: ['start 96%', 'start 55%'],
  });

  const smoothProgress = useSpring(scrollYProgress, {
    stiffness: 120,
    damping: 22,
    mass: 0.5,
  });

  const opacity = useTransform(smoothProgress, [0, 1], [0.15, 1]);
  const y = useTransform(smoothProgress, [0, 1], [48, 0]);
  const scale = useTransform(smoothProgress, [0, 1], [0.965, 1]);
  const lineScale = useTransform(smoothProgress, [0, 1], [0, 1]);

  return (
    <div ref={sectionRef} className={`relative ${className}`}>
      {/* Animated Section Separator between sections */}
      {dividerLabel && (
        <div className="max-w-3xl mx-auto px-6 pt-4 pb-2 flex items-center justify-center gap-3 overflow-hidden">
          <motion.div
            style={{ scaleX: lineScale, originX: 1 }}
            className="h-[1px] flex-1 bg-gradient-to-r from-transparent via-white/35 to-amber-200/70"
          />
          <motion.div
            style={{ opacity, scale }}
            className="flex items-center gap-2 px-3.5 py-1 rounded-full bg-stone-950/35 backdrop-blur-md border border-white/20 shadow-sm shrink-0"
          >
            {dividerEmojiLeft && (
              <motion.span
                animate={{ rotate: [0, 10, -8, 0], scale: [1, 1.18, 1] }}
                transition={{ repeat: Infinity, duration: 3, ease: 'easeInOut' }}
                className="text-xs leading-none"
              >
                {dividerEmojiLeft}
              </motion.span>
            )}
            <span className="text-[9px] sm:text-[10px] font-heading font-extrabold uppercase tracking-[0.22em] text-amber-100/95">
              {dividerLabel}
            </span>
            {dividerEmojiRight && (
              <motion.span
                animate={{ y: [0, -2.5, 0], scale: [1, 1.15, 1] }}
                transition={{ repeat: Infinity, duration: 2.6, ease: 'easeInOut' }}
                className="text-xs leading-none"
              >
                {dividerEmojiRight}
              </motion.span>
            )}
          </motion.div>
          <motion.div
            style={{ scaleX: lineScale, originX: 0 }}
            className="h-[1px] flex-1 bg-gradient-to-l from-transparent via-white/35 to-amber-200/70"
          />
        </div>
      )}

      {/* Smooth scroll-linked reveal */}
      <motion.div
        style={{ opacity, y, scale }}
        className="will-change-transform"
      >
        {children}
      </motion.div>
    </div>
  );
};

export const HomeScrollProgress: React.FC = () => {
  const { scrollYProgress } = useScroll();
  const scaleX = useSpring(scrollYProgress, {
    stiffness: 160,
    damping: 26,
    restDelta: 0.001,
  });

  return (
    <motion.div
      style={{ scaleX, originX: 0 }}
      className="fixed top-0 left-0 right-0 h-[3px] bg-gradient-to-r from-amber-300 via-brand-orange-light to-amber-500 z-[9995] pointer-events-none shadow-[0_0_10px_rgba(255,170,94,0.6)]"
    />
  );
};
