import React from 'react';
import { motion } from 'motion/react';
import { useStore } from '../context/StoreContext';
import { PretProduct } from '../types';
import { getOptimizedImage } from '../utils/image';

export const PRET_PRODUCTS: PretProduct[] = [
  {
    id: 'p1',
    name: 'Tunique Sahel Chic',
    price: 35000,
    images: [
      'https://lh3.googleusercontent.com/d/1srnqXGTTedQmK9t8N4cFtM8u0lGHw7t7',
      'https://lh3.googleusercontent.com/d/1PNaxfG-rnihS1KCSo0Jo-SC9MorD2aVq',
      'https://lh3.googleusercontent.com/d/1R8_IVuUi7fNbv-pDXriCBREDhe-IAK4z',
      'https://lh3.googleusercontent.com/d/1elb6RCTzbeeW6CVSPyRNykjF-RVgT4de'
    ],
    description: 'Une somptueuse tunique en lin Premium avec de subtiles broderies artisanales pour un look moderne.'
  },
  {
    id: 'p2',
    name: 'Robe Kaftan Divine',
    price: 45000,
    images: [
      'https://lh3.googleusercontent.com/d/1BbR26kpQ4LdImgGrAVxeCIkBEX-E8TWF',
      'https://lh3.googleusercontent.com/d/1jnoz-YiJjiXAg5ulvILf85v_pAqmRtQ4',
      'https://lh3.googleusercontent.com/d/1oMoyw-7qyg4Ih6aWFzQFuHgTIi2m-_CV',
      'https://lh3.googleusercontent.com/d/1E9-lDyyWea8NtahCjY_p49Y4kkqhwGqT'
    ],
    description: 'Robe Kaftan traditionnelle révisitée avec des finitions en brocart et un drapé élégant.'
  },
  {
    id: 'p3',
    name: 'Sénateur Moderne',
    price: 55000,
    images: [
      'https://lh3.googleusercontent.com/d/1tMzFDhuxnNgBaKHkh4pRtAKllfSxBYdF',
      'https://lh3.googleusercontent.com/d/1l0xs1ZZQpnzhTE-OKc-8sl9VTwc7h-eb',
      'https://lh3.googleusercontent.com/d/1pvgXg-TO12SBeJ-EgHkvSxFGVd3pr7ve',
      'https://lh3.googleusercontent.com/d/1mVQd0T30KsH3VJk1d2uNjpHtXGAcIV9C'
    ],
    description: 'Ensemble de style Sénateur raffiné confectionné avec le coton le plus pur.'
  },
  {
    id: 'p4',
    name: 'Ensemble Urbain Junior',
    price: 28000,
    images: [
      'https://lh3.googleusercontent.com/d/1gicja5relC7Qa-SvwbTnmmKd8Ef3Z0Eo',
      'https://lh3.googleusercontent.com/d/1cxOd2dOGBbAG9cryAC5-UUDQFm0S2_x1',
      'https://lh3.googleusercontent.com/d/1c1UVTCsiflQFhYw6EgC_kdmsEyJfcw-y',
      'https://lh3.googleusercontent.com/d/1sXCLy4i4xgDykTNp1LkIK9DdnqSZt0sE'
    ],
    description: 'Somptueux ensemble pour enfant confortable et ultra stylé, mariant parfaitement nos traditions.'
  },
  {
    id: 'p5',
    name: 'Kaftan Citadin Pur',
    price: 48000,
    images: [
      'https://lh3.googleusercontent.com/d/1vS0ddy64oCSnvggkJs-kpzsJjxLrAf7I',
      'https://lh3.googleusercontent.com/d/1A9YMMSAigfMZFWjpufkWOSFDgaYKrK3a',
      'https://lh3.googleusercontent.com/d/1aKlS5fXkvaIXJ2uVjBp9m33A9mAvaDu9',
      'https://lh3.googleusercontent.com/d/11a8rfgbPLBLKsgAj1U1tdmqEcmuGfg0E'
    ],
    description: 'Un kaftan fluide d’une élégance rare et ajusté parfaitement pour toutes vos cérémonies.'
  }
];

export const PRET_PRODUCTS_HOMME: PretProduct[] = [
  PRET_PRODUCTS[0], // Tunique Sahel Chic
  PRET_PRODUCTS[1], // Robe Kaftan Divine
  PRET_PRODUCTS[2], // Sénateur Moderne
  PRET_PRODUCTS[4], // Kaftan Citadin Pur
];

export const PRET_PRODUCTS_ENFANT: PretProduct[] = [
  PRET_PRODUCTS[3], // Ensemble Urbain Junior
  {
    id: 'p6-enf',
    name: 'Kaftan Petit Monarque',
    price: 32000,
    images: [
      'https://lh3.googleusercontent.com/d/1yeajzyrvgzNNdkslAaL1yVLctlwC8gc3'
    ],
    description: 'Ensemble prêt-à-porter junior raffiné pour les fêtes et cérémonies.'
  }
];

const PretAPorterSection: React.FC = () => {
  const { setIsPretAPorterOpen, setSelectedPretProduct } = useStore();
  const [activeTarget, setActiveTarget] = React.useState<'Homme' | 'Enfant'>('Homme');

  const currentList = activeTarget === 'Homme' ? PRET_PRODUCTS_HOMME : PRET_PRODUCTS_ENFANT;

  const handleProductClick = (product: PretProduct) => {
    setSelectedPretProduct(product);
    setIsPretAPorterOpen(true);
  };

  return (
    <div className="w-full">
      {/* Main horizontal scrolling section on the homepage */}
      <section className="px-5 py-8 bg-transparent">
        <div className="flex flex-col sm:flex-row sm:items-center justify-between gap-3 mb-4 px-1">
          <motion.h2 
            initial={{ opacity: 0, y: 15 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true }}
            transition={{ duration: 0.6 }}
            className="text-base font-heading font-black text-white uppercase tracking-widest flex items-center gap-2"
          >
            <motion.span
              animate={{ y: [0, -3, 0] }}
              transition={{ repeat: Infinity, duration: 2.6, ease: 'easeInOut' }}
            >
              👔
            </motion.span>
            <span>Vos Prêt-à-porter</span>
            <motion.span
              animate={{ scale: [1, 1.25, 1], rotate: [0, 12, 0] }}
              transition={{ repeat: Infinity, duration: 2.8, ease: 'easeInOut' }}
            >
              ✨
            </motion.span>
          </motion.h2>

          {/* Homme / Enfant Switcher */}
          <div className="flex items-center gap-1.5 bg-black/20 backdrop-blur-md p-1 rounded-full border border-white/10 self-start sm:self-auto">
            <button
              type="button"
              onClick={() => setActiveTarget('Homme')}
              className={`px-3 py-1 rounded-full text-[10px] font-heading font-extrabold uppercase tracking-wider transition-all cursor-pointer ${
                activeTarget === 'Homme'
                  ? 'bg-brand-orange-dark text-white shadow-md'
                  : 'text-white/70 hover:text-white'
              }`}
            >
              👔 Homme
            </button>
            <button
              type="button"
              onClick={() => setActiveTarget('Enfant')}
              className={`px-3 py-1 rounded-full text-[10px] font-heading font-extrabold uppercase tracking-wider transition-all cursor-pointer ${
                activeTarget === 'Enfant'
                  ? 'bg-brand-orange-dark text-white shadow-md'
                  : 'text-white/70 hover:text-white'
              }`}
            >
              🧒 Enfant
            </button>
          </div>
        </div>
        
        <div className="flex overflow-x-auto gap-4 pb-2 scrollbar-none snap-x snap-mandatory">
          {currentList.map((prod, idx) => (
            <motion.div 
              key={prod.id} 
              initial={{ opacity: 0, x: 20 }}
              whileInView={{ opacity: 1, x: 0 }}
              whileHover={{ y: -4 }}
              viewport={{ once: true }}
              transition={{ duration: 0.5, delay: idx * 0.1 }}
              className="flex-shrink-0 w-[58vw] sm:w-[48vw] md:w-[36vw] lg:w-[24vw] max-w-[230px] snap-start cursor-pointer group"
              onClick={() => handleProductClick(prod)}
            >
              <div className="relative aspect-[9/16] h-auto w-full rounded-2xl overflow-hidden mb-2 border border-white/5 shadow-md">
                <div className="absolute top-2.5 right-2.5 z-10 opacity-0 group-hover:opacity-100 transition-opacity duration-300 text-xs bg-stone-950/70 backdrop-blur-md px-2 py-0.5 rounded-full border border-amber-300/30 pointer-events-none">
                  ⚜️
                </div>
                <img 
                  src={getOptimizedImage(prod.images[0], 600)} 
                  alt={prod.name} 
                  loading="lazy"
                  className="w-full h-full object-cover group-hover:scale-105 transition-transform duration-500"
                  referrerPolicy="no-referrer"
                />
                <div className="absolute inset-x-0 bottom-0 bg-gradient-to-t from-black/50 via-black/10 to-transparent p-2 text-center md:opacity-0 group-hover:opacity-100 transition-opacity">
                  <span className="text-[9px] text-white font-mono tracking-wider uppercase font-bold">
                    Détails
                  </span>
                </div>
              </div>
              <h3 className="text-[11px] font-heading font-bold text-white/90 truncate px-1">
                {prod.name}
              </h3>
              <p className="text-[11px] font-body font-extrabold text-brand-orange-light px-1 mt-0.5">
                {prod.price.toLocaleString()} F CFA
              </p>
            </motion.div>
          ))}
        </div>
      </section>
    </div>
  );
};

export default PretAPorterSection;
