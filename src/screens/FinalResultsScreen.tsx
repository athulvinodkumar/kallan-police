import React from 'react';
import {
  ComicConfettiBurst,
  ComicPopIn,
  ComicStampSlam,
} from '../components/ComicMotion';
import { IndieShell } from '../components/IndieUI';
import { PlayerAvatar } from '../components/PlayerAvatar';
import {
  CornerFlourishes,
  KasavuDivider,
  NilavilakkuIcon,
} from '../components/TraditionalMotifs';
import { Player, PlayerMatchStats } from '../types/game';
import { soundEngine } from '../utils/audio';

interface FinalResultsScreenProps {
  players: Player[];
  totalRounds: number;
  matchStats: Record<string, PlayerMatchStats>;
  onQuickRematch: () => void;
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
  matchStats,
  onQuickRematch,
  onPlayAgain,
  onReturnToMenu,
}) => {
  const sorted = [...players].sort((a, b) => b.totalScore - a.totalScore);
  const champion = sorted[0];
  const runnersUp = sorted.slice(1);

  const pickTopByStat = (key: keyof PlayerMatchStats): Player | null => {
    let best: Player | null = null;
    let bestVal = 0;
    for (const p of players) {
      const val = matchStats[p.id]?.[key] ?? 0;
      if (val > bestVal) {
        bestVal = val;
        best = p;
      }
    }
    return best;
  };

  const sharpestInspector = pickTopByStat('correctCatches');
  const masterOfEscape = pickTopByStat('kallanEscapes');
  const mostSuspected = pickTopByStat('timesFalselyAccused');
  const villageTitles = [
    sharpestInspector && {
      title: 'Sharpest Inspector',
      player: sharpestInspector.name,
      detail: `${matchStats[sharpestInspector.id]?.correctCatches} caught`,
    },
    masterOfEscape && {
      title: 'Master of Escape',
      player: masterOfEscape.name,
      detail: `${matchStats[masterOfEscape.id]?.kallanEscapes} escapes`,
    },
    mostSuspected && {
      title: 'Most Suspected',
      player: mostSuspected.name,
      detail: `${matchStats[mostSuspected.id]?.timesFalselyAccused}× accused`,
    },
  ].filter(Boolean) as { title: string; player: string; detail: string }[];

  return (
    <IndieShell variant="sky">
      <ComicConfettiBurst count={26} />
      <div className="flex-1 flex flex-col justify-between px-page-margin py-6">
        {/* Header */}
        <header className="text-center flex flex-col items-center gap-1.5 pt-1">
          <ComicStampSlam
            rotate={-2}
            className="font-stamp text-stamp-sm bg-tertiary text-on-tertiary border-[2.5px] border-dark-ink px-3.5 py-1 rounded-sm uppercase tabular-nums shadow-[3px_3px_0_#292820]"
          >
            {totalRounds} {totalRounds === 1 ? 'Round' : 'Rounds'} Complete!
          </ComicStampSlam>
          <ComicPopIn delay={0.06}>
            <h1 className="font-display text-display-lg-mobile text-on-surface mt-1">
              Final Standings
            </h1>
          </ComicPopIn>
          <KasavuDivider className="max-w-[200px]" />
        </header>

        {/* Grand Champion Card & Standings */}
        <main className="flex-1 flex flex-col gap-3.5 my-4">
          {champion && (
            <ComicPopIn delay={0.12} className="relative bg-primary text-on-primary border-[3.5px] border-dark-ink rounded-[14px] p-5 shadow-[5px_5px_0_#292820] flex flex-col items-center text-center gap-2">
              <CornerFlourishes />
              <div className="relative">
                <PlayerAvatar
                  avatarIndex={champion.avatarIndex}
                  alt={`Champion ${champion.name}`}
                  className="w-20 h-20 rounded-full border-[3px] border-white"
                />
                <span className="absolute -bottom-1 -right-1 w-8 h-8 rounded-full bg-tertiary border-2 border-dark-ink flex items-center justify-center">
                  <NilavilakkuIcon className="w-5 h-5" />
                </span>
              </div>
              <span className="font-stamp text-stamp-sm uppercase text-tertiary-container mt-1">
                Village Champion!
              </span>
              <h2 className="font-display text-[26px] text-white">
                {champion.name}
              </h2>
              <span className="font-title text-title-lg bg-tertiary text-on-tertiary border-2 border-dark-ink px-4 py-1 rounded-full tabular-nums shadow-[0_2px_0_#292820]">
                {champion.totalScore.toLocaleString()} Points
              </span>
            </ComicPopIn>
          )}

          {/* Runner-up Standings */}
          {runnersUp.length > 0 && (
            <section className="comic-panel px-4 py-1.5">
              {runnersUp.map((player, idx) => (
                <div
                  key={player.id}
                  className="comic-divider-row py-2.5 flex items-center justify-between gap-2"
                >
                  <div className="flex items-center gap-2.5 min-w-0">
                    <span className="font-stamp text-stamp-sm w-7 text-center text-on-surface-variant tabular-nums shrink-0">
                      {formatOrdinal(idx + 2)}
                    </span>
                    <PlayerAvatar
                      avatarIndex={player.avatarIndex}
                      alt={player.name}
                      className="w-9 h-9 rounded-full border-2 border-dark-ink"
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
          )}

          {/* Village Honours */}
          {villageTitles.length > 0 && (
            <section className="comic-panel-sm p-3.5 flex flex-col gap-2">
              <span className="font-stamp text-stamp-sm text-on-surface-variant uppercase">
                Village Honours
              </span>
              <div className="grid grid-cols-1 gap-1.5">
                {villageTitles.map((item) => (
                  <div
                    key={item.title}
                    className="comic-divider-row pb-1.5 flex items-center justify-between gap-2 text-body-md"
                  >
                    <span className="font-title text-title-md text-on-surface">
                      {item.title}
                    </span>
                    <span className="font-label text-label-sm text-on-surface-variant tabular-nums">
                      {item.player} ({item.detail})
                    </span>
                  </div>
                ))}
              </div>
            </section>
          )}
        </main>

        {/* Bottom Actions */}
        <footer className="flex flex-col gap-2.5 pb-1">
          <button
            type="button"
            onClick={() => {
              soundEngine.playTap();
              onQuickRematch();
            }}
            className="w-full min-h-[54px] px-6 py-3 bg-primary text-on-primary comic-btn inline-flex items-center justify-center gap-2 font-display text-[20px] tracking-wider cursor-pointer"
          >
            <span className="material-symbols-outlined text-[22px]" aria-hidden="true">
              replay
            </span>
            <span>Quick Rematch (Same Players)</span>
          </button>
          <div className="grid grid-cols-2 gap-2.5">
            <button
              type="button"
              onClick={() => {
                soundEngine.playTap();
                onPlayAgain();
              }}
              className="min-h-[48px] px-3 py-2.5 bg-surface-container-low text-on-surface comic-btn inline-flex items-center justify-center gap-1.5 font-label text-label-md uppercase cursor-pointer"
            >
              <span>Edit Players</span>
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
