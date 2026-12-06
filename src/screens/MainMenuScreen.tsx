import React from 'react';
import { GameImage } from '../components/GameImage';
import { GAME_IMAGES } from '../constants/assets';
import { soundEngine } from '../utils/audio';

interface MainMenuScreenProps {
  onPlay: () => void;
  onOpenHowToPlay: () => void;
  onOpenSettings: () => void;
}

export const MainMenuScreen: React.FC<MainMenuScreenProps> = ({
  onPlay,
  onOpenHowToPlay,
  onOpenSettings,
}) => {
  return (
    <div className="min-h-screen w-full max-w-[430px] mx-auto bg-surface flex flex-col justify-between px-page-margin py-6 relative border-x border-outline-variant">
      {/* Top Logo & Folk Stamp */}
      <header className="flex items-center justify-between gap-3 pt-1">
        <div className="flex items-center gap-2.5">
          <div className="w-10 h-10 rounded-full bg-primary border-2 border-dark-ink flex items-center justify-center shadow-[0_2px_0_#302D26] shrink-0">
            <span className="material-symbols-outlined text-on-primary text-[20px]" aria-hidden="true">
              local_police
            </span>
          </div>
          <div>
            <span className="font-stamp text-stamp-sm text-on-surface-variant uppercase block">
              Kerala Party Game
            </span>
            <span className="font-label text-label-md text-on-surface block">
              Pass &amp; Play • 1 Phone
            </span>
          </div>
        </div>
        <span className="font-stamp text-stamp-sm bg-tertiary-container text-on-tertiary-container uppercase border-2 border-dark-ink px-2.5 py-1 rounded-sm rotate-2 inline-block shrink-0 whitespace-nowrap">
          EDITION NO. 1
        </span>
      </header>

      {/* Large Illustrated Kerala Village Scene */}
      <main className="flex-1 flex flex-col justify-center gap-4 my-4">
        <div className="relative rounded-xl border-2 border-dark-ink bg-surface-container-low p-2 shadow-[0_4px_0_#302D26]">
          <div className="relative overflow-hidden rounded-lg border border-dark-ink">
            <GameImage
              src={GAME_IMAGES.HERO}
              alt="Illustrated Kerala village with Police, Kallan, and Citizen characters"
              className="w-full h-[360px] object-cover object-center block"
              fallbackLabel="Kerala Village Square"
              fallbackIcon="villa"
            />
            <div className="absolute bottom-3 left-3 right-3 flex items-center justify-between gap-2">
              <span className="bg-primary text-on-primary border-2 border-dark-ink rounded-full px-3 py-1 font-label text-label-sm shadow-[0_2px_0_#302D26] whitespace-nowrap">
                Police
              </span>
              <span className="bg-tertiary text-on-tertiary border-2 border-dark-ink rounded-full px-3 py-1 font-label text-label-sm shadow-[0_2px_0_#302D26] whitespace-nowrap">
                Citizen
              </span>
              <span className="bg-secondary text-on-secondary border-2 border-dark-ink rounded-full px-3 py-1 font-label text-label-sm shadow-[0_2px_0_#302D26] whitespace-nowrap">
                Kallan
              </span>
            </div>
          </div>
        </div>

        {/* Game Title */}
        <div className="text-center px-2">
          <h1 className="font-display text-display-lg-mobile text-on-surface tracking-tight uppercase">
            Kallan &amp; Police
          </h1>
          <p className="font-body text-body-md text-on-surface-variant mt-1 text-pretty">
            Secret roles, sharp eyes, and a village chase on one shared phone.
          </p>
        </div>
      </main>

      {/* Bottom Thumb-Zone Actions */}
      <footer className="flex flex-col gap-3 pb-2">
        <button
          type="button"
          onClick={() => {
            soundEngine.playTap();
            onPlay();
          }}
          className="w-full min-h-[56px] px-6 py-3.5 bg-primary text-on-primary border-2 border-dark-ink rounded-md shadow-[0_4px_0_#302D26] active:translate-y-[2px] active:shadow-[0_2px_0_#302D26] transition-transform duration-press-tactile ease-press-tactile inline-flex items-center justify-center gap-2.5 font-label text-label-lg uppercase tracking-wider cursor-pointer"
        >
          <span className="material-symbols-outlined text-[22px]" aria-hidden="true">
            play_arrow
          </span>
          <span>Play</span>
        </button>

        <div className="grid grid-cols-2 gap-3">
          <button
            type="button"
            onClick={() => {
              soundEngine.playTap();
              onOpenHowToPlay();
            }}
            className="min-h-[48px] px-4 py-2.5 bg-surface-container-low text-on-surface border-2 border-dark-ink rounded-md shadow-[0_3px_0_#302D26] active:translate-y-[2px] active:shadow-[0_1px_0_#302D26] transition-transform duration-press-tactile ease-press-tactile inline-flex items-center justify-center gap-1.5 font-label text-label-md whitespace-nowrap cursor-pointer"
          >
            <span className="material-symbols-outlined text-[18px]" aria-hidden="true">
              menu_book
            </span>
            <span>How to Play</span>
          </button>

          <button
            type="button"
            onClick={() => {
              soundEngine.playTap();
              onOpenSettings();
            }}
            className="min-h-[48px] px-4 py-2.5 bg-surface-container-low text-on-surface border-2 border-dark-ink rounded-md shadow-[0_3px_0_#302D26] active:translate-y-[2px] active:shadow-[0_1px_0_#302D26] transition-transform duration-press-tactile ease-press-tactile inline-flex items-center justify-center gap-1.5 font-label text-label-md whitespace-nowrap cursor-pointer"
          >
            <span className="material-symbols-outlined text-[18px]" aria-hidden="true">
              settings
            </span>
            <span>Settings</span>
          </button>
        </div>
      </footer>
    </div>
  );
};
