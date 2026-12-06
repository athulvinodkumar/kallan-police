import React, { useEffect, useState } from 'react';
import { AnimatePresence, motion } from 'motion/react';
import { soundEngine } from '../utils/audio';

interface AppleIntroSplashProps {
  onComplete?: () => void;
}

const APPLE_EASE: [number, number, number, number] = [0.25, 1, 0.5, 1];
const APPLE_SWIFT: [number, number, number, number] = [0.16, 1, 0.3, 1];

export const AppleIntroSplash: React.FC<AppleIntroSplashProps> = ({ onComplete }) => {
  const [visible, setVisible] = useState(true);

  useEffect(() => {
    soundEngine.playCinematicIntro();

    const hideTimer = window.setTimeout(() => {
      setVisible(false);
    }, 3000);

    return () => {
      soundEngine.cancelIntro();
      window.clearTimeout(hideTimer);
    };
  }, []);

  return (
    <AnimatePresence onExitComplete={onComplete}>
      {visible && (
        <motion.div
          key="apple-intro-splash"
          initial={{ opacity: 1 }}
          exit={{
            opacity: 0,
            scale: 1.04,
            filter: 'blur(8px)',
            transition: { duration: 0.65, ease: APPLE_EASE },
          }}
          onClick={() => {
            soundEngine.cancelIntro();
            soundEngine.unlock();
            setVisible(false);
          }}
          role="status"
          aria-label="The Unemployed Coders Presents"
          className="fixed inset-0 z-50 bg-[#050507] text-[#F5F5F7] flex flex-col items-center justify-center px-6 select-none cursor-pointer"
        >
          <div className="flex flex-col items-center gap-6">
            {/* Razor-Sharp Vector Recreation of the <U> Logo */}
            <motion.div
              initial={{ scale: 0.88, opacity: 0, filter: 'blur(10px)' }}
              animate={{ scale: 1, opacity: 1, filter: 'blur(0px)' }}
              transition={{ duration: 1.05, ease: APPLE_SWIFT }}
              className="w-44 h-24 flex items-center justify-center"
            >
              <svg
                viewBox="0 0 220 120"
                fill="none"
                className="w-full h-full"
                aria-hidden="true"
              >
                {/* Left "<" Bracket */}
                <motion.path
                  d="M66 28 L34 55 C30 58 30 62 34 65 L66 92 C69 94 73 92 73 88 L73 81 C73 79 72 77 70 76 L51 60 L70 44 C72 43 73 41 73 39 L73 32 C73 28 69 26 66 28 Z"
                  stroke="#F5F5F7"
                  strokeWidth="3.2"
                  strokeLinecap="round"
                  strokeLinejoin="round"
                  initial={{ pathLength: 0, opacity: 0 }}
                  animate={{ pathLength: 1, opacity: 1 }}
                  transition={{ duration: 1.1, delay: 0.1, ease: APPLE_EASE }}
                />

                {/* Center "U" Body (with angled top-right cut) */}
                <motion.path
                  d="M84 26 L98 26 C100 26 101 27 101 29 L101 66 C101 74 106 79 113 79 C120 79 125 74 125 66 L125 60 L141 44 L141 66 C141 83 129 95 113 95 C97 95 84 83 84 66 L84 26 Z"
                  stroke="#F5F5F7"
                  strokeWidth="3.2"
                  strokeLinecap="round"
                  strokeLinejoin="round"
                  initial={{ pathLength: 0, opacity: 0 }}
                  animate={{ pathLength: 1, opacity: 1 }}
                  transition={{ duration: 1.25, delay: 0.2, ease: APPLE_EASE }}
                />

                {/* Floating Top-Right Angled Spark */}
                <motion.path
                  d="M126 32 L140 18 C142 16 144 17 144 20 L144 35 L129 50 C127 52 125 51 125 48 L125 35 C125 34 125.4 32.6 126 32 Z"
                  stroke="#F5F5F7"
                  strokeWidth="3.2"
                  strokeLinecap="round"
                  strokeLinejoin="round"
                  initial={{ pathLength: 0, opacity: 0, y: 6 }}
                  animate={{ pathLength: 1, opacity: 1, y: 0 }}
                  transition={{ duration: 0.9, delay: 0.45, ease: APPLE_SWIFT }}
                />

                {/* Right ">" Bracket */}
                <motion.path
                  d="M158 28 L190 55 C194 58 194 62 190 65 L158 92 C155 94 151 92 151 88 L151 81 C151 79 152 77 154 76 L173 60 L154 44 C152 43 151 41 151 39 L151 32 C151 28 155 26 158 28 Z"
                  stroke="#F5F5F7"
                  strokeWidth="3.2"
                  strokeLinecap="round"
                  strokeLinejoin="round"
                  initial={{ pathLength: 0, opacity: 0 }}
                  animate={{ pathLength: 1, opacity: 1 }}
                  transition={{ duration: 1.1, delay: 0.1, ease: APPLE_EASE }}
                />
              </svg>
            </motion.div>

            {/* Minimal Brand Typography */}
            <motion.div
              initial={{ opacity: 0, y: 10, filter: 'blur(5px)' }}
              animate={{ opacity: 1, y: 0, filter: 'blur(0px)' }}
              transition={{ duration: 0.95, delay: 0.55, ease: APPLE_SWIFT }}
              style={{
                fontFamily:
                  '-apple-system, BlinkMacSystemFont, "Plus Jakarta Sans", sans-serif',
              }}
              className="text-center flex flex-col items-center gap-1"
            >
              <span className="text-[11px] font-medium tracking-[0.28em] uppercase text-[#86868B]">
                The
              </span>
              <span className="text-[15px] sm:text-[16px] font-semibold tracking-[0.2em] uppercase text-[#F5F5F7]">
                Unemployed Coders
              </span>
              <span className="text-[11px] font-medium tracking-[0.28em] uppercase text-[#86868B]">
                Presents
              </span>
            </motion.div>
          </div>

          {/* Minimal Hairline Progress Indicator */}
          <div className="absolute bottom-14 w-24 h-[2px] bg-[#2C2C2E] rounded-full overflow-hidden">
            <motion.div
              initial={{ x: '-100%' }}
              animate={{ x: '0%' }}
              transition={{ duration: 2.7, ease: APPLE_EASE }}
              className="w-full h-full bg-[#F5F5F7]"
            />
          </div>
        </motion.div>
      )}
    </AnimatePresence>
  );
};
