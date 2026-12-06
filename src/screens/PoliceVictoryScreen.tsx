import React from 'react';
import { GameImage } from '../components/GameImage';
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
    <div className="min-h-screen w-full max-w-[430px] mx-auto bg-primary text-on-primary flex flex-col justify-between px-page-margin py-6 relative border-x border-dark-ink">
      {/* Top Stamp */}
      <header className="text-center flex flex-col items-center gap-2 pt-1">
        <span className="font-stamp text-stamp-md bg-tertiary text-on-tertiary border-2 border-dark-ink px-3.5 py-1 rounded-sm uppercase -rotate-1 shadow-[0_2px_0_#302D26]">
          Round {currentRound} Complete
        </span>
        <h1 className="font-display text-display-lg-mobile text-on-primary uppercase tracking-wide mt-1">
          Kallan Caught!
        </h1>
      </header>

      {/* Centre Illustration & Winner Card */}
      <main className="flex-1 flex flex-col justify-center gap-4 my-3">
        <div className="bg-surface-container-low text-on-surface border-2 border-dark-ink rounded-xl p-3 shadow-[0_5px_0_#302D26]">
          <GameImage
            src={GAME_IMAGES.VICTORY_POLICE}
            alt="Triumphant Kerala Police officer celebrating catching the Kallan"
            className="w-full h-[210px] object-cover rounded-lg border border-dark-ink mb-3"
            fallbackLabel="Police Victory"
            fallbackIcon="local_police"
          />
          <div className="text-center px-2 pb-1">
            <span className="font-stamp text-stamp-sm text-on-surface-variant uppercase block">
              Winning Police
            </span>
            <h2 className="font-headline text-headline-lg-mobile text-on-surface">
              {outcome.winnerName}
            </h2>
            <div className="mt-2 inline-flex items-center gap-1.5 bg-primary-container text-on-primary-container border-2 border-dark-ink rounded-full px-4 py-1 font-label text-label-lg tabular-nums">
              <span className="material-symbols-outlined text-[18px]" aria-hidden="true">
                local_police
              </span>
              <span>+{outcome.winnerPointsEarned.toLocaleString()} pts</span>
            </div>
            <p className="font-body text-body-md text-on-surface-variant mt-2">
              {outcome.winnerName} spotted {outcome.kallanName} in{' '}
              <span className="tabular-nums">{outcome.durationSeconds}</span> seconds!{' '}
              {outcome.hasCustomCitizenRoles
                ? 'Surviving Citizens & villager roles earn their custom role points; Kallan gets 0.'
                : `All Citizens receive +${outcome.citizenPointsEach.toLocaleString()} pts; Kallan gets 0.`}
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
          className="w-full min-h-[52px] px-6 py-3 bg-tertiary text-on-tertiary border-2 border-dark-ink rounded-md shadow-[0_4px_0_#302D26] active:translate-y-[2px] inline-flex items-center justify-center gap-2 font-label text-label-lg uppercase tracking-wider cursor-pointer"
        >
          <span className="material-symbols-outlined text-[20px]" aria-hidden="true">
            leaderboard
          </span>
          <span>View Scoreboard</span>
        </button>

        <div className="grid grid-cols-2 gap-2.5">
          <button
            type="button"
            onClick={() => {
              soundEngine.playTap();
              onNextRound();
            }}
            className="min-h-[48px] px-3 py-2.5 bg-surface-container-low text-on-surface border-2 border-dark-ink rounded-md shadow-[0_3px_0_#302D26] active:translate-y-[2px] inline-flex items-center justify-center gap-1.5 font-label text-label-md uppercase cursor-pointer"
          >
            <span>{isFinalRound ? 'Final Results' : 'Next Round'}</span>
          </button>
          <button
            type="button"
            onClick={() => {
              soundEngine.playTap();
              onReturnToMenu();
            }}
            className="min-h-[48px] px-3 py-2.5 bg-surface-container-low text-on-surface border-2 border-dark-ink rounded-md shadow-[0_3px_0_#302D26] active:translate-y-[2px] inline-flex items-center justify-center gap-1.5 font-label text-label-md uppercase cursor-pointer"
          >
            <span>Return to Menu</span>
          </button>
        </div>
      </footer>
    </div>
  );
};
