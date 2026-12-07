import React from 'react';
import { IndieHeader, IndieShell } from '../components/IndieUI';
import { PalmScrollIcon } from '../components/TraditionalMotifs';
import { soundEngine } from '../utils/audio';

interface RoundConfigScreenProps {
  totalRounds: number;
  timerSeconds: number;
  modifiersEnabled: boolean;
  onUpdateRounds: (rounds: number) => void;
  onUpdateTimer: (seconds: number) => void;
  onToggleModifiers: () => void;
  onBack: () => void;
  onStartMatch: () => void;
}

const TIMER_OPTIONS = [15, 30, 45, 60];

export const RoundConfigScreen: React.FC<RoundConfigScreenProps> = ({
  totalRounds,
  timerSeconds,
  modifiersEnabled,
  onUpdateRounds,
  onUpdateTimer,
  onToggleModifiers,
  onBack,
  onStartMatch,
}) => {
  const estimatedMinutes = Math.max(2, Math.round(totalRounds * 2.4));

  return (
    <IndieShell variant="sky">
      <IndieHeader
        title="Match Rules"
        subtitle="Rounds & investigation timer"
        onBack={() => {
          soundEngine.playTap();
          onBack();
        }}
        backLabel="Back to Player Setup"
      />

      <main className="flex-1 px-page-margin py-4 flex flex-col gap-4">
        {/* Number of Rounds */}
        <section className="comic-panel p-5 text-center">
          <span className="font-stamp text-stamp-sm bg-tertiary text-on-tertiary border-2 border-dark-ink px-3 py-0.5 rounded-full uppercase inline-block mb-3">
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
              className="w-12 h-12 bg-surface comic-btn disabled:opacity-45 flex items-center justify-center cursor-pointer"
            >
              <span className="material-symbols-outlined text-[24px]" aria-hidden="true">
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
              className="w-12 h-12 bg-tertiary text-on-tertiary comic-btn disabled:opacity-45 flex items-center justify-center cursor-pointer"
            >
              <span className="material-symbols-outlined text-[24px]" aria-hidden="true">
                add
              </span>
            </button>
          </div>
          <p className="font-body text-body-md text-on-surface-variant mt-2 tabular-nums">
            Estimated match time: ~{estimatedMinutes} mins
          </p>
        </section>

        {/* Investigation Timer */}
        <section className="comic-panel p-5">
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
          <div className="grid grid-cols-4 gap-2">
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
                  className={`min-h-[46px] font-label text-label-md tabular-nums cursor-pointer ${
                    selected
                      ? 'bg-primary text-on-primary comic-btn'
                      : 'bg-surface text-on-surface border-2 border-dark-ink rounded-2xl'
                  }`}
                >
                  {sec}s
                </button>
              );
            })}
          </div>
        </section>

        {/* Round Modifiers Toggle */}
        <section className="comic-panel p-4 flex items-center justify-between gap-3">
          <div>
            <div className="flex items-center gap-2">
              <h2 className="font-title text-title-md text-on-surface">Round Twist Cards</h2>
              <span className="font-stamp text-[10px] bg-tertiary text-on-tertiary border-2 border-dark-ink px-2 py-0.5 rounded-full uppercase">
                NEW
              </span>
            </div>
            <p className="font-body text-[13px] text-on-surface-variant mt-0.5">
              Random events like Double Stakes, Speed Round &amp; 2 Kallans
            </p>
          </div>
          <button
            type="button"
            onClick={() => {
              soundEngine.playTap();
              onToggleModifiers();
            }}
            aria-pressed={modifiersEnabled}
            className={`min-w-[68px] min-h-[42px] px-3 comic-btn font-label text-label-md uppercase cursor-pointer ${
              modifiersEnabled
                ? 'bg-primary text-on-primary'
                : 'bg-surface text-on-surface-variant'
            }`}
          >
            {modifiersEnabled ? 'ON' : 'OFF'}
          </button>
        </section>

        {/* Rule Summary */}
        <section className="comic-panel-sm p-4 flex items-start gap-3">
          <PalmScrollIcon className="w-5 h-5 shrink-0 mt-0.5" />
          <p className="font-body text-body-md text-on-surface-variant">
            If the Police guesses wrong or the timer expires, the Police badge passes to the
            accused player and the chase continues!
          </p>
        </section>
      </main>

      <footer className="px-page-margin py-4 border-t-[3px] border-dark-ink bg-surface-container-low">
        <button
          type="button"
          onClick={() => {
            soundEngine.playTap();
            onStartMatch();
          }}
          className="w-full min-h-[54px] px-6 py-3 bg-primary text-on-primary comic-btn inline-flex items-center justify-center gap-2 font-display text-[19px] tracking-wide cursor-pointer"
        >
          <span>Start Round 1!</span>
          <span className="material-symbols-outlined text-[22px]" aria-hidden="true">
            arrow_forward
          </span>
        </button>
      </footer>
    </IndieShell>
  );
};
