import React from 'react';
import HeroCarousel from '../components/HeroCarousel';
import Marquee from '../components/Marquee';
import TrendingSection from '../components/TrendingSection';
import HomeCatalogue from '../components/HomeCatalogue';
import PretAPorterSection from '../components/PretAPorterSection';
import Footer from '../components/Footer';
import { ScrollSectionReveal, HomeScrollProgress } from '../components/ScrollSectionReveal';
import { motion } from 'motion/react';

const Home: React.FC = () => {
  return (
    <motion.div
      initial={{ opacity: 0 }}
      animate={{ opacity: 1 }}
      exit={{ opacity: 0 }}
      className="w-full relative"
    >
      <HomeScrollProgress />

      <HeroCarousel />

      <ScrollSectionReveal
        dividerEmojiLeft="✨"
        dividerLabel="Prestige & Confiance"
        dividerEmojiRight="👑"
      >
        <Marquee />
      </ScrollSectionReveal>

      <ScrollSectionReveal
        dividerEmojiLeft="🎩"
        dividerLabel="Tendances & Allure"
        dividerEmojiRight="✨"
      >
        <TrendingSection />
      </ScrollSectionReveal>

      <ScrollSectionReveal
        dividerEmojiLeft="👔"
        dividerLabel="Prêt-à-Porter Habé"
        dividerEmojiRight="⚜️"
      >
        <PretAPorterSection />
      </ScrollSectionReveal>

      <ScrollSectionReveal
        dividerEmojiLeft="🪡"
        dividerLabel="Collections Signature"
        dividerEmojiRight="💎"
      >
        <HomeCatalogue />
      </ScrollSectionReveal>

      <ScrollSectionReveal>
        <Footer />
      </ScrollSectionReveal>
    </motion.div>
  );
};

export default Home;
