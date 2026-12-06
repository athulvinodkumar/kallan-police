import React from 'react';
import { PlayerAvatar } from '../components/PlayerAvatar';
import { Player } from '../types/game';
import { soundEngine } from '../utils/audio';

interface FinalResultsScreenProps {
  players: Player[];
  totalRounds: number;
  onPlayAgain: () => void;
  onReturnToMenu: () => void;
}

function formatOrdinal(rank: number): string {
  if (rank === 2) return '2nd';
  if (rank === 3) return '3rd';
  return `${rank}th`;
}

export const FinalResultsScreen: React.FC<FinalResultsScreenProps> = ({
  players,
  totalRounds,
  onPlayAgain,
  onReturnToMenu,
}) => {
  const sorted = [...players].sort((a, b) => b.totalScore - a.totalScore);
  const champion = sorted[0];
  const runnersUp = sorted.slice(1);

  return (
    <div className="min-h-screen w-full max-w-[430px] mx-auto bg-surface flex flex-col justify-between px-page-margin py-6 relative border-x border-outline-variant">
      {/* Header */}
      <header className="text-center flex flex-col items-center gap-1.5 pt-1">
        <span className="font-stamp text-stamp-md bg-tertiary text-on-tertiary border-2 border-dark-ink px-3 py-1 rounded-sm uppercase -rotate-1 tabular-nums">
          {totalRounds} {totalRounds === 1 ? 'Round' : 'Rounds'} Complete
        </span>
        <h1 className="font-display text-display-lg-mobile text-on-surface uppercase mt-1">
          Final Results
        </h1>
      </header>

      {/* Grand Champion Card & Standings */}
      <main className="flex-1 flex flex-col gap-3.5 my-4">
        {champion && (
          <section className="bg-primary text-on-primary border-2 border-dark-ink rounded-xl p-5 shadow-[0_4px_0_#302D26] flex flex-col items-center text-center gap-2">
            <div className="relative">
              <PlayerAvatar
                avatarIndex={champion.avatarIndex}
                alt={`Champion ${champion.name}`}
                className="w-20 h-20 rounded-full border-2 border-parchment-cream"
              />
              <span className="absolute -bottom-1 -right-1 w-8 h-8 rounded-full bg-tertiary text-on-tertiary border-2 border-dark-ink flex items-center justify-center">
                <span className="material-symbols-outlined text-[18px]" aria-hidden="true">
                  emoji_events
                </span>
              </span>
            </div>
            <span className="font-stamp text-stamp-sm uppercase opacity-90 mt-1">
              Village Champion
            </span>
            <h2 className="font-headline text-headline-lg-mobile text-on-primary">
              {champion.name}
            </h2>
            <span className="font-title text-title-lg bg-tertiary text-on-tertiary border-2 border-dark-ink px-4 py-1 rounded-full tabular-nums">
              {champion.totalScore.toLocaleString()} Points
            </span>
          </section>
        )}

        {/* Runner-up Standings */}
        <section className="flex flex-col gap-2">
          {runnersUp.map((player, idx) => (
            <div
              key={player.id}
              className="bg-surface-container-low border-2 border-dark-ink rounded-md p-3 flex items-center justify-between gap-2"
            >
              <div className="flex items-center gap-2.5 min-w-0">
                <span className="font-stamp text-stamp-sm w-7 text-center tabular-nums shrink-0">
                  {formatOrdinal(idx + 2)}
                </span>
                <PlayerAvatar
                  avatarIndex={player.avatarIndex}
                  alt={player.name}
                  className="w-8 h-8 rounded-full border border-dark-ink"
                />
                <span className="font-title text-title-md text-on-surface truncate">
                  {player.name}
                </span>
              </div>
              <span className="font-title text-title-md text-on-surface tabular-nums shrink-0">
                {player.totalScore.toLocaleString()} pts
              </span>
            </div>
          ))}
        </section>
      </main>

      {/* Bottom Actions */}
      <footer className="flex flex-col gap-2.5 pb-1">
        <button
          type="button"
          onClick={() => {
            soundEngine.playTap();
            onPlayAgain();
          }}
          className="w-full min-h-[52px] px-6 py-3 bg-primary text-on-primary border-2 border-dark-ink rounded-md shadow-[0_4px_0_#302D26] active:translate-y-[2px] inline-flex items-center justify-center gap-2 font-label text-label-lg uppercase tracking-wider cursor-pointer"
        >
          <span className="material-symbols-outlined text-[20px]" aria-hidden="true">
            replay
          </span>
          <span>Play Again</span>
        </button>
        <button
          type="button"
          onClick={() => {
            soundEngine.playTap();
            onReturnToMenu();
          }}
          className="w-full min-h-[48px] px-6 py-2.5 bg-surface-container-low text-on-surface border-2 border-dark-ink rounded-md shadow-[0_3px_0_#302D26] active:translate-y-[2px] inline-flex items-center justify-center gap-2 font-label text-label-md uppercase cursor-pointer"
        >
          <span>Return to Menu</span>
        </button>
      </footer>
    </div>
  );
};
