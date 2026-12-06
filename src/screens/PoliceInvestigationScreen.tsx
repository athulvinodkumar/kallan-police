import React, { useEffect, useRef, useState } from 'react';
import { PlayerAvatar } from '../components/PlayerAvatar';
import { Player, RoundPlayerAssignment } from '../types/game';
import { soundEngine } from '../utils/audio';

interface PoliceInvestigationScreenProps {
  activePolice: Player;
  suspects: Player[];
  assignments: Record<string, RoundPlayerAssignment>;
  timerSeconds: number;
  animationsEnabled: boolean;
  onAccuse: (suspectId: string, elapsedSeconds: number) => void;
  onTimeout: (elapsedSeconds: number) => void;
}

export const PoliceInvestigationScreen: React.FC<PoliceInvestigationScreenProps> = ({
  activePolice,
  suspects,
  timerSeconds,
  animationsEnabled,
  onAccuse,
  onTimeout,
}) => {
  const [selectedSuspectId, setSelectedSuspectId] = useState<string | null>(null);
  const [secsLeft, setSecsLeft] = useState(timerSeconds);
  const timedOutRef = useRef(false);

  const selectedSuspect = suspects.find((s) => s.id === selectedSuspectId) ?? null;

  useEffect(() => {
    setSecsLeft(timerSeconds);
    setSelectedSuspectId(null);
    timedOutRef.current = false;
  }, [activePolice.id, timerSeconds]);

  useEffect(() => {
    const interval = window.setInterval(() => {
      setSecsLeft((prev) => {
        if (prev <= 1) {
          window.clearInterval(interval);
          if (!timedOutRef.current) {
            timedOutRef.current = true;
            window.setTimeout(() => onTimeout(timerSeconds), 0);
          }
          return 0;
        }
        const next = prev - 1;
        soundEngine.playTick(next <= 10);
        return next;
      });
    }, 1000);

    return () => window.clearInterval(interval);
  }, [activePolice.id, timerSeconds, onTimeout]);

  const isUrgent = secsLeft <= 10;

  useEffect(() => {
    soundEngine.setMood(isUrgent ? 'INVESTIGATION_URGENT' : 'INVESTIGATION');
  }, [isUrgent]);

  const formattedTime = `00:${String(secsLeft).padStart(2, '0')}`;
  const isOddSuspectCount = suspects.length % 2 === 1;

  return (
    <div className="min-h-screen w-full max-w-[430px] mx-auto bg-surface flex flex-col justify-between relative border-x border-outline-variant">
      {/* Header: Heading + Active Police + Countdown Timer */}
      <header className="px-page-margin pt-5 pb-3 border-b-2 border-dark-ink bg-surface-container-low flex items-center justify-between gap-3">
        <div className="min-w-0">
          <span className="font-stamp text-stamp-sm text-on-surface-variant uppercase block truncate">
            Active Police: {activePolice.name}
          </span>
          <h1 className="font-headline text-headline-lg-mobile text-on-surface uppercase leading-none mt-0.5">
            Find the Kallan!
          </h1>
        </div>

        {/* Readable Countdown Timer */}
        <div
          className={`shrink-0 px-3 py-2 rounded-md border-2 border-dark-ink shadow-[0_2px_0_#302D26] flex items-center gap-1.5 transition-colors ${
            isUrgent
              ? `bg-secondary text-on-secondary ${animationsEnabled ? 'animate-pulse' : ''}`
              : 'bg-tertiary-container text-on-tertiary-container'
          }`}
        >
          <span className="material-symbols-outlined text-[20px]" aria-hidden="true">
            timer
          </span>
          <span className="font-title text-title-lg tabular-nums">{formattedTime}</span>
        </div>
      </header>

      {/* Main Investigation Area */}
      <main className="flex-1 px-page-margin py-4 pb-36 flex flex-col gap-4">
        {/* Police Character Banner */}
        <section className="bg-primary text-on-primary border-2 border-dark-ink rounded-lg p-3 shadow-[0_3px_0_#302D26] flex items-center gap-3">
          <div className="relative shrink-0">
            <PlayerAvatar
              avatarIndex={activePolice.avatarIndex}
              alt={`Police Officer ${activePolice.name}`}
              className="w-14 h-14 rounded-full border-2 border-parchment-cream"
            />
            <span className="absolute -bottom-1 -right-1 w-6 h-6 rounded-full bg-tertiary text-on-tertiary border-2 border-dark-ink flex items-center justify-center">
              <span className="material-symbols-outlined text-[14px]" aria-hidden="true">
                local_police
              </span>
            </span>
          </div>
          <div>
            <span className="font-stamp text-stamp-sm uppercase opacity-90 block">
              Inspector {activePolice.name}
            </span>
            <p className="font-body text-body-md text-on-primary">
              Find the Kallan before time runs out. Tap a suspect below!
            </p>
          </div>
        </section>

        {/* Two-Column Suspect Grid */}
        <section className="grid grid-cols-2 gap-3">
          {suspects.map((suspect, idx) => {
            const isSelected = selectedSuspectId === suspect.id;
            const isSpanTwo = isOddSuspectCount && idx === suspects.length - 1;

            return (
              <button
                key={suspect.id}
                type="button"
                onClick={() => {
                  soundEngine.playTap();
                  setSelectedSuspectId(suspect.id);
                }}
                aria-pressed={isSelected}
                className={`border-2 border-dark-ink rounded-lg p-3 shadow-[0_3px_0_#302D26] active:translate-y-[2px] transition-transform duration-press-tactile cursor-pointer ${
                  isSelected
                    ? 'bg-tertiary-container ring-2 ring-dark-ink'
                    : 'bg-surface-container-low'
                } ${
                  isSpanTwo
                    ? 'col-span-2 flex items-center justify-center gap-3 min-h-[84px]'
                    : 'flex flex-col items-center text-center gap-2 min-h-[136px]'
                }`}
              >
                <PlayerAvatar
                  avatarIndex={suspect.avatarIndex}
                  alt={suspect.name}
                  className={`${
                    isSpanTwo ? 'w-14 h-14' : 'w-16 h-16'
                  } rounded-full border-2 border-dark-ink`}
                />
                <div className={isSpanTwo ? 'text-left' : ''}>
                  <span className="font-title text-title-md text-on-surface block">
                    {suspect.name}
                  </span>
                  <span className="font-label text-label-sm text-on-surface-variant">
                    {isSelected ? 'Selected' : 'Tap to accuse'}
                  </span>
                </div>
              </button>
            );
          })}
        </section>
      </main>

      {/* Bottom Confirmation Panel (Visible when suspect selected) */}
      {selectedSuspect && (
        <footer className="fixed bottom-0 left-1/2 -translate-x-1/2 w-full max-w-[430px] bg-surface-container-low border-t-2 border-dark-ink px-page-margin py-4 z-30 shadow-[0_-4px_0_#302D26] animate-surface-enter">
          <div className="flex items-center justify-between gap-2 mb-3">
            <div>
              <span className="font-stamp text-stamp-sm text-on-surface-variant uppercase block">
                Suspect Selected
              </span>
              <p className="font-title text-title-md text-on-surface">
                Are you sure {selectedSuspect.name} is the Kallan?
              </p>
            </div>
          </div>
          <div className="grid grid-cols-2 gap-3">
            <button
              type="button"
              onClick={() => {
                soundEngine.playTap();
                setSelectedSuspectId(null);
              }}
              className="min-h-[48px] bg-surface text-on-surface border-2 border-dark-ink rounded-md shadow-[0_3px_0_#302D26] active:translate-y-[2px] font-label text-label-lg uppercase cursor-pointer"
            >
              Cancel
            </button>
            <button
              type="button"
              onClick={() => {
                soundEngine.playTap();
                const elapsed = Math.max(1, timerSeconds - secsLeft);
                onAccuse(selectedSuspect.id, elapsed);
              }}
              className="min-h-[48px] bg-secondary text-on-secondary border-2 border-dark-ink rounded-md shadow-[0_3px_0_#302D26] active:translate-y-[2px] font-label text-label-lg uppercase cursor-pointer"
            >
              Confirm
            </button>
          </div>
        </footer>
      )}
    </div>
  );
};
