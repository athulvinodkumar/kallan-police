import React, { useState } from 'react';
import { motion } from 'motion/react';
import { ComicVersusHero } from '../components/ComicArt';
import { ComicPopIn, ComicStampSlam } from '../components/ComicMotion';
import { IndieShell } from '../components/IndieUI';
import { PalmScrollIcon } from '../components/TraditionalMotifs';
import { soundEngine } from '../utils/audio';

interface MainMenuScreenProps {
  onPlay: () => void;
  onPlay3D: () => void;
  onPreload3D?: () => void;
  onOpenHowToPlay: () => void;
  onOpenSettings: () => void;
}

export const MainMenuScreen: React.FC<MainMenuScreenProps> = ({
  onPlay,
  onPlay3D,
  onPreload3D,
  onOpenHowToPlay,
  onOpenSettings,
}) => {
  const [onlineNoticeOpen, setOnlineNoticeOpen] = useState(false);

  return (
    <IndieShell variant="sky">
      <div className="flex-1 flex flex-col justify-between px-page-margin py-5">
        {/* Top Utility Bar */}
        <header className="flex items-center justify-between gap-2">
          <button
            type="button"
            onClick={() => {
              soundEngine.playTap();
              onOpenHowToPlay();
            }}
            aria-label="How to Play"
            className="h-11 px-3.5 bg-surface-container-low text-on-surface comic-btn inline-flex items-center gap-1.5 font-label text-label-md uppercase cursor-pointer"
          >
            <PalmScrollIcon className="w-4 h-4 shrink-0" />
            <span>Rules</span>
          </button>

          <button
            type="button"
            onClick={() => {
              soundEngine.playTap();
              onOpenSettings();
            }}
            aria-label="Settings"
            className="w-11 h-11 bg-surface-container-low text-on-surface comic-btn flex items-center justify-center cursor-pointer"
          >
            <span className="material-symbols-outlined text-[22px]" aria-hidden="true">
              settings
            </span>
          </button>
        </header>

        {/* Center Logo (Criminal & Police) + Two Mode Buttons */}
        <main className="flex-1 flex flex-col justify-center gap-5 my-4">
          {/* Criminal & Police Logo */}
          <ComicPopIn className="comic-panel p-2.5">
            <div className="relative overflow-hidden rounded-lg border-[3px] border-dark-ink">
              <ComicVersusHero className="w-full h-[230px] block" />
              <ComicStampSlam
                rotate={-3}
                className="absolute top-2.5 left-2.5 bg-secondary text-on-secondary border-2 border-dark-ink px-2.5 py-0.5 rounded-sm font-stamp text-stamp-sm shadow-[2px_2px_0_#292820]"
              >
                KALLAN
              </ComicStampSlam>
              <ComicStampSlam
                rotate={3}
                className="absolute top-2.5 right-2.5 bg-primary text-on-primary border-2 border-dark-ink px-2.5 py-0.5 rounded-sm font-stamp text-stamp-sm shadow-[2px_2px_0_#292820]"
              >
                POLICE
              </ComicStampSlam>
            </div>

            <div className="text-center pt-3 pb-1 px-2">
              <h1 className="font-display text-[42px] leading-[42px] text-on-surface tracking-wider">
                KALLAN &amp; POLICE
              </h1>
              <p className="font-body text-body-md text-on-surface-variant mt-1">
                Catch the Kallan before they slip away!
              </p>
            </div>
          </ComicPopIn>

          {/* Offline & Online Buttons */}
          <ComicPopIn delay={0.08} className="flex flex-col gap-3">
            <motion.button
              type="button"
              whileHover={{ scale: 1.02 }}
              whileTap={{ scale: 0.97 }}
              transition={{ type: 'spring', stiffness: 500, damping: 24 }}
              onClick={() => {
                soundEngine.playTap();
                onPlay();
              }}
              className="w-full min-h-[64px] px-5 py-3 bg-primary text-on-primary comic-btn flex items-center justify-between gap-3 cursor-pointer"
            >
              <div className="flex items-center gap-3">
                <span className="material-symbols-outlined text-[28px]" aria-hidden="true">
                  groups
                </span>
                <div className="text-left">
                  <span className="font-display text-[26px] leading-none tracking-wider block">
                    OFFLINE
                  </span>
                  <span className="font-label text-label-sm opacity-90 block mt-0.5">
                    Pass &amp; Play on 1 Phone
                  </span>
                </div>
              </div>
              <span className="material-symbols-outlined text-[24px]" aria-hidden="true">
                arrow_forward
              </span>
            </motion.button>

            <div className="grid grid-cols-2 gap-2.5">
              <motion.button
                type="button"
                whileHover={{ scale: 1.02 }}
                whileTap={{ scale: 0.97 }}
                transition={{ type: 'spring', stiffness: 500, damping: 24 }}
                onClick={() => {
                  soundEngine.playTap();
                  setOnlineNoticeOpen(true);
                }}
                className="min-h-[56px] px-3.5 py-2.5 bg-tertiary text-on-tertiary comic-btn flex items-center justify-between gap-2 cursor-pointer"
              >
                <div className="flex items-center gap-2 min-w-0">
                  <span className="material-symbols-outlined text-[22px] shrink-0" aria-hidden="true">
                    public
                  </span>
                  <div className="text-left min-w-0">
                    <span className="font-display text-[21px] leading-none tracking-wider block">
                      ONLINE
                    </span>
                    <span className="font-label text-[10px] opacity-85 block mt-0.5 truncate">
                      Soon
                    </span>
                  </div>
                </div>
              </motion.button>

              <motion.button
                type="button"
                whileHover={{ scale: 1.02 }}
                whileTap={{ scale: 0.97 }}
                transition={{ type: 'spring', stiffness: 500, damping: 24 }}
                onMouseEnter={onPreload3D}
                onClick={() => {
                  soundEngine.playTap();
                  onPlay3D();
                }}
                className="min-h-[56px] px-3.5 py-2.5 bg-secondary text-on-secondary comic-btn flex items-center justify-between gap-2 cursor-pointer"
              >
                <div className="flex items-center gap-2 min-w-0">
                  <span className="material-symbols-outlined text-[22px] shrink-0" aria-hidden="true">
                    deployed_code
                  </span>
                  <div className="text-left min-w-0">
                    <span className="font-display text-[21px] leading-none tracking-wider block">
                      3D
                    </span>
                    <span className="font-label text-[10px] opacity-90 block mt-0.5 truncate">
                      3D Tabletop
                    </span>
                  </div>
                </div>
                <span className="font-stamp text-[11px] bg-tertiary text-on-tertiary border-2 border-dark-ink px-1.5 py-0.5 rounded-sm uppercase">
                  NEW
                </span>
              </motion.button>
            </div>
          </ComicPopIn>
        </main>

        <footer className="text-center pb-1">
          <span className="font-label text-label-sm text-on-surface-variant">
            3 to 12 Players • Local Party Game
          </span>
        </footer>
      </div>

      {/* Online Coming Soon Modal */}
      {onlineNoticeOpen && (
        <div
          className="fixed inset-0 z-50 bg-dark-ink/65 flex items-center justify-center p-4"
          role="dialog"
          aria-modal="true"
          aria-labelledby="onlineComingSoonTitle"
          onClick={(e) => {
            if (e.target === e.currentTarget) {
              soundEngine.playTap();
              setOnlineNoticeOpen(false);
            }
          }}
        >
          <ComicPopIn className="w-full max-w-[360px] comic-panel p-5 text-center flex flex-col items-center gap-3">
            <span className="font-stamp text-stamp-sm bg-tertiary text-on-tertiary border-2 border-dark-ink px-3.5 py-1 rounded-sm uppercase -rotate-2 shadow-[2px_2px_0_#292820]">
              Coming Soon!
            </span>
            <h2
              id="onlineComingSoonTitle"
              className="font-display text-[28px] text-on-surface tracking-wide"
            >
              Online Mode
            </h2>
            <p className="font-body text-body-md text-on-surface-variant">
              Online multiplayer is currently in the works! Play{' '}
              <strong>Offline</strong> mode right now with friends on one shared phone.
            </p>
            <button
              type="button"
              onClick={() => {
                soundEngine.playTap();
                setOnlineNoticeOpen(false);
              }}
              className="w-full min-h-[48px] mt-1 bg-primary text-on-primary comic-btn font-display text-[20px] tracking-wider cursor-pointer"
            >
              Got It!
            </button>
          </ComicPopIn>
        </div>
      )}
    </IndieShell>
  );
};
