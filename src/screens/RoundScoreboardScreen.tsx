import React, { useState } from 'react';
import { motion } from 'motion/react';
import {
  ComicStaggerContainer,
  comicStaggerItemVariants,
} from '../components/ComicMotion';
import { IndieShell } from '../components/IndieUI';
import { PlayerAvatar } from '../components/PlayerAvatar';
import { CornerFlourishes, QuickMuteButton } from '../components/TraditionalMotifs';
import { Player, RoundHistoryEntry } from '../types/game';
import { soundEngine } from '../utils/audio';

interface RoundScoreboardScreenProps {
  players: Player[];
  currentRound: number;
  totalRounds: number;
  history: RoundHistoryEntry[];
  musicEnabled: boolean;
  onToggleMusic: () => void;
  onNextAction: () => void;
}

export const RoundScoreboardScreen: React.FC<RoundScoreboardScreenProps> = ({
  players,
  currentRound,
  totalRounds,
  history,
  musicEnabled,
  onToggleMusic,
  onNextAction,
}) => {
  const [historyExpanded, setHistoryExpanded] = useState(false);

  const sortedPlayers = [...players].sort((a, b) => b.totalScore - a.totalScore);
  const roundsLeft = Math.max(0, totalRounds - currentRound);
  const isFinalRound = currentRound >= totalRounds;

  return (
    <IndieShell variant="sky">
      {/* Header */}
      <header className="px-page-margin pt-4 pb-3 border-b-[3px] border-dark-ink bg-surface-container-low/90 flex items-center justify-between gap-2">
        <div>
          <span className="font-stamp text-stamp-sm text-on-surface-variant uppercase block tabular-nums">
            Round {currentRound} of {totalRounds}
          </span>
          <h1 className="font-headline text-headline-lg-mobile text-on-surface leading-none mt-1">
            Scoreboard
          </h1>
        </div>
        <div className="flex items-center gap-2 shrink-0">
          <QuickMuteButton musicEnabled={musicEnabled} onToggle={onToggleMusic} />
          <span className="bg-tertiary text-on-tertiary border-2 border-dark-ink rounded-full px-3 py-1 font-label text-label-sm tabular-nums whitespace-nowrap shadow-[0_2px_0_#292820]">
            {roundsLeft === 0 ? 'Complete!' : `${roundsLeft} Left`}
          </span>
        </div>
      </header>

      {/* Scoreboard List */}
      <main className="flex-1 overflow-y-auto px-page-margin py-4 pb-28 flex flex-col gap-3">
        <ComicStaggerContainer className="flex flex-col gap-3">
          {sortedPlayers.map((player, idx) => {
            const isLeader = idx === 0;
            return (
              <motion.article
                key={player.id}
                variants={comicStaggerItemVariants}
                className={`p-3 flex items-center justify-between gap-3 ${
                  isLeader ? 'comic-panel bg-tertiary-container' : 'comic-panel-sm'
                }`}
              >
              <div className="flex items-center gap-3 min-w-0">
                <span
                  className={`font-stamp text-stamp-md w-8 h-8 rounded-full flex items-center justify-center shrink-0 tabular-nums border-2 border-dark-ink ${
                    isLeader
                      ? 'bg-tertiary text-on-tertiary'
                      : 'bg-surface text-on-surface-variant'
                  }`}
                >
                  #{idx + 1}
                </span>
                <PlayerAvatar
                  avatarIndex={player.avatarIndex}
                  alt={player.name}
                  className="w-11 h-11 rounded-full border-[2.5px] border-dark-ink"
                />
                <div className="min-w-0">
                  <div className="flex items-center gap-1.5">
                    <h2 className="font-title text-title-md text-on-surface truncate">
                      {player.name}
                    </h2>
                    {isLeader && (
                      <span className="font-stamp text-[10px] bg-tertiary text-on-tertiary border-2 border-dark-ink px-2 py-0.2 rounded-full uppercase shrink-0">
                        Lead
                      </span>
                    )}
                  </div>
                  <span className="font-label text-label-sm text-on-surface-variant tabular-nums block">
                    {player.lastRoundNote || '+0 pts this round'}
                  </span>
                </div>
              </div>
              <span className="font-display text-[22px] text-on-surface tabular-nums shrink-0">
                {player.totalScore.toLocaleString()}
              </span>
              </motion.article>
            );
          })}
        </ComicStaggerContainer>

        {/* Expandable Round History */}
        <section className="relative comic-panel overflow-hidden mt-1">
          <CornerFlourishes />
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
              Round Chronicle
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
            <div className="border-t-2 border-dark-ink/15 p-3.5 flex flex-col gap-2 bg-surface">
              {history.length === 0 ? (
                <p className="font-body text-body-md text-on-surface-variant">
                  No rounds completed yet.
                </p>
              ) : (
                history.map((entry) => (
                  <div
                    key={entry.roundNumber}
                    className="comic-divider-row pb-2 flex items-center justify-between gap-2 text-body-md"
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
      <footer className="fixed bottom-0 left-1/2 -translate-x-1/2 w-full max-w-[430px] bg-surface-container-low/95 border-t-[3px] border-dark-ink px-page-margin py-3.5 z-20 flex gap-3">
        <button
          type="button"
          onClick={() => {
            soundEngine.playTap();
            onNextAction();
          }}
          className="flex-1 min-h-[54px] px-5 py-3 bg-primary text-on-primary comic-btn inline-flex items-center justify-center gap-2 font-display text-[19px] tracking-wide cursor-pointer"
        >
          <span>
            {isFinalRound ? 'Final Results!' : `Start Round ${currentRound + 1}`}
          </span>
          <span className="material-symbols-outlined text-[22px]" aria-hidden="true">
            arrow_forward
          </span>
        </button>
      </footer>
    </IndieShell>
  );
};
