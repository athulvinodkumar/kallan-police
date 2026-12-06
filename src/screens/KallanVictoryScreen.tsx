import React from 'react';
import { GameImage } from '../components/GameImage';
import { GAME_IMAGES } from '../constants/assets';
import { RoundOutcome } from '../types/game';
import { soundEngine } from '../utils/audio';

interface KallanVictoryScreenProps {
  currentRound: number;
  totalRounds: number;
  outcome: RoundOutcome;
  onViewScoreboard: () => void;
  onNextRound: () => void;
  onReturnToMenu: () => void;
}

export const KallanVictoryScreen: React.FC<KallanVictoryScreenProps> = ({
  currentRound,
  totalRounds,
  outcome,
  onViewScoreboard,
  onNextRound,
  onReturnToMenu,
}) => {
  const isFinalRound = currentRound >= totalRounds;

  const scoringClause =
    outcome.kallanScoringMode === 'fixed'
      ? `claims the +${outcome.winnerPointsEarned.toLocaleString()} pts escape reward`
      : 'steals the points of all other roles';

  const summaryMessage =
    outcome.reason === 'timeout'
      ? `Time ran out! ${outcome.kallanName} slipped into the night and ${scoringClause}. Everyone else scores 0.`
      : `Only the Kallan remained! ${outcome.kallanName} ${scoringClause}. Everyone else scores 0.`;

  return (
    <div className="min-h-screen w-full max-w-[430px] mx-auto bg-secondary text-on-secondary flex flex-col justify-between px-page-margin py-6 relative border-x border-dark-ink">
      {/* Top Stamp */}
      <header className="text-center flex flex-col items-center gap-2 pt-1">
        <span className="font-stamp text-stamp-md bg-tertiary text-on-tertiary border-2 border-dark-ink px-3.5 py-1 rounded-sm uppercase rotate-1 shadow-[0_2px_0_#302D26]">
          Round {currentRound} Complete
        </span>
        <h1 className="font-display text-display-lg-mobile text-on-secondary uppercase tracking-wide mt-1">
          Kallan Escaped!
        </h1>
      </header>

      {/* Centre Illustration & Winner Card */}
      <main className="flex-1 flex flex-col justify-center gap-4 my-3">
        <div className="bg-surface-container-low text-on-surface border-2 border-dark-ink rounded-xl p-3 shadow-[0_5px_0_#302D26]">
          {/* Custom Moonlit Kerala Village Escape Illustration */}
          <div className="relative w-full h-[210px] rounded-lg border border-dark-ink mb-3 overflow-hidden bg-[#1D352B]">
            <svg
              viewBox="0 0 360 210"
              className="w-full h-full block"
              aria-hidden="true"
            >
              {/* Night sky gradient bands */}
              <rect width="360" height="210" fill="#1E362B" />
              <circle cx="290" cy="48" r="24" fill="#FFDEA0" stroke="#302D26" strokeWidth="2.5" />
              <circle cx="298" cy="43" r="19" fill="#1E362B" />
              {/* Stars */}
              <circle cx="52" cy="36" r="2" fill="#FBF0D8" />
              <circle cx="105" cy="24" r="1.8" fill="#D3A94E" />
              <circle cx="195" cy="34" r="2" fill="#FBF0D8" />
              <circle cx="240" cy="64" r="1.5" fill="#D3A94E" />
              {/* Distant hills & village roof silhouettes */}
              <path d="M0 150 Q90 120 180 148 T360 142 L360 210 L0 210 Z" fill="#254C3A" />
              {/* Traditional Kerala tiled-roof house */}
              <polygon points="28,155 75,120 122,155" fill="#A84F38" stroke="#302D26" strokeWidth="2.5" />
              <rect x="38" y="155" width="74" height="35" fill="#ECE1CB" stroke="#302D26" strokeWidth="2.5" />
              <rect x="67" y="167" width="16" height="23" fill="#302D26" />
              {/* Coconut palm */}
              <path d="M312 195 Q300 135 288 84" stroke="#302D26" strokeWidth="8" fill="none" strokeLinecap="round" />
              <path d="M312 195 Q300 135 288 84" stroke="#D3A94E" strokeWidth="4" fill="none" strokeLinecap="round" />
              <path d="M288 84 Q252 74 234 94 Q266 94 288 84 Z" fill="#254C3A" stroke="#302D26" strokeWidth="2" />
              <path d="M288 84 Q276 50 248 56 Q272 72 288 84 Z" fill="#254C3A" stroke="#302D26" strokeWidth="2" />
              <path d="M288 84 Q320 56 344 74 Q314 78 288 84 Z" fill="#254C3A" stroke="#302D26" strokeWidth="2" />
              <path d="M288 84 Q328 96 346 118 Q312 104 288 84 Z" fill="#254C3A" stroke="#302D26" strokeWidth="2" />
              {/* Village path */}
              <rect x="0" y="186" width="360" height="24" fill="#D3A94E" stroke="#302D26" strokeWidth="2" />
            </svg>
            {/* Kallan Portrait Medallion */}
            <div className="absolute inset-0 flex items-center justify-center">
              <div className="relative p-1.5 bg-surface-container-low rounded-full border-2 border-dark-ink shadow-[0_4px_0_#302D26]">
                <GameImage
                  src={GAME_IMAGES.KALLAN}
                  alt="Kallan escaping into the moonlit Kerala village"
                  className="w-28 h-28 rounded-full border-2 border-dark-ink object-cover"
                  fallbackIcon="theater_comedy"
                />
                <span className="absolute -bottom-1 -right-1 w-8 h-8 rounded-full bg-secondary text-on-secondary border-2 border-dark-ink flex items-center justify-center">
                  <span className="material-symbols-outlined text-[18px]" aria-hidden="true">
                    directions_run
                  </span>
                </span>
              </div>
            </div>
          </div>

          <div className="text-center px-2 pb-1">
            <span className="font-stamp text-stamp-sm text-on-surface-variant uppercase block">
              The Kallan Was
            </span>
            <h2 className="font-headline text-headline-lg-mobile text-on-surface">
              {outcome.kallanName}
            </h2>
            <div className="mt-2 inline-flex items-center gap-1.5 bg-tertiary-container text-on-tertiary-container border-2 border-dark-ink rounded-full px-4 py-1 font-label text-label-lg tabular-nums">
              <span className="material-symbols-outlined text-[18px]" aria-hidden="true">
                stars
              </span>
              <span>+{outcome.winnerPointsEarned.toLocaleString()} pts</span>
            </div>
            <p className="font-body text-body-md text-on-surface-variant mt-2 text-balance">
              {summaryMessage}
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
