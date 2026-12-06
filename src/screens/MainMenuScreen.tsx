import React from 'react';
import { GameImage } from '../components/GameImage';
import { IndieShell } from '../components/IndieUI';
import { NilavilakkuIcon, PalmScrollIcon } from '../components/TraditionalMotifs';
import { GAME_IMAGES } from '../constants/assets';
import { soundEngine } from '../utils/audio';

interface MainMenuScreenProps {
  malayalamLabels: boolean;
  onPlay: () => void;
  onOpenHowToPlay: () => void;
  onOpenSettings: () => void;
}

export const MainMenuScreen: React.FC<MainMenuScreenProps> = ({
  malayalamLabels,
  onPlay,
  onOpenHowToPlay,
  onOpenSettings,
}) => {
  return (
    <IndieShell variant="village">
      <div className="flex-1 flex flex-col justify-between px-page-margin py-5">
        {/* Top Floating Badges */}
        <header className="flex items-center justify-between gap-2">
          <div className="inline-flex items-center gap-2 bg-surface-container-low/95 border-[2.5px] border-dark-ink rounded-full px-3 py-1.5 shadow-[0_3px_0_#3B2314]">
            <NilavilakkuIcon className="w-5 h-5 shrink-0" />
            <span className="font-label text-label-sm text-on-surface uppercase tracking-wider">
              Pass &amp; Play • 1 Phone
            </span>
          </div>

          <button
            type="button"
            onClick={() => {
              soundEngine.playTap();
              onOpenSettings();
            }}
            aria-label="Settings"
            className="w-11 h-11 bg-surface-container-low text-on-surface indie-btn flex items-center justify-center cursor-pointer"
          >
            <span className="material-symbols-outlined text-[22px]" aria-hidden="true">
              settings
            </span>
          </button>
        </header>

        {/* Center Floating Title Crest */}
        <main className="flex-1 flex flex-col items-center justify-center text-center my-auto py-4">
          <div className="indie-card px-5 py-5 w-full max-w-[350px] flex flex-col items-center gap-3">
            {malayalamLabels && (
              <span className="font-malayalam text-[14px] font-bold bg-tertiary text-on-tertiary border-2 border-dark-ink rounded-full px-3.5 py-0.5 shadow-[0_2px_0_#3B2314] -rotate-1">
                കള്ളനും പോലീസും
              </span>
            )}

            <h1 className="font-display text-[38px] leading-[40px] text-on-surface tracking-tight">
              Kallan &amp; Police
            </h1>

            {/* Overlapping Role Character Trio */}
            <div className="flex items-center justify-center -space-x-3 my-1">
              <div className="relative">
                <GameImage
                  src={GAME_IMAGES.POLICE}
                  alt="Police"
                  className="w-16 h-16 rounded-full border-[3px] border-dark-ink object-cover shadow-[0_3px_0_#3B2314] bg-primary-container"
                  fallbackIcon="local_police"
                />
                <span className="absolute -bottom-1 left-1/2 -translate-x-1/2 bg-primary text-on-primary border-2 border-dark-ink rounded-full px-2 py-0.2 font-label text-[9px] uppercase">
                  Police
                </span>
              </div>
              <div className="relative z-10 -translate-y-1.5">
                <GameImage
                  src={GAME_IMAGES.CITIZEN}
                  alt="Citizen"
                  className="w-18 h-18 rounded-full border-[3px] border-dark-ink object-cover shadow-[0_4px_0_#3B2314] bg-tertiary-container"
                  fallbackIcon="person"
                />
                <span className="absolute -bottom-1 left-1/2 -translate-x-1/2 bg-tertiary text-on-tertiary border-2 border-dark-ink rounded-full px-2 py-0.2 font-label text-[9px] uppercase">
                  Citizen
                </span>
              </div>
              <div className="relative">
                <GameImage
                  src={GAME_IMAGES.KALLAN}
                  alt="Kallan"
                  className="w-16 h-16 rounded-full border-[3px] border-dark-ink object-cover shadow-[0_3px_0_#3B2314] bg-secondary-container"
                  fallbackIcon="theater_comedy"
                />
                <span className="absolute -bottom-1 left-1/2 -translate-x-1/2 bg-secondary text-on-secondary border-2 border-dark-ink rounded-full px-2 py-0.2 font-label text-[9px] uppercase">
                  Kallan
                </span>
              </div>
            </div>

            <p className="font-body text-body-md text-on-surface-variant text-pretty mt-1">
              Secret roles, sharp eyes, and a cozy village chase!
            </p>
          </div>
        </main>

        {/* Bottom Action Dock */}
        <footer className="flex flex-col gap-3 pb-1">
          <button
            type="button"
            onClick={() => {
              soundEngine.playTap();
              onPlay();
            }}
            className="w-full min-h-[60px] px-6 py-3.5 bg-primary text-on-primary indie-btn inline-flex items-center justify-center gap-2.5 font-display text-[22px] tracking-wide cursor-pointer"
          >
            <span className="material-symbols-outlined text-[26px]" aria-hidden="true">
              play_arrow
            </span>
            <span>Play Now!</span>
          </button>

          <button
            type="button"
            onClick={() => {
              soundEngine.playTap();
              onOpenHowToPlay();
            }}
            className="w-full min-h-[48px] px-5 py-2.5 bg-surface-container-low text-on-surface indie-btn inline-flex items-center justify-center gap-2 font-label text-label-lg cursor-pointer"
          >
            <PalmScrollIcon className="w-5 h-5 shrink-0" />
            <span>How to Play</span>
          </button>
        </footer>
      </div>
    </IndieShell>
  );
};
