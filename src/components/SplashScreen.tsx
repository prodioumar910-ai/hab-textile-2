import React, { useEffect, useRef, useState } from 'react';
import { motion } from 'motion/react';

interface SplashScreenProps {
  onFinish: () => void;
}

const WELCOME_VIDEO_PORTRAIT = '/assets/aistudio/Habe__Textile_3D_logo_animation_d7f8aec7_22176c7f.mp4';
const WELCOME_VIDEO_LANDSCAPE = '/assets/aistudio/Luxury_textile_logo_animation_ece0a728_9c49bf72.mp4';

const getIsPortrait = () => {
  if (typeof window === 'undefined') return true;
  return window.innerHeight > window.innerWidth;
};

export const SplashScreen: React.FC<SplashScreenProps> = ({ onFinish }) => {
  const videoRef = useRef<HTMLVideoElement | null>(null);
  const finishedRef = useRef(false);
  const [isPortrait, setIsPortrait] = useState<boolean>(getIsPortrait);

  const videoSrc = isPortrait ? WELCOME_VIDEO_PORTRAIT : WELCOME_VIDEO_LANDSCAPE;

  const finishOnce = () => {
    if (finishedRef.current) return;
    finishedRef.current = true;
    onFinish();
  };

  useEffect(() => {
    const handleResize = () => {
      setIsPortrait(getIsPortrait());
    };
    window.addEventListener('resize', handleResize);
    window.addEventListener('orientationchange', handleResize);

    const fallbackTimer = setTimeout(finishOnce, 11500);
    return () => {
      window.removeEventListener('resize', handleResize);
      window.removeEventListener('orientationchange', handleResize);
      clearTimeout(fallbackTimer);
    };
  }, []);

  useEffect(() => {
    const video = videoRef.current;
    if (video) {
      video.play().catch(() => {
        setTimeout(finishOnce, 1500);
      });
    }
  }, [videoSrc]);

  return (
    <motion.div
      key="splash-screen"
      initial={{ opacity: 1 }}
      animate={{ opacity: 1 }}
      exit={{ opacity: 0 }}
      transition={{ duration: 0.45, ease: [0.22, 1, 0.36, 1] }}
      onClick={finishOnce}
      className="fixed inset-0 w-screen h-[100dvh] m-0 p-0 z-[99999] overflow-hidden cursor-pointer select-none bg-black"
    >
      <video
        ref={videoRef}
        key={videoSrc}
        src={videoSrc}
        autoPlay
        muted
        playsInline
        preload="auto"
        onEnded={finishOnce}
        onError={finishOnce}
        className="block w-full h-full object-cover m-0 p-0"
      />
    </motion.div>
  );
};
