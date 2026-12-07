import React, { useEffect, useRef, useState } from 'react';
import { motion } from 'motion/react';
import { ComicCardBackSvg, ComicRoleCardArt } from '../components/ComicArt';
import { IndieShell } from '../components/IndieUI';
import { PlayerAvatar } from '../components/PlayerAvatar';
import { getRoleColorClasses } from '../constants/assets';
import { Player, RoleConfig, RoundModifier, RoundPlayerAssignment } from '../types/game';
import { soundEngine } from '../utils/audio';
import { getInformantClue } from '../utils/gameLogic';

interface SecretRoleRevealScreenProps {
  players: Player[];
  roles: RoleConfig[];
  assignments: Record<string, RoundPlayerAssignment>;
  currentRound: number;
  roundModifier?: RoundModifier | null;
  animationsEnabled: boolean;
  onCompleteReveal: () => void;
}

export const SecretRoleRevealScreen: React.FC<SecretRoleRevealScreenProps> = ({
  players,
  roles,
  assignments,
  currentRound,
  roundModifier,
  animationsEnabled,
  onCompleteReveal,
}) => {
  const [currentIdx, setCurrentIdx] = useState(0);
  const [identityConfirmed, setIdentityConfirmed] = useState(false);
  const [hasPeeked, setHasPeeked] = useState(false);
  const [dragging, setDragging] = useState(false);
  const [holding, setHolding] = useState(false);
  const [dragY, setDragY] = useState(0);
  const [underlayVisible, setUnderlayVisible] = useState(false);
  const [showModifierBanner, setShowModifierBanner] = useState(Boolean(roundModifier));

  useEffect(() => {
    setShowModifierBanner(Boolean(roundModifier));
    if (!roundModifier) return;
    const t = window.setTimeout(() => setShowModifierBanner(false), 3500);
    return () => window.clearTimeout(t);
  }, [roundModifier, currentRound]);

  const startYRef = useRef(0);
  const hideTimerRef = useRef<number | null>(null);
  const holdTimerRef = useRef<number | null>(null);

  const MAX_PULL_Y = -435;
  const HOLD_PEEK_Y = -415;

  const player = players[currentIdx] ?? players[0];
  const assignment = assignments[player.id];
  const roleConfig =
    roles.find((r) => r.id === assignment?.initialRoleId) ?? roles[0];
  const roleColor = getRoleColorClasses(assignment?.initialRoleColor ?? 'mustard');

  const isLastPlayer = currentIdx >= players.length - 1;

  // Informant active ability: rich clue for this round
  const informantClue = getInformantClue(player.id, players, assignments);

  useEffect(() => {
    return () => {
      if (hideTimerRef.current !== null) window.clearTimeout(hideTimerRef.current);
      if (holdTimerRef.current !== null) window.clearTimeout(holdTimerRef.current);
    };
  }, []);

  const markPeeked = () => {
    setHasPeeked((prev) => {
      if (!prev) {
        soundEngine.playCardPeek();
      }
      return true;
    });
  };

  const startPeek = (clientY: number) => {
    if (!identityConfirmed) return;
    if (hideTimerRef.current !== null) {
      window.clearTimeout(hideTimerRef.current);
      hideTimerRef.current = null;
    }
    soundEngine.playPaperRustle();
    setDragging(true);
    setHolding(false);
    setUnderlayVisible(true);
    startYRef.current = clientY;

    // Also allow press-and-hold peek for desktop/touch users who hold instead of dragging
    if (holdTimerRef.current !== null) window.clearTimeout(holdTimerRef.current);
    holdTimerRef.current = window.setTimeout(() => {
      setHolding(true);
      setDragY((curr) => (curr > HOLD_PEEK_Y ? HOLD_PEEK_Y : curr));
      markPeeked();
    }, 200);
  };

  const movePeek = (clientY: number) => {
    if (!dragging) return;
    const rawDelta = clientY - startYRef.current;
    // Amplify upward travel (1.35x) so a comfortable swipe clears the entire role illustration
    const amplifiedDelta = rawDelta < 0 ? rawDelta * 1.35 : 0;
    const delta = Math.min(0, Math.max(MAX_PULL_Y, amplifiedDelta));
    if (rawDelta < -14 && holdTimerRef.current !== null) {
      window.clearTimeout(holdTimerRef.current);
      holdTimerRef.current = null;
      setHolding(false);
    }
    setDragY(delta);
    if (delta < -90) {
      markPeeked();
    }
  };

  const endPeek = () => {
    if (!dragging) return;
    if (holdTimerRef.current !== null) {
      window.clearTimeout(holdTimerRef.current);
      holdTimerRef.current = null;
    }
    setDragging(false);
    setHolding(false);
    setDragY(0);
    hideTimerRef.current = window.setTimeout(() => {
      setUnderlayVisible(false);
    }, 360);
  };

  const handleKeyDown = (e: React.KeyboardEvent) => {
    if (!identityConfirmed) return;
    if (e.key === ' ' || e.key === 'Enter' || e.key === 'ArrowUp') {
      e.preventDefault();
      if (hideTimerRef.current !== null) {
        window.clearTimeout(hideTimerRef.current);
        hideTimerRef.current = null;
      }
      setUnderlayVisible(true);
      setHolding(true);
      setDragY(HOLD_PEEK_Y);
      markPeeked();
    }
  };

  const handleKeyUp = (e: React.KeyboardEvent) => {
    if (e.key === ' ' || e.key === 'Enter' || e.key === 'ArrowUp') {
      e.preventDefault();
      setHolding(false);
      setDragY(0);
      hideTimerRef.current = window.setTimeout(() => {
        setUnderlayVisible(false);
      }, 360);
    }
  };

  const handleNext = () => {
    if (!hasPeeked) return;
    soundEngine.playNextPlayer();
    if (isLastPlayer) {
      onCompleteReveal();
      return;
    }
    setDragY(0);
    setDragging(false);
    setHolding(false);
    setUnderlayVisible(false);
    setHasPeeked(false);
    setIdentityConfirmed(false);
    setCurrentIdx((prev) => prev + 1);
  };

  let rolePointsCopy = `${assignment?.initialRolePoints.toLocaleString() ?? 500} pts if Police catches Kallan`;
  if (assignment?.initialRoleType === 'kallan') {
    if (roleConfig?.scoringMode === 'fixed') {
      rolePointsCopy = `${assignment.initialRolePoints.toLocaleString()} pts if uncaught`;
    } else if (assignment.initialRolePoints > 0) {
      rolePointsCopy = `Steals all + ${assignment.initialRolePoints.toLocaleString()} bonus if uncaught`;
    } else {
      rolePointsCopy = 'Steals all points if uncaught';
    }
  } else if (assignment?.initialRoleType === 'police') {
    rolePointsCopy = `${assignment.initialRolePoints.toLocaleString()} pts for catching Kallan`;
  }

  return (
    <IndieShell variant="sky" className="select-none">
      <div className="flex-1 flex flex-col justify-between px-page-margin py-5">
      {/* Top Progress & Pass-the-Phone Prompt */}
      <header className="text-center flex flex-col items-center gap-1.5 pt-1">
        <span className="inline-flex items-center px-3.5 py-1 rounded-full bg-tertiary text-on-tertiary border-2 border-dark-ink font-stamp text-stamp-sm uppercase tabular-nums shadow-[0_2px_0_#292820]">
          Round {currentRound} • Chit {currentIdx + 1} of {players.length}
        </span>
        {roundModifier && showModifierBanner && (
          <button
            type="button"
            onClick={() => setShowModifierBanner(false)}
            className="inline-flex items-center gap-1.5 px-3 py-0.5 rounded-lg bg-secondary text-on-secondary border-2 border-dark-ink font-label text-[11px] uppercase shadow-[0_2px_0_#292820] cursor-pointer"
          >
            <strong>{roundModifier.title}:</strong> {roundModifier.description}
          </button>
        )}
        <div className="flex items-center justify-center gap-2.5 mt-1">
          <PlayerAvatar
            avatarIndex={player.avatarIndex}
            alt={player.name}
            className="w-11 h-11 rounded-full border-[2.5px] border-dark-ink"
          />
          <h1 className="font-display text-display-lg-mobile text-on-surface">
            {player.name}
          </h1>
        </div>
        <p className="font-body text-body-md text-on-surface-variant">
          Pass the phone quietly to this player!
        </p>
      </header>

      {/* Centre: Interactive Card Stack */}
      <main className="flex-1 flex flex-col items-center justify-center my-3">
        <div className="relative w-full max-w-[310px] h-[440px]">
          {/* Underneath: Secret Role Card (springs forward when revealed) */}
          <motion.div
            animate={{
              opacity: underlayVisible ? 1 : 0,
              scale: underlayVisible ? 1 : 0.92,
            }}
            transition={{ type: 'spring', stiffness: 420, damping: 26 }}
            className={`absolute inset-0 comic-panel p-5 flex flex-col items-center justify-between text-center ${
              underlayVisible ? '' : 'pointer-events-none'
            }`}
          >
            <div className="flex flex-col items-center gap-1">
              <span
                className={`font-stamp text-stamp-sm ${roleColor.containerBg} ${roleColor.containerText} border-2 border-dark-ink px-3.5 py-0.5 rounded-sm uppercase -rotate-1 shadow-[2px_2px_0_#292820]`}
              >
                {assignment?.initialRoleType === 'custom'
                  ? 'Special Citizen'
                  : 'Secret Role'}
              </span>
            </div>

            <div className="flex flex-col items-center gap-2.5 my-auto">
              <div className="relative">
                <ComicRoleCardArt
                  roleType={assignment?.initialRoleType ?? 'citizen'}
                  className="w-36 h-36 block"
                />
                {assignment?.initialRoleType === 'custom' && assignment.initialRoleIcon && (
                  <span
                    className={`absolute -bottom-2 -right-2 w-9 h-9 rounded-full ${roleColor.bg} ${roleColor.text} border-[2.5px] border-dark-ink shadow-[2px_2px_0_#292820] flex items-center justify-center`}
                  >
                    <span className="material-symbols-outlined text-[18px]" aria-hidden="true">
                      {assignment.initialRoleIcon}
                    </span>
                  </span>
                )}
              </div>
              <h2 className="font-display text-display-lg-mobile text-on-surface">
                {assignment?.initialRoleName}
              </h2>
              <p className="font-body text-body-md text-on-surface-variant max-w-[235px]">
                {roleConfig?.description}
              </p>
              {/* Fixed-footprint tip slot so all role cards have identical height */}
              <div
                className={`w-full border-2 border-dark-ink rounded-lg px-3 py-1.5 text-[12px] font-body ${
                  informantClue
                    ? 'bg-primary-container text-on-primary-container'
                    : 'bg-surface-container text-on-surface-variant'
                }`}
              >
                {informantClue ? (
                  <>
                    <strong>Whispered Tip:</strong> {informantClue}
                  </>
                ) : assignment?.initialRoleType === 'kallan' ? (
                  <>
                    <strong>Tip:</strong> Act natural &amp; blend in!
                  </>
                ) : assignment?.initialRoleType === 'police' ? (
                  <>
                    <strong>Tip:</strong> Watch who avoids eye contact!
                  </>
                ) : (
                  <>
                    <strong>Tip:</strong> Share your suspicions carefully!
                  </>
                )}
              </div>
            </div>

            <div className="w-full py-2 px-3 bg-tertiary text-on-tertiary border-2 border-dark-ink rounded-lg font-label text-label-md tabular-nums shadow-[2px_2px_0_#292820]">
              <span>{rolePointsCopy}</span>
            </div>
          </motion.div>

          {/* On Top: Flat-Vector Split Lightning Card Back */}
          <motion.div
            role={identityConfirmed ? 'button' : undefined}
            tabIndex={identityConfirmed ? 0 : -1}
            aria-label={`Swipe up or hold to peek ${player.name}'s secret role`}
            onPointerDown={(e) => {
              if (!identityConfirmed) return;
              e.currentTarget.setPointerCapture(e.pointerId);
              startPeek(e.clientY);
            }}
            onPointerMove={(e) => movePeek(e.clientY)}
            onPointerUp={endPeek}
            onPointerCancel={endPeek}
            onKeyDown={handleKeyDown}
            onKeyUp={handleKeyUp}
            animate={{
              y: dragY,
              rotate: dragY < -10 ? Math.max(-4, dragY * 0.012) : 0,
              scale: dragging && !holding ? 1.02 : 1,
            }}
            transition={
              dragging && !holding
                ? { type: 'tween', duration: 0.04 }
                : { type: 'spring', stiffness: 420, damping: 24 }
            }
            className={`z-20 absolute inset-0 rounded-[14px] border-[3.5px] border-dark-ink bg-primary shadow-[5px_5px_0_#292820] ${
              identityConfirmed ? 'cursor-grab active:cursor-grabbing' : ''
            } touch-none overflow-hidden flex flex-col justify-between focus:outline-none focus-visible:ring-4 focus-visible:ring-tertiary`}
          >
            <ComicCardBackSvg className="w-full h-full pointer-events-none" />

            {!identityConfirmed ? (
              <div className="absolute inset-0 bg-dark-ink/80 flex flex-col items-center justify-center p-5 text-center gap-3">
                <span className="font-stamp text-stamp-sm bg-tertiary text-on-tertiary border-2 border-dark-ink px-3.5 py-1 rounded-sm uppercase shadow-[2px_2px_0_#292820] -rotate-2">
                  Privacy Lock
                </span>
                <p className="font-display text-[26px] text-white">
                  Pass to {player.name}
                </p>
                <button
                  type="button"
                  onClick={() => {
                    soundEngine.playTap();
                    setIdentityConfirmed(true);
                  }}
                  className="min-h-[48px] px-5 py-2.5 bg-tertiary text-on-tertiary comic-btn font-label text-label-md uppercase tracking-wider cursor-pointer"
                >
                  I am {player.name} • Unlock
                </button>
              </div>
            ) : (
              <div className="absolute bottom-3 left-3 right-3 bg-surface-container-low border-[3px] border-dark-ink rounded-lg py-2 px-3 flex items-center justify-center gap-2 shadow-[3px_3px_0_#292820] pointer-events-none">
                <span
                  className={`material-symbols-outlined text-[20px] text-primary ${
                    animationsEnabled ? 'animate-bounce' : ''
                  }`}
                  aria-hidden="true"
                >
                  keyboard_double_arrow_up
                </span>
                <span className="font-stamp text-stamp-sm text-on-surface uppercase tracking-wider">
                  Swipe Up or Hold to Peek!
                </span>
              </div>
            )}
          </motion.div>
        </div>
      </main>

      {/* Bottom Instructions & Next Player Button */}
      <footer className="flex flex-col gap-3 pb-1">
        <div className="text-center">
          <p className="font-title text-title-md text-on-surface">
            Lift the card to see your role.
          </p>
          <p className="font-body text-body-md text-on-surface-variant mt-0.5">
            Release to hide before passing!
          </p>
        </div>

        <button
          type="button"
          disabled={!hasPeeked}
          onClick={handleNext}
          className={`w-full min-h-[54px] px-6 py-3 inline-flex items-center justify-center gap-2 font-display text-[22px] tracking-wider ${
            hasPeeked
              ? 'bg-primary text-on-primary comic-btn cursor-pointer'
              : 'bg-surface-container-high text-on-surface-variant border-[3px] border-outline rounded-xl opacity-60 cursor-not-allowed'
          }`}
        >
          <span>
            {!hasPeeked
              ? 'Peek Card to Continue'
              : isLastPlayer
                ? 'Start Investigation!'
                : 'Next Player'}
          </span>
          <span className="material-symbols-outlined text-[22px]" aria-hidden="true">
            arrow_forward
          </span>
        </button>
      </footer>
      </div>
    </IndieShell>
  );
};
