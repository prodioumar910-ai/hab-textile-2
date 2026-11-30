import React, { useEffect, useRef } from 'react';
import { motion } from 'motion/react';

interface SplashScreenProps {
  onFinish: () => void;
}

const WELCOME_VIDEO_SRC = '/assets/aistudio/Luxury_textile_logo_animation_ece0a728_9c49bf72.mp4';

export const SplashScreen: React.FC<SplashScreenProps> = ({ onFinish }) => {
  const videoRef = useRef<HTMLVideoElement | null>(null);
  const finishedRef = useRef(false);

  const finishOnce = () => {
    if (finishedRef.current) return;
    finishedRef.current = true;
    onFinish();
  };

  useEffect(() => {
    const video = videoRef.current;
    if (video) {
      video.play().catch(() => {
        // If autoplay is prevented by browser policy, allow seamless entry after a brief pause
        setTimeout(finishOnce, 1500);
      });
    }

    // Safety fallback in case video playback stalls or onEnded does not fire
    const fallbackTimer = setTimeout(finishOnce, 12000);
    return () => clearTimeout(fallbackTimer);
  }, []);

  return (
    <motion.div
      key="splash-screen"
      initial={{ opacity: 1 }}
      animate={{ opacity: 1 }}
      exit={{ opacity: 0 }}
      transition={{ duration: 0.5, ease: [0.22, 1, 0.36, 1] }}
      onClick={finishOnce}
      className="fixed inset-0 z-[99999] flex items-center justify-center cursor-pointer select-none overflow-hidden bg-[#EAEAEA]"
    >
      <video
        ref={videoRef}
        src={WELCOME_VIDEO_SRC}
        autoPlay
        muted
        playsInline
        preload="auto"
        onEnded={finishOnce}
        onError={finishOnce}
        className="w-full h-full object-contain"
      />
    </motion.div>
  );
};
