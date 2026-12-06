import React from 'react';
import { ComicRoleCardArt } from '../components/ComicArt';
import {
  ComicConfettiBurst,
  ComicPopIn,
  ComicStampSlam,
} from '../components/ComicMotion';
import { IndieShell } from '../components/IndieUI';
import { PoliceCrestIcon } from '../components/TraditionalMotifs';
import { RoundOutcome } from '../types/game';
import { soundEngine } from '../utils/audio';

interface PoliceVictoryScreenProps {
  currentRound: number;
  totalRounds: number;
  outcome: RoundOutcome;
  onViewScoreboard: () => void;
  onNextRound: () => void;
  onReturnToMenu: () => void;
}

export const PoliceVictoryScreen: React.FC<PoliceVictoryScreenProps> = ({
  currentRound,
  totalRounds,
  outcome,
  onViewScoreboard,
  onNextRound,
  onReturnToMenu,
}) => {
  const isFinalRound = currentRound >= totalRounds;

  return (
    <IndieShell variant="blue">
      <ComicConfettiBurst count={22} />
      <div className="flex-1 flex flex-col justify-between px-page-margin py-6">
        {/* Top Stamp */}
        <header className="text-center flex flex-col items-center gap-1.5 pt-1">
          <ComicStampSlam
            rotate={-2}
            className="font-stamp text-stamp-sm bg-tertiary text-on-tertiary border-[3px] border-dark-ink px-4 py-1 rounded-sm uppercase shadow-[3px_3px_0_#292820]"
          >
            Round {currentRound} Clear!
          </ComicStampSlam>
          <ComicPopIn delay={0.08}>
            <h1 className="font-display text-[42px] leading-[44px] text-white comic-text-shadow mt-1">
              KALLAN BUSTED!
            </h1>
          </ComicPopIn>
        </header>

        {/* Centre Illustration & Winner Card */}
        <main className="flex-1 flex flex-col justify-center gap-4 my-3">
          <ComicPopIn delay={0.12} className="comic-panel text-on-surface p-5 flex flex-col items-center text-center gap-3">
            <ComicRoleCardArt roleType="police" className="w-36 h-36" />
            <div>
              <span className="font-stamp text-stamp-sm text-on-surface-variant uppercase block">
                Winning Police
              </span>
              <h2 className="font-headline text-headline-lg-mobile text-on-surface mt-0.5">
                {outcome.winnerName}
              </h2>
              <div className="mt-2 inline-flex items-center gap-2 bg-primary text-on-primary border-[2.5px] border-dark-ink rounded-full px-4 py-1 font-label text-label-lg tabular-nums shadow-[2px_2px_0_#292820]">
                <PoliceCrestIcon className="w-4 h-4 shrink-0" />
                <span>+{outcome.winnerPointsEarned.toLocaleString()} pts</span>
              </div>
              <p className="font-body text-body-md text-on-surface-variant mt-3">
                {outcome.winnerName} spotted {outcome.kallanName} in{' '}
                <span className="tabular-nums font-bold">{outcome.durationSeconds}</span>s!{' '}
                {outcome.hasCustomCitizenRoles
                  ? 'Surviving Citizens earn their role points; Kallan gets 0.'
                  : `All Citizens get +${outcome.citizenPointsEach.toLocaleString()} pts; Kallan gets 0.`}
              </p>
            </div>
          </ComicPopIn>
        </main>

        {/* Bottom Navigation Actions */}
        <footer className="flex flex-col gap-2.5 pb-1">
          <button
            type="button"
            onClick={() => {
              soundEngine.playTap();
              onViewScoreboard();
            }}
            className="w-full min-h-[54px] px-6 py-3 bg-tertiary text-on-tertiary comic-btn inline-flex items-center justify-center gap-2 font-display text-[22px] tracking-wider cursor-pointer"
          >
            <span>VIEW SCOREBOARD</span>
          </button>

          <div className="grid grid-cols-2 gap-2.5">
            <button
              type="button"
              onClick={() => {
                soundEngine.playTap();
                onNextRound();
              }}
              className="min-h-[48px] px-3 py-2.5 bg-surface-container-low text-on-surface comic-btn inline-flex items-center justify-center gap-1.5 font-label text-label-md uppercase cursor-pointer"
            >
              <span>{isFinalRound ? 'Final Results' : 'Next Round'}</span>
            </button>
            <button
              type="button"
              onClick={() => {
                soundEngine.playTap();
                onReturnToMenu();
              }}
              className="min-h-[48px] px-3 py-2.5 bg-surface-container-low text-on-surface comic-btn inline-flex items-center justify-center gap-1.5 font-label text-label-md uppercase cursor-pointer"
            >
              <span>Main Menu</span>
            </button>
          </div>
        </footer>
      </div>
    </IndieShell>
  );
};
