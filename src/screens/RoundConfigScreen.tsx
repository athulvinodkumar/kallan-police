import React from 'react';
import { soundEngine } from '../utils/audio';

interface RoundConfigScreenProps {
  totalRounds: number;
  timerSeconds: number;
  onUpdateRounds: (rounds: number) => void;
  onUpdateTimer: (seconds: number) => void;
  onBack: () => void;
  onStartMatch: () => void;
}

const TIMER_OPTIONS = [30, 45, 60];

export const RoundConfigScreen: React.FC<RoundConfigScreenProps> = ({
  totalRounds,
  timerSeconds,
  onUpdateRounds,
  onUpdateTimer,
  onBack,
  onStartMatch,
}) => {
  const estimatedMinutes = Math.max(2, Math.round(totalRounds * 2.4));

  return (
    <div className="min-h-screen w-full max-w-[430px] mx-auto bg-surface flex flex-col justify-between relative border-x border-outline-variant">
      {/* Header */}
      <header className="px-page-margin pt-5 pb-3 flex items-center gap-3 border-b border-outline-variant">
        <button
          type="button"
          onClick={() => {
            soundEngine.playTap();
            onBack();
          }}
          aria-label="Back to Player Setup"
          className="w-11 h-11 shrink-0 bg-surface-container-low text-on-surface border-2 border-dark-ink rounded-DEFAULT shadow-[0_2px_0_#302D26] active:translate-y-[1px] active:shadow-none inline-flex items-center justify-center cursor-pointer"
        >
          <span className="material-symbols-outlined text-[22px]" aria-hidden="true">
            arrow_back
          </span>
        </button>
        <div>
          <h1 className="font-headline text-headline-lg-mobile text-on-surface uppercase leading-none">
            Match Rules
          </h1>
          <p className="font-body text-body-md text-on-surface-variant mt-0.5">
            Rounds &amp; investigation timer
          </p>
        </div>
      </header>

      {/* Main Configuration */}
      <main className="flex-1 px-page-margin py-6 flex flex-col gap-5">
        {/* Number of Rounds */}
        <section className="bg-surface-container-low border-2 border-dark-ink rounded-xl p-5 shadow-[0_4px_0_#302D26] text-center">
          <span className="font-stamp text-stamp-sm bg-tertiary-container text-on-tertiary-container border border-dark-ink px-2.5 py-0.5 rounded-sm uppercase inline-block mb-3">
            Number of Rounds
          </span>
          <div className="flex items-center justify-center gap-6 my-2">
            <button
              type="button"
              onClick={() => {
                if (totalRounds > 1) {
                  soundEngine.playTap();
                  onUpdateRounds(totalRounds - 1);
                }
              }}
              disabled={totalRounds <= 1}
              aria-label="Decrease rounds"
              className="w-14 h-14 bg-surface border-2 border-dark-ink rounded-md shadow-[0_3px_0_#302D26] active:translate-y-[2px] disabled:opacity-45 flex items-center justify-center cursor-pointer"
            >
              <span className="material-symbols-outlined text-[26px]" aria-hidden="true">
                remove
              </span>
            </button>
            <span className="font-display text-display-lg-mobile text-on-surface w-16 text-center tabular-nums">
              {totalRounds}
            </span>
            <button
              type="button"
              onClick={() => {
                if (totalRounds < 15) {
                  soundEngine.playTap();
                  onUpdateRounds(totalRounds + 1);
                }
              }}
              disabled={totalRounds >= 15}
              aria-label="Increase rounds"
              className="w-14 h-14 bg-tertiary text-on-tertiary border-2 border-dark-ink rounded-md shadow-[0_3px_0_#302D26] active:translate-y-[2px] disabled:opacity-45 flex items-center justify-center cursor-pointer"
            >
              <span className="material-symbols-outlined text-[26px]" aria-hidden="true">
                add
              </span>
            </button>
          </div>
          <p className="font-body text-body-md text-on-surface-variant mt-2 tabular-nums">
            Estimated match time: ~{estimatedMinutes} mins
          </p>
        </section>

        {/* Investigation Timer */}
        <section className="bg-surface-container-low border-2 border-dark-ink rounded-xl p-5 shadow-[0_4px_0_#302D26]">
          <div className="flex items-center justify-between mb-3">
            <div>
              <h2 className="font-title text-title-lg text-on-surface">Investigation Timer</h2>
              <p className="font-body text-body-md text-on-surface-variant">
                Seconds per Police turn
              </p>
            </div>
            <span className="font-headline text-headline-md text-on-surface tabular-nums">
              {timerSeconds}s
            </span>
          </div>
          <div className="grid grid-cols-3 gap-2.5">
            {TIMER_OPTIONS.map((sec) => {
              const selected = timerSeconds === sec;
              return (
                <button
                  key={sec}
                  type="button"
                  onClick={() => {
                    soundEngine.playTap();
                    onUpdateTimer(sec);
                  }}
                  aria-pressed={selected}
                  className={`min-h-[44px] border-2 border-dark-ink rounded-md font-label text-label-lg tabular-nums transition-colors cursor-pointer ${
                    selected
                      ? 'bg-primary text-on-primary'
                      : 'bg-surface text-on-surface'
                  }`}
                >
                  {sec}s
                </button>
              );
            })}
          </div>
        </section>

        {/* Scoring Rule Summary */}
        <section className="bg-surface-container border-2 border-dark-ink rounded-lg p-4 flex items-start gap-3">
          <span className="material-symbols-outlined text-[22px] text-on-surface shrink-0 mt-0.5" aria-hidden="true">
            info
          </span>
          <p className="font-body text-body-md text-on-surface-variant">
            If the Police guesses wrong or the timer expires, the Police badge transfers to the
            accused player and the chase continues.
          </p>
        </section>
      </main>

      {/* Bottom Action */}
      <footer className="px-page-margin py-4 border-t-2 border-dark-ink bg-surface">
        <button
          type="button"
          onClick={() => {
            soundEngine.playTap();
            onStartMatch();
          }}
          className="w-full min-h-[52px] px-6 py-3 bg-primary text-on-primary border-2 border-dark-ink rounded-md shadow-[0_4px_0_#302D26] active:translate-y-[2px] active:shadow-[0_2px_0_#302D26] inline-flex items-center justify-center gap-2 font-label text-label-lg uppercase tracking-wider cursor-pointer"
        >
          <span>Start Round 1</span>
          <span className="material-symbols-outlined text-[20px]" aria-hidden="true">
            playing_cards
          </span>
        </button>
      </footer>
    </div>
  );
};
