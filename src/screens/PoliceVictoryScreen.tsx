import React from 'react';
import { GameImage } from '../components/GameImage';
import { IndieShell } from '../components/IndieUI';
import {
  CornerFlourishes,
  KasavuDivider,
  PoliceCrestIcon,
} from '../components/TraditionalMotifs';
import { GAME_IMAGES } from '../constants/assets';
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
    <IndieShell variant="emerald">
      <div className="flex-1 flex flex-col justify-between px-page-margin py-6">
        {/* Top Stamp */}
        <header className="text-center flex flex-col items-center gap-1.5 pt-1">
          <span className="font-stamp text-stamp-sm bg-tertiary text-on-tertiary border-[2.5px] border-dark-ink px-4 py-1 rounded-full uppercase shadow-[0_3px_0_#3B2314] -rotate-2">
            Round {currentRound} Clear!
          </span>
          <h1 className="font-display text-[36px] leading-[40px] text-white indie-title-shadow mt-1">
            Kallan Busted!
          </h1>
        </header>

        {/* Centre Illustration & Winner Card */}
        <main className="flex-1 flex flex-col justify-center gap-4 my-3">
          <div className="relative indie-card text-on-surface p-3.5">
            <CornerFlourishes />
            <div className="overflow-hidden rounded-[16px] border-[2.5px] border-dark-ink mb-3">
              <GameImage
                src={GAME_IMAGES.VICTORY_POLICE}
                alt="Triumphant Kerala Police officer celebrating catching the Kallan"
                className="w-full h-[205px] object-cover block"
                fallbackLabel="Police Victory"
                fallbackIcon="local_police"
              />
            </div>
            <div className="text-center px-2 pb-1">
              <span className="font-stamp text-stamp-sm text-on-surface-variant uppercase block">
                Winning Police
              </span>
              <h2 className="font-headline text-headline-lg-mobile text-on-surface mt-0.5">
                {outcome.winnerName}
              </h2>
              <div className="mt-2 inline-flex items-center gap-2 bg-primary-container text-on-primary-container border-2 border-dark-ink rounded-full px-4 py-1 font-label text-label-lg tabular-nums shadow-[0_2px_0_#3B2314]">
                <PoliceCrestIcon className="w-4 h-4 shrink-0" />
                <span>+{outcome.winnerPointsEarned.toLocaleString()} pts</span>
              </div>
              <KasavuDivider className="my-2.5 max-w-[180px] mx-auto" />
              <p className="font-body text-body-md text-on-surface-variant">
                {outcome.winnerName} spotted {outcome.kallanName} in{' '}
                <span className="tabular-nums font-bold">{outcome.durationSeconds}</span>{' '}
                seconds!{' '}
                {outcome.hasCustomCitizenRoles
                  ? 'Surviving Citizens earn their role points; Kallan gets 0.'
                  : `All Citizens get +${outcome.citizenPointsEach.toLocaleString()} pts; Kallan gets 0.`}
              </p>
            </div>
          </div>
        </main>

        {/* Bottom Navigation Actions */}
        <footer className="flex flex-col gap-2.5 pb-1">
          <button
            type="button"
            onClick={() => {
              soundEngine.playTap();
              onViewScoreboard();
            }}
            className="w-full min-h-[54px] px-6 py-3 bg-tertiary text-on-tertiary indie-btn inline-flex items-center justify-center gap-2 font-display text-[19px] tracking-wide cursor-pointer"
          >
            <span>View Scoreboard</span>
          </button>

          <div className="grid grid-cols-2 gap-2.5">
            <button
              type="button"
              onClick={() => {
                soundEngine.playTap();
                onNextRound();
              }}
              className="min-h-[48px] px-3 py-2.5 bg-surface-container-low text-on-surface indie-btn inline-flex items-center justify-center gap-1.5 font-label text-label-md uppercase cursor-pointer"
            >
              <span>{isFinalRound ? 'Final Results' : 'Next Round'}</span>
            </button>
            <button
              type="button"
              onClick={() => {
                soundEngine.playTap();
                onReturnToMenu();
              }}
              className="min-h-[48px] px-3 py-2.5 bg-surface-container-low text-on-surface indie-btn inline-flex items-center justify-center gap-1.5 font-label text-label-md uppercase cursor-pointer"
            >
              <span>Main Menu</span>
            </button>
          </div>
        </footer>
      </div>
    </IndieShell>
  );
};
