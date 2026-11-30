import React, { useState, useEffect, useRef } from 'react';
import { motion, AnimatePresence, useScroll, useTransform } from 'motion/react';
import { ChevronDown } from 'lucide-react';

const images = [
  'https://lh3.googleusercontent.com/d/1srnqXGTTedQmK9t8N4cFtM8u0lGHw7t7',
  'https://lh3.googleusercontent.com/d/1PNaxfG-rnihS1KCSo0Jo-SC9MorD2aVq',
  'https://lh3.googleusercontent.com/d/1R8_IVuUi7fNbv-pDXriCBREDhe-IAK4z',
  'https://lh3.googleusercontent.com/d/1elb6RCTzbeeW6CVSPyRNykjF-RVgT4de',
  'https://lh3.googleusercontent.com/d/11a8rfgbPLBLKsgAj1U1tdmqEcmuGfg0E',
];

const HeroCarousel: React.FC = () => {
  const [index, setIndex] = useState(0);
  const heroRef = useRef<HTMLElement | null>(null);

  const { scrollYProgress } = useScroll({
    target: heroRef,
    offset: ['start start', 'end start'],
  });

  const parallaxY = useTransform(scrollYProgress, [0, 1], ['0%', '18%']);
  const heroScale = useTransform(scrollYProgress, [0, 1], [1, 1.07]);
  const heroOpacity = useTransform(scrollYProgress, [0, 0.85], [1, 0.3]);
  const cueOpacity = useTransform(scrollYProgress, [0, 0.25], [1, 0]);

  useEffect(() => {
    const timer = setInterval(() => {
      setIndex((prev) => (prev + 1) % images.length);
    }, 5000);
    return () => clearInterval(timer);
  }, []);

  const handleScrollDown = () => {
    const nextSection = document.getElementById('testimonials-section');
    if (nextSection) {
      nextSection.scrollIntoView({ behavior: 'smooth' });
    }
  };

  return (
    <section ref={heroRef} className="relative w-full h-screen overflow-hidden">
      <motion.div
        style={{ y: parallaxY, scale: heroScale, opacity: heroOpacity }}
        className="absolute inset-0 will-change-transform"
      >
        <AnimatePresence mode="wait">
          <motion.div
            key={index}
            initial={{ opacity: 0, scale: 1.08 }}
            animate={{ opacity: 1, scale: 1 }}
            exit={{ opacity: 0, scale: 0.96 }}
            transition={{ duration: 1.4, ease: [0.4, 0, 0.2, 1] }}
            className="absolute inset-0"
          >
            <img
              src={images[index]}
              alt={`Hero ${index + 1}`}
              className="w-full h-full object-cover"
              referrerPolicy="no-referrer"
            />
          </motion.div>
        </AnimatePresence>
      </motion.div>

      {/* Soft gradient fade at the bottom into the next section */}
      <div className="absolute inset-x-0 bottom-0 h-36 bg-gradient-to-t from-black/35 via-black/10 to-transparent pointer-events-none z-10" />

      {/* Micro-animation style & elegance badge + scroll cue */}
      <motion.div
        style={{ opacity: cueOpacity }}
        className="absolute bottom-20 left-1/2 -translate-x-1/2 z-20 flex flex-col items-center gap-2"
      >
        <motion.button
          type="button"
          onClick={handleScrollDown}
          animate={{ y: [0, -4, 0] }}
          transition={{ repeat: Infinity, duration: 3, ease: 'easeInOut' }}
          className="flex items-center gap-2 px-4 py-1.5 rounded-full bg-stone-950/65 backdrop-blur-md border border-amber-300/30 shadow-lg cursor-pointer hover:bg-stone-950/80 transition-colors"
        >
          <motion.span
            animate={{ rotate: [0, 12, -10, 0], scale: [1, 1.18, 1] }}
            transition={{ repeat: Infinity, duration: 2.8, ease: 'easeInOut' }}
            className="text-xs"
          >
            ✨
          </motion.span>
          <span className="text-[10px] font-heading font-extrabold uppercase tracking-[0.2em] text-amber-100 whitespace-nowrap">
            Élégance &amp; Style Habé
          </span>
          <motion.span
            animate={{ scale: [1, 1.2, 1] }}
            transition={{ repeat: Infinity, duration: 2.5, ease: 'easeInOut', delay: 0.4 }}
            className="text-xs"
          >
            👑
          </motion.span>
          <ChevronDown className="w-3.5 h-3.5 text-amber-300 animate-bounce ml-0.5" />
        </motion.button>
      </motion.div>

      <div className="absolute bottom-12 left-1/2 -translate-x-1/2 flex gap-2 z-20">
        {images.map((_, i) => (
          <button
            key={i}
            onClick={() => setIndex(i)}
            className={`w-2 h-2 rounded-full transition-all duration-300 ${
              i === index ? 'w-6 bg-white' : 'bg-white/40'
            }`}
          />
        ))}
      </div>
    </section>
  );
};

export default HeroCarousel;
