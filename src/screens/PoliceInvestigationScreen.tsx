import React, { useEffect, useRef, useState } from 'react';
import { motion } from 'motion/react';
import {
  ComicStaggerContainer,
  comicStaggerItemVariants,
} from '../components/ComicMotion';
import { IndieShell } from '../components/IndieUI';
import { PlayerAvatar } from '../components/PlayerAvatar';
import {
  BrassSandglassIcon,
  PoliceCrestIcon,
  QuickMuteButton,
} from '../components/TraditionalMotifs';
import { Player, RoundModifier, RoundPlayerAssignment } from '../types/game';
import { soundEngine } from '../utils/audio';

interface PoliceInvestigationScreenProps {
  activePolice: Player;
  suspects: Player[];
  roundModifier?: RoundModifier | null;
  assignments: Record<string, RoundPlayerAssignment>;
  timerSeconds: number;
  animationsEnabled: boolean;
  musicEnabled: boolean;
  onToggleMusic: () => void;
  onAccuse: (suspectId: string, elapsedSeconds: number) => void;
  onTimeout: (elapsedSeconds: number) => void;
}

export const PoliceInvestigationScreen: React.FC<PoliceInvestigationScreenProps> = ({
  activePolice,
  suspects,
  roundModifier,
  timerSeconds,
  animationsEnabled,
  musicEnabled,
  onToggleMusic,
  onAccuse,
  onTimeout,
}) => {
  const [selectedSuspectId, setSelectedSuspectId] = useState<string | null>(null);
  const [showModifierBanner, setShowModifierBanner] = useState(Boolean(roundModifier));
  const [secsLeft, setSecsLeft] = useState(timerSeconds);

  useEffect(() => {
    setShowModifierBanner(Boolean(roundModifier));
    if (!roundModifier) return;
    const t = window.setTimeout(() => setShowModifierBanner(false), 3500);
    return () => window.clearTimeout(t);
  }, [roundModifier]);
  const [paused, setPaused] = useState(false);
  const timedOutRef = useRef(false);

  const selectedSuspect = suspects.find((s) => s.id === selectedSuspectId) ?? null;

  useEffect(() => {
    setSecsLeft(timerSeconds);
    setSelectedSuspectId(null);
    setPaused(false);
    timedOutRef.current = false;
  }, [activePolice.id, timerSeconds]);

  useEffect(() => {
    if (paused) return;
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
  }, [activePolice.id, timerSeconds, paused, onTimeout]);

  const isUrgent = secsLeft <= 10;

  useEffect(() => {
    soundEngine.setMood(isUrgent ? 'INVESTIGATION_URGENT' : 'INVESTIGATION');
  }, [isUrgent]);

  const formattedTime = `00:${String(secsLeft).padStart(2, '0')}`;
  const isOddSuspectCount = suspects.length % 2 === 1;

  return (
    <IndieShell variant="sky">
      {/* Header: Heading + Active Police + Countdown Timer */}
      <header className="px-page-margin pt-4 pb-3 border-b-[3px] border-dark-ink bg-surface-container-low/90 flex items-center justify-between gap-2.5">
        <div className="min-w-0">
          <span className="font-stamp text-stamp-sm text-on-surface-variant uppercase block truncate">
            Police • {activePolice.name}
          </span>
          <h1 className="font-headline text-headline-lg-mobile text-on-surface leading-none mt-1">
            Find the Kallan!
          </h1>
        </div>

        <div className="flex items-center gap-2 shrink-0">
          <QuickMuteButton musicEnabled={musicEnabled} onToggle={onToggleMusic} />
          <button
            type="button"
            onClick={() => {
              soundEngine.playTap();
              setPaused((prev) => !prev);
            }}
            aria-label={paused ? 'Resume timer' : 'Pause timer for discussion'}
            title={paused ? 'Resume' : 'Pause to debate'}
            className={`w-10 h-10 shrink-0 comic-btn inline-flex items-center justify-center cursor-pointer ${
              paused ? 'bg-tertiary text-on-tertiary' : 'bg-surface-container-low text-on-surface'
            }`}
          >
            <span className="material-symbols-outlined text-[20px]" aria-hidden="true">
              {paused ? 'play_arrow' : 'pause'}
            </span>
          </button>
          <div
            className={`px-3 py-2 rounded-2xl border-[2.5px] border-dark-ink shadow-[0_3px_0_#292820] flex items-center gap-1.5 transition-colors ${
              paused
                ? 'bg-surface-container text-on-surface-variant'
                : isUrgent
                  ? `bg-secondary text-on-secondary ${animationsEnabled ? 'animate-pulse' : ''}`
                  : 'bg-tertiary text-on-tertiary'
            }`}
          >
            <BrassSandglassIcon className="w-5 h-5 shrink-0" />
            <span className="font-title text-title-lg tabular-nums">
              {paused ? 'PAUSED' : formattedTime}
            </span>
          </div>
        </div>
      </header>

      {/* Main Investigation Area */}
      <main className="flex-1 px-page-margin py-4 pb-36 flex flex-col gap-4">
        {/* Police Banner */}
        <section className="bg-primary text-on-primary border-[3px] border-dark-ink rounded-[22px] p-3.5 shadow-[0_5px_0_#292820] flex items-center gap-3">
          <div className="relative shrink-0">
            <PlayerAvatar
              avatarIndex={activePolice.avatarIndex}
              alt={`Police Officer ${activePolice.name}`}
              className="w-14 h-14 rounded-full border-[2.5px] border-white"
            />
            <span className="absolute -bottom-1 -right-1 w-6 h-6 rounded-full bg-tertiary border-2 border-dark-ink flex items-center justify-center">
              <PoliceCrestIcon className="w-4 h-4 text-dark-ink" />
            </span>
          </div>
          <div>
            <span className="font-stamp text-stamp-sm uppercase opacity-95 block">
              Inspector {activePolice.name}
            </span>
            <p className="font-body text-body-md text-white mt-0.5">
              {roundModifier?.id === 'silent_round'
                ? 'Silent Round: No talking! Watch their expressions.'
                : 'Watch their faces closely and tap the Kallan!'}
            </p>
          </div>
        </section>

        {/* Active Round Modifier Banner (auto-dismisses after 3.5s) */}
        {roundModifier && showModifierBanner && (
          <button
            type="button"
            onClick={() => setShowModifierBanner(false)}
            className="bg-tertiary text-on-tertiary border-[2.5px] border-dark-ink rounded-2xl px-3.5 py-2 shadow-[0_3px_0_#292820] flex items-center justify-between gap-2 text-left cursor-pointer"
          >
            <div className="min-w-0">
              <span className="font-stamp text-[11px] uppercase block leading-tight">
                Twist: {roundModifier.title}
              </span>
              <span className="font-body text-[12px] block leading-tight">
                {roundModifier.description}
              </span>
            </div>
            <span className="font-stamp text-[10px] bg-secondary text-white border-2 border-dark-ink px-2 py-0.5 rounded-sm shrink-0">
              {roundModifier.badge}
            </span>
          </button>
        )}

        {/* Two-Column Suspect Grid */}
        <ComicStaggerContainer className="grid grid-cols-2 gap-3">
          {suspects.map((suspect, idx) => {
            const isSelected = selectedSuspectId === suspect.id;
            const isSpanTwo = isOddSuspectCount && idx === suspects.length - 1;

            return (
              <motion.button
                key={suspect.id}
                type="button"
                variants={comicStaggerItemVariants}
                whileTap={{ scale: 0.95 }}
                onClick={() => {
                  soundEngine.playPlayerSelect();
                  setSelectedSuspectId(suspect.id);
                }}
                aria-pressed={isSelected}
                className={`relative p-3 cursor-pointer ${
                  isSelected
                    ? 'bg-tertiary-container border-[3.5px] border-dark-ink rounded-[14px] ring-4 ring-tertiary/70 shadow-[5px_5px_0_#292820]'
                    : 'comic-panel hover:bg-surface'
                } ${
                  isSpanTwo
                    ? 'col-span-2 flex items-center justify-center gap-3 min-h-[84px]'
                    : 'flex flex-col items-center text-center gap-2 min-h-[136px]'
                }`}
              >
                {isSelected && (
                  <motion.span
                    initial={{ scale: 1.8, rotate: -12, opacity: 0 }}
                    animate={{ scale: 1, rotate: -6, opacity: 1 }}
                    transition={{ type: 'spring', stiffness: 500, damping: 20 }}
                    className="absolute -top-2.5 -right-2 bg-secondary text-white border-2 border-dark-ink px-2 py-0.5 rounded-sm font-stamp text-[11px] shadow-[2px_2px_0_#292820]"
                  >
                    SUSPECT!
                  </motion.span>
                )}
                <PlayerAvatar
                  avatarIndex={suspect.avatarIndex}
                  alt={suspect.name}
                  className={`${
                    isSpanTwo ? 'w-14 h-14' : 'w-16 h-16'
                  } rounded-full border-[2.5px] border-dark-ink`}
                />
                <div className={isSpanTwo ? 'text-left' : ''}>
                  <span className="font-title text-title-md text-on-surface block">
                    {suspect.name}
                  </span>
                  <span
                    className={`font-label text-label-sm ${
                      isSelected ? 'text-secondary font-extrabold' : 'text-on-surface-variant'
                    }`}
                  >
                    {isSelected ? 'ACCUSED!' : 'Tap to suspect'}
                  </span>
                </div>
              </motion.button>
            );
          })}
        </ComicStaggerContainer>
      </main>

      {/* Bottom Confirmation Panel */}
      {selectedSuspect && (
        <footer className="fixed bottom-0 left-1/2 -translate-x-1/2 w-full max-w-[430px] bg-surface-container-low border-t-[3px] border-dark-ink px-page-margin py-4 z-30 shadow-[0_-6px_16px_rgba(59,35,20,0.2)] animate-surface-enter">
          <div className="flex items-center justify-between gap-2 mb-3">
            <div>
              <span className="font-stamp text-stamp-sm text-secondary uppercase block">
                Final Accusation
              </span>
              <p className="font-title text-title-md text-on-surface">
                Accuse <strong>{selectedSuspect.name}</strong> as the Kallan?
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
              className="min-h-[48px] bg-surface text-on-surface comic-btn font-label text-label-lg uppercase cursor-pointer"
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
              className="min-h-[48px] bg-secondary text-on-secondary comic-btn font-label text-label-lg uppercase cursor-pointer"
            >
              Accuse!
            </button>
          </div>
        </footer>
      )}
    </IndieShell>
  );
};
