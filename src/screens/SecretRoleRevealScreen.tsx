import React, { useEffect, useRef, useState } from 'react';
import { GameImage } from '../components/GameImage';
import { IndieShell } from '../components/IndieUI';
import { PlayerAvatar } from '../components/PlayerAvatar';
import { CornerFlourishes, KasavuDivider } from '../components/TraditionalMotifs';
import {
  GAME_IMAGES,
  getRoleColorClasses,
  getRoleImage,
} from '../constants/assets';
import { Player, RoleConfig, RoundPlayerAssignment } from '../types/game';
import { soundEngine } from '../utils/audio';

interface SecretRoleRevealScreenProps {
  players: Player[];
  roles: RoleConfig[];
  assignments: Record<string, RoundPlayerAssignment>;
  currentRound: number;
  animationsEnabled: boolean;
  malayalamLabels: boolean;
  onCompleteReveal: () => void;
}

export const SecretRoleRevealScreen: React.FC<SecretRoleRevealScreenProps> = ({
  players,
  roles,
  assignments,
  currentRound,
  animationsEnabled,
  malayalamLabels,
  onCompleteReveal,
}) => {
  const [currentIdx, setCurrentIdx] = useState(0);
  const [identityConfirmed, setIdentityConfirmed] = useState(false);
  const [hasPeeked, setHasPeeked] = useState(false);
  const [dragging, setDragging] = useState(false);
  const [holding, setHolding] = useState(false);
  const [dragY, setDragY] = useState(0);
  const [underlayVisible, setUnderlayVisible] = useState(false);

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

  // Informant active ability: deterministic innocent player tip for this round
  const isInformant =
    assignment?.initialRoleName.toLowerCase().includes('informant') ?? false;
  const informantTipPlayer = isInformant
    ? players.find(
        (p) => p.id !== player.id && !assignments[p.id]?.isKallan
      ) ?? null
    : null;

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
    soundEngine.playTap();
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

  let malayalamRole = 'പൗരൻ';
  if (assignment?.initialRoleType === 'police') malayalamRole = 'പോലീസ്';
  else if (assignment?.initialRoleType === 'kallan') malayalamRole = 'കള്ളൻ';

  return (
    <IndieShell variant="sky" className="select-none">
      <div className="flex-1 flex flex-col justify-between px-page-margin py-5">
      {/* Top Progress & Pass-the-Phone Prompt */}
      <header className="text-center flex flex-col items-center gap-1.5 pt-1">
        <span className="inline-flex items-center px-3.5 py-1 rounded-full bg-tertiary text-on-tertiary border-2 border-dark-ink font-stamp text-stamp-sm uppercase tabular-nums shadow-[0_2px_0_#3B2314]">
          Round {currentRound} • Chit {currentIdx + 1} of {players.length}
        </span>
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
          {/* Underneath: Secret Role Card */}
          <div
            className={`transition-opacity duration-150 absolute inset-0 indie-card p-5 flex flex-col items-center justify-between text-center ${
              underlayVisible ? 'opacity-100' : 'opacity-0 pointer-events-none'
            }`}
          >
            <CornerFlourishes />
            <div className="flex flex-col items-center gap-1">
              <span
                className={`font-stamp text-stamp-sm ${roleColor.containerBg} ${roleColor.containerText} border-2 border-dark-ink px-3.5 py-0.5 rounded-full uppercase -rotate-1`}
              >
                {assignment?.initialRoleType === 'custom'
                  ? 'Special Citizen'
                  : 'Secret Role'}
              </span>
              {malayalamLabels && (
                <span className="font-malayalam text-[13px] font-bold text-on-surface-variant">
                  {malayalamRole}
                </span>
              )}
            </div>

            <div className="flex flex-col items-center gap-2.5 my-auto">
              <div className="relative p-1 bg-surface border-[2.5px] border-dark-ink rounded-2xl shadow-[0_3px_0_#3B2314]">
                <GameImage
                  src={getRoleImage(assignment?.initialRoleType ?? 'citizen')}
                  alt={`${assignment?.initialRoleName ?? 'Role'} illustration`}
                  className="w-36 h-36 rounded-xl border-2 border-dark-ink object-cover"
                  fallbackLabel={assignment?.initialRoleName}
                  fallbackIcon="theater_comedy"
                />
                {assignment?.initialRoleType === 'custom' && assignment.initialRoleIcon && (
                  <span
                    className={`absolute -bottom-2 -right-2 w-9 h-9 rounded-full ${roleColor.bg} ${roleColor.text} border-2 border-dark-ink shadow-[0_2px_0_#3B2314] flex items-center justify-center`}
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
              <KasavuDivider className="max-w-[160px]" />
              <p className="font-body text-body-md text-on-surface-variant max-w-[235px]">
                {roleConfig?.description}
              </p>
              {informantTipPlayer && (
                <div className="bg-primary-container text-on-primary-container border-2 border-dark-ink rounded-xl px-3 py-1 text-[12px] font-body">
                  <strong>Whispered Tip:</strong> {informantTipPlayer.name} is{' '}
                  <em>not</em> the Kallan!
                </div>
              )}
            </div>

            <div className="w-full py-2 px-3 bg-tertiary text-on-tertiary border-2 border-dark-ink rounded-xl font-label text-label-md tabular-nums shadow-[0_2px_0_#3B2314]">
              <span>{rolePointsCopy}</span>
            </div>
          </div>

          {/* On Top: Card Back */}
          <div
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
            style={{ transform: `translateY(${dragY}px)` }}
            className={`${
              (!dragging || holding) && animationsEnabled ? 'card-spring' : ''
            } z-20 absolute inset-0 rounded-[24px] border-[3px] border-dark-ink bg-primary shadow-[0_7px_0_#3B2314] ${
              identityConfirmed ? 'cursor-grab active:cursor-grabbing' : ''
            } touch-none overflow-hidden flex flex-col justify-between focus:outline-none focus-visible:ring-4 focus-visible:ring-tertiary`}
          >
            <GameImage
              src={GAME_IMAGES.CARD_BACK}
              alt="Traditional Kerala patterned playing card back"
              className="w-full h-full object-cover pointer-events-none"
              fallbackLabel="Kallan & Police"
              fallbackIcon="playing_cards"
            />
            <div
              className="absolute inset-x-0 top-1/2 border-t-2 border-dashed border-white/35 pointer-events-none"
              aria-hidden="true"
            />

            {!identityConfirmed ? (
              <div className="absolute inset-0 bg-dark-ink/65 backdrop-blur-[2px] flex flex-col items-center justify-center p-5 text-center gap-3">
                <span className="font-stamp text-stamp-sm bg-tertiary text-on-tertiary border-2 border-dark-ink px-3.5 py-1 rounded-full uppercase shadow-[0_2px_0_#3B2314]">
                  Privacy Lock
                </span>
                <p className="font-display text-[22px] text-white">
                  Hand phone to {player.name}
                </p>
                <button
                  type="button"
                  onClick={() => {
                    soundEngine.playTap();
                    setIdentityConfirmed(true);
                  }}
                  className="min-h-[48px] px-5 py-2.5 bg-tertiary text-on-tertiary indie-btn font-label text-label-md uppercase tracking-wider cursor-pointer"
                >
                  I am {player.name} • Unlock
                </button>
              </div>
            ) : (
              <div className="absolute bottom-3 left-3 right-3 bg-surface-container-low border-[2.5px] border-dark-ink rounded-2xl py-2 px-3 flex items-center justify-center gap-2 shadow-[0_3px_0_#3B2314] pointer-events-none">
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
          </div>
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
          className={`w-full min-h-[54px] px-6 py-3 inline-flex items-center justify-center gap-2 font-display text-[19px] tracking-wide ${
            hasPeeked
              ? 'bg-primary text-on-primary indie-btn cursor-pointer'
              : 'bg-surface-container-high text-on-surface-variant border-[3px] border-outline rounded-[18px] opacity-60 cursor-not-allowed'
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
