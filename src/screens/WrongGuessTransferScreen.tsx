import React, { useEffect } from 'react';
import { motion } from 'motion/react';
import { ComicPopIn, ComicStampSlam } from '../components/ComicMotion';
import { IndieShell } from '../components/IndieUI';
import { PlayerAvatar } from '../components/PlayerAvatar';
import {
  CornerFlourishes,
  KasavuDivider,
  PoliceCrestIcon,
} from '../components/TraditionalMotifs';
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
  useEffect(() => {
    const timer = window.setTimeout(() => {
      soundEngine.playPoliceTransfer();
    }, 260);
    return () => window.clearTimeout(timer);
  }, [transfer.newPoliceId]);

  return (
    <IndieShell variant="sky">
      <div className="flex-1 flex flex-col justify-between px-page-margin py-6">
        {/* Top Stamp & Heading */}
        <header className="text-center flex flex-col items-center gap-2 pt-1">
          <ComicStampSlam
            rotate={-2}
            className={`${
              animationsEnabled ? 'animate-shake' : ''
            } font-stamp text-stamp-md bg-secondary text-on-secondary border-[3px] border-dark-ink px-4 py-1.5 rounded-sm uppercase shadow-[3px_3px_0_#292820]`}
          >
            Wrong Guess!
          </ComicStampSlam>
          <ComicPopIn delay={0.08}>
            <h1 className="font-headline text-headline-lg-mobile text-on-surface mt-2">
              {transfer.newPoliceName} is a {transfer.newPoliceOriginalRoleName}!
            </h1>
            <p className="font-body text-body-md text-on-surface-variant">
              The real Kallan is still hiding in the village!
            </p>
          </ComicPopIn>
        </header>

        {/* Centre: Badge Transfer Card */}
        <main className="flex-1 flex flex-col justify-center gap-4 my-4">
          <ComicPopIn delay={0.12} className="relative comic-panel p-5 flex flex-col items-center gap-4">
            <CornerFlourishes />
            <span className="font-stamp text-stamp-sm text-on-surface-variant uppercase">
              Police Badge Transfer
            </span>

            <div className="w-full flex items-center justify-between gap-2">
              {/* Old Police */}
              <div className="flex-1 flex flex-col items-center text-center gap-1.5 opacity-75">
                <PlayerAvatar
                  avatarIndex={oldPolice.avatarIndex}
                  alt={oldPolice.name}
                  className="w-16 h-16 rounded-full border-[2.5px] border-dark-ink"
                  imgClassName="grayscale"
                />
                <span className="font-title text-title-md text-on-surface">
                  {oldPolice.name}
                </span>
                <span className="font-label text-label-sm bg-error-container text-on-error-container border-2 border-dark-ink px-2.5 py-0.5 rounded-full tabular-nums">
                  0 pts
                </span>
              </div>

              {/* Transfer Arrow + Crest */}
              <motion.div
                initial={{ x: -32, scale: 0.7, rotate: -18 }}
                animate={{ x: 0, scale: 1, rotate: 0 }}
                transition={{ type: 'spring', stiffness: 360, damping: 18, delay: 0.22 }}
                className="flex flex-col items-center gap-1 shrink-0"
              >
                <div className="w-12 h-12 rounded-full bg-tertiary border-[3px] border-dark-ink flex items-center justify-center shadow-[3px_3px_0_#292820]">
                  <PoliceCrestIcon className="w-7 h-7" />
                </div>
                <span className="material-symbols-outlined text-[24px] text-on-surface" aria-hidden="true">
                  arrow_forward
                </span>
              </motion.div>

              {/* New Police */}
              <div className="flex-1 flex flex-col items-center text-center gap-1.5">
                <PlayerAvatar
                  avatarIndex={newPolice.avatarIndex}
                  alt={newPolice.name}
                  className="w-16 h-16 rounded-full border-[2.5px] border-dark-ink ring-4 ring-primary/40"
                />
                <span className="font-title text-title-md text-on-surface">
                  {newPolice.name}
                </span>
                <span className="font-label text-label-sm bg-primary text-on-primary border-2 border-dark-ink px-3 py-0.5 rounded-full whitespace-nowrap">
                  New Police!
                </span>
              </div>
            </div>

            <KasavuDivider />

            <div className="w-full bg-surface border-2 border-dark-ink rounded-2xl p-3 text-center">
              <p className="font-body text-body-md text-on-surface">
                <strong>{transfer.newPoliceName}</strong> now carries{' '}
                {transfer.newPoliceOriginalRoleName} (
                {transfer.newPoliceOriginalPoints.toLocaleString()}) + Police (
                {transfer.policePoints.toLocaleString()}) points into the chase!
              </p>
            </div>
          </ComicPopIn>
        </main>

        {/* Bottom CTA */}
        <footer className="pb-1">
          <button
            type="button"
            onClick={() => {
              soundEngine.playTap();
              onContinue();
            }}
            className="w-full min-h-[54px] px-6 py-3 bg-primary text-on-primary comic-btn inline-flex items-center justify-center gap-2 font-display text-[19px] tracking-wide cursor-pointer"
          >
            <span>Continue Chase!</span>
            <span className="material-symbols-outlined text-[22px]" aria-hidden="true">
              arrow_forward
            </span>
          </button>
        </footer>
      </div>
    </IndieShell>
  );
};
