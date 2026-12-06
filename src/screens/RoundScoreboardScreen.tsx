import React, { useState } from 'react';
import { PlayerAvatar } from '../components/PlayerAvatar';
import { Player, RoundHistoryEntry } from '../types/game';
import { soundEngine } from '../utils/audio';

interface RoundScoreboardScreenProps {
  players: Player[];
  currentRound: number;
  totalRounds: number;
  history: RoundHistoryEntry[];
  onNextAction: () => void;
}

export const RoundScoreboardScreen: React.FC<RoundScoreboardScreenProps> = ({
  players,
  currentRound,
  totalRounds,
  history,
  onNextAction,
}) => {
  const [historyExpanded, setHistoryExpanded] = useState(false);

  const sortedPlayers = [...players].sort((a, b) => b.totalScore - a.totalScore);
  const roundsLeft = Math.max(0, totalRounds - currentRound);
  const isFinalRound = currentRound >= totalRounds;

  return (
    <div className="min-h-screen w-full max-w-[430px] mx-auto bg-surface flex flex-col relative border-x border-outline-variant">
      {/* Header */}
      <header className="px-page-margin pt-5 pb-3 border-b border-outline-variant flex items-center justify-between">
        <div>
          <span className="font-stamp text-stamp-sm text-on-surface-variant uppercase block tabular-nums">
            Round {currentRound} of {totalRounds}
          </span>
          <h1 className="font-headline text-headline-lg-mobile text-on-surface uppercase leading-none mt-0.5">
            Scoreboard
          </h1>
        </div>
        <span className="bg-tertiary-container text-on-tertiary-container border-2 border-dark-ink rounded-full px-3 py-1 font-label text-label-md tabular-nums whitespace-nowrap">
          {roundsLeft === 0
            ? 'Match Complete'
            : `${roundsLeft} ${roundsLeft === 1 ? 'Round' : 'Rounds'} Left`}
        </span>
      </header>

      {/* Vertically Stacked Player Cards */}
      <main className="flex-1 overflow-y-auto px-page-margin py-4 pb-28 flex flex-col gap-3">
        {sortedPlayers.map((player, idx) => {
          const isLeader = idx === 0;
          return (
            <article
              key={player.id}
              className={`border-2 border-dark-ink rounded-lg p-3 flex items-center justify-between gap-3 ${
                isLeader
                  ? 'bg-tertiary-container shadow-[0_3px_0_#302D26]'
                  : 'bg-surface-container-low shadow-[0_2px_0_#302D26]'
              }`}
            >
              <div className="flex items-center gap-3 min-w-0">
                <span
                  className={`font-stamp text-stamp-md border-dark-ink w-8 h-8 rounded-sm flex items-center justify-center shrink-0 tabular-nums ${
                    isLeader
                      ? 'bg-tertiary text-on-tertiary border-2'
                      : 'bg-surface border text-on-surface'
                  }`}
                >
                  #{idx + 1}
                </span>
                <PlayerAvatar
                  avatarIndex={player.avatarIndex}
                  alt={player.name}
                  className="w-11 h-11 rounded-full border-2 border-dark-ink"
                />
                <div className="min-w-0">
                  <div className="flex items-center gap-1.5">
                    <h2
                      className={`font-title text-title-md truncate ${
                        isLeader ? 'text-on-tertiary-container' : 'text-on-surface'
                      }`}
                    >
                      {player.name}
                    </h2>
                    {isLeader && (
                      <span className="font-stamp text-stamp-sm bg-surface-container-low text-on-surface border border-dark-ink px-1.5 py-0.5 rounded-sm uppercase shrink-0">
                        Leader
                      </span>
                    )}
                  </div>
                  <span
                    className={`font-label text-label-sm tabular-nums block ${
                      isLeader
                        ? 'text-on-tertiary-container'
                        : 'text-on-surface-variant'
                    }`}
                  >
                    {player.lastRoundNote || '+0 pts this round'}
                  </span>
                </div>
              </div>
              <span
                className={`font-headline text-headline-sm tabular-nums shrink-0 ${
                  isLeader ? 'text-on-tertiary-container' : 'text-on-surface'
                }`}
              >
                {player.totalScore.toLocaleString()}
              </span>
            </article>
          );
        })}

        {/* Expandable Round History */}
        <section className="bg-surface-container-low border-2 border-dark-ink rounded-lg shadow-[0_2px_0_#302D26] overflow-hidden mt-1">
          <button
            type="button"
            onClick={() => {
              soundEngine.playTap();
              setHistoryExpanded((prev) => !prev);
            }}
            aria-expanded={historyExpanded}
            className="w-full min-h-[48px] px-4 py-3 flex items-center justify-between text-left cursor-pointer"
          >
            <span className="font-title text-title-md text-on-surface">
              Round History
            </span>
            <span
              className="material-symbols-outlined text-[22px] transition-transform duration-200"
              style={{ transform: historyExpanded ? 'rotate(180deg)' : 'rotate(0deg)' }}
              aria-hidden="true"
            >
              expand_more
            </span>
          </button>

          {historyExpanded && (
            <div className="border-t border-outline-variant p-3.5 flex flex-col gap-2 bg-surface">
              {history.length === 0 ? (
                <p className="font-body text-body-md text-on-surface-variant">
                  No rounds completed yet.
                </p>
              ) : (
                history.map((entry) => (
                  <div
                    key={entry.roundNumber}
                    className="flex items-center justify-between gap-2 text-body-md"
                  >
                    <span className="font-body text-body-md text-on-surface">
                      <strong>Round {entry.roundNumber}:</strong> {entry.summaryText}
                    </span>
                    <span className="font-label text-label-sm text-on-surface-variant tabular-nums shrink-0">
                      {entry.durationSeconds}s
                    </span>
                  </div>
                ))
              )}
            </div>
          )}
        </section>
      </main>

      {/* Bottom Fixed Action */}
      <footer className="fixed bottom-0 left-1/2 -translate-x-1/2 w-full max-w-[430px] bg-surface border-t-2 border-dark-ink px-page-margin py-3.5 z-20 flex gap-3">
        <button
          type="button"
          onClick={() => {
            soundEngine.playTap();
            onNextAction();
          }}
          className="flex-1 min-h-[52px] px-5 py-3 bg-primary text-on-primary border-2 border-dark-ink rounded-md shadow-[0_4px_0_#302D26] active:translate-y-[2px] inline-flex items-center justify-center gap-2 font-label text-label-lg uppercase tracking-wider cursor-pointer"
        >
          <span>
            {isFinalRound ? 'View Final Results' : `Start Round ${currentRound + 1}`}
          </span>
          <span className="material-symbols-outlined text-[20px]" aria-hidden="true">
            arrow_forward
          </span>
        </button>
      </footer>
    </div>
  );
};
