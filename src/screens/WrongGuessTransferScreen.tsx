import React from 'react';
import { PlayerAvatar } from '../components/PlayerAvatar';
import { Player, TransferInfo } from '../types/game';
import { soundEngine } from '../utils/audio';

interface WrongGuessTransferScreenProps {
  transfer: TransferInfo;
  oldPolice: Player;
  newPolice: Player;
  animationsEnabled: boolean;
  onContinue: () => void;
}

export const WrongGuessTransferScreen: React.FC<WrongGuessTransferScreenProps> = ({
  transfer,
  oldPolice,
  newPolice,
  animationsEnabled,
  onContinue,
}) => {
  return (
    <div className="min-h-screen w-full max-w-[430px] mx-auto bg-surface flex flex-col justify-between px-page-margin py-6 relative border-x border-outline-variant">
      {/* Top Stamp & Heading */}
      <header className="text-center flex flex-col items-center gap-2 pt-2">
        <span
          className={`${
            animationsEnabled ? 'animate-shake' : ''
          } font-stamp text-stamp-md bg-secondary text-on-secondary border-2 border-dark-ink px-4 py-1.5 rounded-sm uppercase -rotate-2 shadow-[0_3px_0_#302D26]`}
        >
          Wrong Guess!
        </span>
        <h1 className="font-headline text-headline-lg-mobile text-on-surface mt-2">
          {transfer.newPoliceName} is a {transfer.newPoliceOriginalRoleName}!
        </h1>
        <p className="font-body text-body-md text-on-surface-variant">
          The real Kallan is still hiding in the village.
        </p>
      </header>

      {/* Centre: Animated Badge Transfer Card */}
      <main className="flex-1 flex flex-col justify-center gap-4 my-4">
        <section className="bg-surface-container-low border-2 border-dark-ink rounded-xl p-5 shadow-[0_4px_0_#302D26] flex flex-col items-center gap-5">
          <span className="font-stamp text-stamp-sm text-on-surface-variant uppercase">
            Police Badge Transfer
          </span>

          <div className="w-full flex items-center justify-between gap-2">
            {/* Old Police */}
            <div className="flex-1 flex flex-col items-center text-center gap-1.5 opacity-75">
              <PlayerAvatar
                avatarIndex={oldPolice.avatarIndex}
                alt={oldPolice.name}
                className="w-16 h-16 rounded-full border-2 border-dark-ink"
                imgClassName="grayscale"
              />
              <span className="font-title text-title-md text-on-surface">
                {oldPolice.name}
              </span>
              <span className="font-label text-label-sm bg-error-container text-on-error-container border border-dark-ink px-2 py-0.5 rounded-full tabular-nums">
                0 pts
              </span>
            </div>

            {/* Transfer Arrow + Badge */}
            <div className="flex flex-col items-center gap-1 shrink-0">
              <div className="w-12 h-12 rounded-full bg-tertiary border-2 border-dark-ink flex items-center justify-center shadow-[0_2px_0_#302D26]">
                <span className="material-symbols-outlined text-on-tertiary text-[24px]" aria-hidden="true">
                  local_police
                </span>
              </div>
              <span className="material-symbols-outlined text-[24px] text-on-surface" aria-hidden="true">
                arrow_forward
              </span>
            </div>

            {/* New Police */}
            <div className="flex-1 flex flex-col items-center text-center gap-1.5">
              <PlayerAvatar
                avatarIndex={newPolice.avatarIndex}
                alt={newPolice.name}
                className="w-16 h-16 rounded-full border-2 border-dark-ink ring-2 ring-primary ring-offset-2"
              />
              <span className="font-title text-title-md text-on-surface">
                {newPolice.name}
              </span>
              <span className="font-label text-label-sm bg-primary text-on-primary border border-dark-ink px-2 py-0.5 rounded-full whitespace-nowrap">
                New Police
              </span>
            </div>
          </div>

          {/* Score Rule Breakdown */}
          <div className="w-full bg-surface border border-dark-ink rounded-md p-3 text-center">
            <p className="font-body text-body-md text-on-surface">
              <strong>{transfer.newPoliceName}</strong> now carries{' '}
              {transfer.newPoliceOriginalRoleName} (
              {transfer.newPoliceOriginalPoints.toLocaleString()}) + Police (
              {transfer.policePoints.toLocaleString()}) points into the chase!
            </p>
          </div>
        </section>
      </main>

      {/* Bottom CTA */}
      <footer className="pb-1">
        <button
          type="button"
          onClick={() => {
            soundEngine.playTap();
            onContinue();
          }}
          className="w-full min-h-[52px] px-6 py-3 bg-primary text-on-primary border-2 border-dark-ink rounded-md shadow-[0_4px_0_#302D26] active:translate-y-[2px] inline-flex items-center justify-center gap-2 font-label text-label-lg uppercase tracking-wider cursor-pointer"
        >
          <span>Continue Investigation</span>
          <span className="material-symbols-outlined text-[20px]" aria-hidden="true">
            arrow_forward
          </span>
        </button>
      </footer>
    </div>
  );
};
