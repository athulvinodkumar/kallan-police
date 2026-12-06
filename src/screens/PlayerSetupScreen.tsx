import React, { useState } from 'react';
import { AvatarPickerModal } from '../components/AvatarPickerModal';
import { GameImage } from '../components/GameImage';
import { PlayerAvatar } from '../components/PlayerAvatar';
import {
  getProfileAvatar,
  getRoleColorClasses,
  getRoleImage,
  PROFILE_AVATARS,
} from '../constants/assets';
import { Player, RoleConfig } from '../types/game';
import { soundEngine } from '../utils/audio';

interface PlayerSetupScreenProps {
  players: Player[];
  roles: RoleConfig[];
  totalRounds: number;
  onUpdatePlayers: (players: Player[]) => void;
  onUpdateRounds: (rounds: number) => void;
  onBack: () => void;
  onOpenRoleConfig: () => void;
  onOpenRoundConfig: () => void;
  onContinue: () => void;
}

export const PlayerSetupScreen: React.FC<PlayerSetupScreenProps> = ({
  players,
  roles,
  totalRounds,
  onUpdatePlayers,
  onUpdateRounds,
  onBack,
  onOpenRoleConfig,
  onOpenRoundConfig,
  onContinue,
}) => {
  const [rolesExpanded, setRolesExpanded] = useState(false);
  const [avatarPickerPlayerId, setAvatarPickerPlayerId] = useState<string | null>(
    null
  );

  const pickerPlayer =
    players.find((p) => p.id === avatarPickerPlayerId) ?? null;

  const findNextUnusedAvatar = (): number => {
    const used = new Set(players.map((p) => p.avatarIndex % PROFILE_AVATARS.length));
    for (let i = 0; i < PROFILE_AVATARS.length; i++) {
      if (!used.has(i)) return i;
    }
    return players.length % PROFILE_AVATARS.length;
  };

  const handleAddPlayer = () => {
    if (players.length >= 12) return;
    soundEngine.playTap();
    const nextIdx = players.length + 1;
    const newPlayer: Player = {
      id: `p-${Date.now()}-${nextIdx}`,
      name: `Player ${nextIdx}`,
      avatarIndex: findNextUnusedAvatar(),
      totalScore: 0,
      lastRoundDelta: 0,
      lastRoundNote: '',
    };
    onUpdatePlayers([...players, newPlayer]);
  };

  const handleRemoveLastPlayer = () => {
    if (players.length <= 3) return;
    soundEngine.playTap();
    onUpdatePlayers(players.slice(0, -1));
  };

  const handleRemovePlayerById = (id: string) => {
    if (players.length <= 3) return;
    soundEngine.playTap();
    onUpdatePlayers(players.filter((p) => p.id !== id));
  };

  const handleNameChange = (id: string, value: string) => {
    onUpdatePlayers(
      players.map((p) => (p.id === id ? { ...p, name: value } : p))
    );
  };

  const handleNameBlur = (id: string, idx: number, value: string) => {
    if (!value.trim()) {
      onUpdatePlayers(
        players.map((p) =>
          p.id === id ? { ...p, name: `Player ${idx + 1}` } : p
        )
      );
    }
  };

  const handleSelectAvatar = (playerId: string, avatarIndex: number) => {
    onUpdatePlayers(
      players.map((p) => (p.id === playerId ? { ...p, avatarIndex } : p))
    );
  };

  return (
    <div className="min-h-screen w-full max-w-[430px] mx-auto bg-surface flex flex-col relative border-x border-outline-variant">
      {/* Header */}
      <header className="px-page-margin pt-5 pb-3 flex items-center gap-3 border-b border-outline-variant bg-surface">
        <button
          type="button"
          onClick={() => {
            soundEngine.playTap();
            onBack();
          }}
          aria-label="Back to Main Menu"
          className="w-11 h-11 shrink-0 bg-surface-container-low text-on-surface border-2 border-dark-ink rounded-DEFAULT shadow-[0_2px_0_#302D26] active:translate-y-[1px] active:shadow-none transition-transform duration-press-tactile inline-flex items-center justify-center cursor-pointer"
        >
          <span className="material-symbols-outlined text-[22px]" aria-hidden="true">
            arrow_back
          </span>
        </button>
        <div>
          <h1 className="font-headline text-headline-lg-mobile text-on-surface uppercase leading-none">
            Player Setup
          </h1>
          <p className="font-body text-body-md text-on-surface-variant mt-0.5">
            Tap any portrait to pick from 10 avatars
          </p>
        </div>
      </header>

      {/* Scrollable Content */}
      <main className="flex-1 overflow-y-auto px-page-margin py-4 pb-28 flex flex-col gap-5">
        {/* Player Count Stepper */}
        <section className="bg-surface-container-low border-2 border-dark-ink rounded-lg p-4 shadow-[0_3px_0_#302D26] flex items-center justify-between gap-4">
          <div>
            <span className="font-stamp text-stamp-sm text-on-surface-variant uppercase block">
              Total Players
            </span>
            <span className="font-body text-body-md text-on-surface-variant">
              3 to 12 players
            </span>
          </div>
          <div className="flex items-center gap-3">
            <button
              type="button"
              onClick={handleRemoveLastPlayer}
              disabled={players.length <= 3}
              aria-label="Decrease players"
              className="w-11 h-11 bg-surface border-2 border-dark-ink rounded-DEFAULT shadow-[0_2px_0_#302D26] active:translate-y-[1px] active:shadow-none disabled:opacity-45 disabled:cursor-not-allowed flex items-center justify-center font-title text-title-lg cursor-pointer"
            >
              <span className="material-symbols-outlined text-[22px]" aria-hidden="true">
                remove
              </span>
            </button>
            <span className="font-headline text-headline-lg-mobile text-on-surface w-9 text-center tabular-nums">
              {players.length}
            </span>
            <button
              type="button"
              onClick={handleAddPlayer}
              disabled={players.length >= 12}
              aria-label="Increase players"
              className="w-11 h-11 bg-tertiary text-on-tertiary border-2 border-dark-ink rounded-DEFAULT shadow-[0_2px_0_#302D26] active:translate-y-[1px] active:shadow-none disabled:opacity-45 disabled:cursor-not-allowed flex items-center justify-center font-title text-title-lg cursor-pointer"
            >
              <span className="material-symbols-outlined text-[22px]" aria-hidden="true">
                add
              </span>
            </button>
          </div>
        </section>

        {/* Player Names List */}
        <section className="flex flex-col gap-2.5">
          <div className="flex items-center justify-between">
            <h2 className="font-title text-title-md text-on-surface uppercase tracking-wide">
              Players
            </h2>
            <span className="font-label text-label-md text-on-surface-variant tabular-nums">
              {players.length} seated · Tap avatar to change
            </span>
          </div>

          <div className="flex flex-col gap-2.5">
            {players.map((player, idx) => {
              const avatarInfo = getProfileAvatar(player.avatarIndex);
              return (
                <div
                  key={player.id}
                  className="flex items-center gap-2.5 bg-surface-container-low border-2 border-dark-ink rounded-md p-2 shadow-[0_2px_0_#302D26]"
                >
                  <span className="font-stamp text-stamp-sm bg-tertiary-container text-on-tertiary-container border border-dark-ink rounded-sm w-7 h-7 flex items-center justify-center shrink-0 tabular-nums">
                    {idx + 1}
                  </span>

                  {/* Interactive Profile Picture Selector Button */}
                  <button
                    type="button"
                    onClick={() => {
                      soundEngine.playTap();
                      setAvatarPickerPlayerId(player.id);
                    }}
                    aria-label={`Change profile picture for ${player.name} (currently ${avatarInfo.label})`}
                    title={`Change avatar (${avatarInfo.label})`}
                    className="relative shrink-0 rounded-full group cursor-pointer focus:outline-none focus-visible:ring-2 focus-visible:ring-primary"
                  >
                    <PlayerAvatar
                      avatarIndex={player.avatarIndex}
                      alt={`${player.name} avatar`}
                      className="w-11 h-11 rounded-full border-2 border-dark-ink group-hover:ring-2 group-hover:ring-tertiary transition-shadow"
                    />
                    <span className="absolute -bottom-0.5 -right-0.5 w-4 h-4 rounded-full bg-tertiary text-on-tertiary border border-dark-ink flex items-center justify-center">
                      <span
                        className="material-symbols-outlined text-[11px]"
                        aria-hidden="true"
                      >
                        edit
                      </span>
                    </span>
                  </button>

                  <input
                    type="text"
                    value={player.name}
                    maxLength={24}
                    onChange={(e) => handleNameChange(player.id, e.target.value)}
                    onBlur={(e) => handleNameBlur(player.id, idx, e.target.value)}
                    aria-label={`Player ${idx + 1} name`}
                    className="flex-1 min-w-0 bg-transparent border-0 focus:outline-none focus:ring-0 font-title text-title-md text-on-surface px-1 py-1"
                  />
                  <button
                    type="button"
                    onClick={() => handleRemovePlayerById(player.id)}
                    disabled={players.length <= 3}
                    aria-label={`Remove ${player.name}`}
                    className="w-11 h-11 shrink-0 rounded-DEFAULT text-on-surface-variant hover:text-error disabled:opacity-30 disabled:cursor-not-allowed flex items-center justify-center cursor-pointer"
                  >
                    <span className="material-symbols-outlined text-[20px]" aria-hidden="true">
                      close
                    </span>
                  </button>
                </div>
              );
            })}
          </div>

          <button
            type="button"
            onClick={handleAddPlayer}
            disabled={players.length >= 12}
            className="w-full min-h-[48px] px-4 py-2.5 bg-tertiary text-on-tertiary border-2 border-dark-ink rounded-md shadow-[0_3px_0_#302D26] active:translate-y-[2px] active:shadow-[0_1px_0_#302D26] disabled:opacity-50 disabled:cursor-not-allowed transition-transform duration-press-tactile inline-flex items-center justify-center gap-2 font-label text-label-lg uppercase cursor-pointer"
          >
            <span className="material-symbols-outlined text-[20px]" aria-hidden="true">
              person_add
            </span>
            <span>Add Player</span>
          </button>
        </section>

        {/* Collapsible CUSTOMISE ROLES Section */}
        <section className="bg-surface-container-low border-2 border-dark-ink rounded-lg shadow-[0_3px_0_#302D26] overflow-hidden">
          <button
            type="button"
            onClick={() => {
              soundEngine.playTap();
              setRolesExpanded((prev) => !prev);
            }}
            aria-expanded={rolesExpanded}
            className="w-full min-h-[52px] px-4 py-3 flex items-center justify-between gap-2 text-left cursor-pointer"
          >
            <div className="flex items-center gap-2">
              <span className="material-symbols-outlined text-[20px] text-on-surface" aria-hidden="true">
                theater_comedy
              </span>
              <span className="font-title text-title-md text-on-surface uppercase">
                Customise Roles ({roles.length})
              </span>
            </div>
            <span
              className="material-symbols-outlined text-[22px] text-on-surface transition-transform duration-200"
              style={{ transform: rolesExpanded ? 'rotate(180deg)' : 'rotate(0deg)' }}
              aria-hidden="true"
            >
              expand_more
            </span>
          </button>

          {rolesExpanded && (
            <div className="border-t border-outline-variant p-4 flex flex-col gap-3 bg-surface">
              {roles.map((role) => {
                const colorInfo = getRoleColorClasses(role.color);
                let pointsCopy = `${colorInfo.label} • ${role.points.toLocaleString()} pts`;
                if (role.type === 'kallan') {
                  pointsCopy =
                    role.scoringMode === 'fixed'
                      ? `${colorInfo.label} • ${role.points.toLocaleString()} pts (Fixed)`
                      : role.points > 0
                        ? `${colorInfo.label} • Steal All + ${role.points.toLocaleString()}`
                        : `${colorInfo.label} • Steal All`;
                } else if (role.type === 'custom') {
                  pointsCopy = `${role.count ?? 1}× in deck • ${role.points.toLocaleString()} pts`;
                }

                return (
                  <div
                    key={role.id}
                    className="flex items-center justify-between bg-surface-container-low border border-dark-ink rounded-md p-2.5"
                  >
                    <div className="flex items-center gap-2.5 min-w-0">
                      {role.type === 'custom' ? (
                        <div className="w-9 h-9 rounded-full border border-dark-ink bg-tertiary-container text-on-tertiary-container flex items-center justify-center shrink-0">
                          <span
                            className="material-symbols-outlined text-[18px]"
                            aria-hidden="true"
                          >
                            {role.icon || 'badge'}
                          </span>
                        </div>
                      ) : (
                        <GameImage
                          src={getRoleImage(role.type)}
                          alt={role.name}
                          className="w-9 h-9 rounded-full border border-dark-ink object-cover shrink-0"
                          fallbackIcon="badge"
                        />
                      )}
                      <div className="min-w-0">
                        <span className="font-title text-title-md text-on-surface block truncate">
                          {role.name}
                        </span>
                        <span className="font-label text-label-sm text-on-surface-variant">
                          {pointsCopy}
                        </span>
                      </div>
                    </div>
                    <span
                      className={`w-4 h-4 rounded-full ${colorInfo.dotBg} border border-dark-ink shrink-0`}
                    />
                  </div>
                );
              })}

              <button
                type="button"
                onClick={() => {
                  soundEngine.playTap();
                  onOpenRoleConfig();
                }}
                className="w-full min-h-[44px] bg-surface-container-low border-2 border-dark-ink rounded-md flex items-center justify-center gap-1.5 font-label text-label-md text-on-surface active:translate-y-[1px] transition-transform duration-press-tactile cursor-pointer"
              >
                <span className="material-symbols-outlined text-[18px]" aria-hidden="true">
                  tune
                </span>
                <span>Edit Roles, Points &amp; Citizen Types</span>
              </button>
            </div>
          )}
        </section>

        {/* Round Configuration Summary */}
        <section className="bg-surface-container-low border-2 border-dark-ink rounded-lg p-4 shadow-[0_3px_0_#302D26] flex items-center justify-between gap-4">
          <div>
            <span className="font-title text-title-md text-on-surface block">Rounds</span>
            <button
              type="button"
              onClick={() => {
                soundEngine.playTap();
                onOpenRoundConfig();
              }}
              className="font-label text-label-sm text-on-surface-variant underline hover:text-on-surface cursor-pointer text-left"
            >
              Round &amp; Timer settings
            </button>
          </div>
          <div className="flex items-center gap-2.5">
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
              className="w-11 h-11 bg-surface border-2 border-dark-ink rounded-DEFAULT shadow-[0_2px_0_#302D26] active:translate-y-[1px] active:shadow-none disabled:opacity-45 flex items-center justify-center cursor-pointer"
            >
              <span className="material-symbols-outlined text-[20px]" aria-hidden="true">
                remove
              </span>
            </button>
            <span className="font-headline text-headline-md text-on-surface w-7 text-center tabular-nums">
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
              className="w-11 h-11 bg-surface border-2 border-dark-ink rounded-DEFAULT shadow-[0_2px_0_#302D26] active:translate-y-[1px] active:shadow-none disabled:opacity-45 flex items-center justify-center cursor-pointer"
            >
              <span className="material-symbols-outlined text-[20px]" aria-hidden="true">
                add
              </span>
            </button>
          </div>
        </section>
      </main>

      {/* Fixed Bottom Primary CTA */}
      <footer className="fixed bottom-0 left-1/2 -translate-x-1/2 w-full max-w-[430px] bg-surface border-t-2 border-dark-ink px-page-margin py-3.5 z-20">
        <button
          type="button"
          onClick={() => {
            soundEngine.playTap();
            onContinue();
          }}
          className="w-full min-h-[52px] px-6 py-3 bg-primary text-on-primary border-2 border-dark-ink rounded-md shadow-[0_4px_0_#302D26] active:translate-y-[2px] active:shadow-[0_2px_0_#302D26] transition-transform duration-press-tactile ease-press-tactile inline-flex items-center justify-center gap-2 font-label text-label-lg uppercase tracking-wider cursor-pointer"
        >
          <span>Continue</span>
          <span className="material-symbols-outlined text-[20px]" aria-hidden="true">
            arrow_forward
          </span>
        </button>
      </footer>

      {/* 10-Avatar Profile Picture Picker */}
      <AvatarPickerModal
        player={pickerPlayer}
        allPlayers={players}
        onSelectAvatar={handleSelectAvatar}
        onClose={() => setAvatarPickerPlayerId(null)}
      />
    </div>
  );
};
