import React from 'react';
import { PROFILE_AVATARS, getProfileAvatar } from '../constants/assets';
import { Player } from '../types/game';
import { soundEngine } from '../utils/audio';
import { PlayerAvatar } from './PlayerAvatar';

interface AvatarPickerModalProps {
  player: Player | null;
  allPlayers: Player[];
  onSelectAvatar: (playerId: string, avatarIndex: number) => void;
  onClose: () => void;
}

export const AvatarPickerModal: React.FC<AvatarPickerModalProps> = ({
  player,
  allPlayers,
  onSelectAvatar,
  onClose,
}) => {
  if (!player) return null;

  const selectedAvatar = getProfileAvatar(player.avatarIndex);

  const usedByOthers = new Set(
    allPlayers
      .filter((p) => p.id !== player.id)
      .map((p) => p.avatarIndex % PROFILE_AVATARS.length)
  );

  const handleClose = () => {
    soundEngine.playTap();
    onClose();
  };

  return (
    <div
      className="fixed inset-0 z-50 bg-dark-ink/60 flex items-end sm:items-center justify-center p-4"
      role="dialog"
      aria-modal="true"
      aria-labelledby="avatarPickerTitle"
      onClick={(e) => {
        if (e.target === e.currentTarget) handleClose();
      }}
    >
      <div className="w-full max-w-[390px] bg-surface-container-low border-2 border-dark-ink rounded-xl p-5 shadow-[0_6px_0_#302D26] animate-surface-enter">
        {/* Header */}
        <div className="flex items-center justify-between gap-2 mb-3">
          <div className="min-w-0">
            <span className="font-stamp text-stamp-sm text-on-surface-variant uppercase block">
              Profile Picture
            </span>
            <h2
              id="avatarPickerTitle"
              className="font-headline text-headline-sm text-on-surface truncate"
            >
              {player.name || 'Player'}
            </h2>
          </div>
          <button
            type="button"
            onClick={handleClose}
            aria-label="Close profile picture picker"
            className="w-11 h-11 shrink-0 rounded-DEFAULT border-2 border-dark-ink bg-surface text-on-surface flex items-center justify-center active:translate-y-[1px] transition-transform duration-press-tactile cursor-pointer"
          >
            <span className="material-symbols-outlined text-[20px]" aria-hidden="true">
              close
            </span>
          </button>
        </div>

        {/* Selected Preview */}
        <div className="bg-surface border border-dark-ink rounded-lg p-3 mb-4 flex items-center gap-3">
          <PlayerAvatar
            avatarIndex={player.avatarIndex}
            alt={selectedAvatar.label}
            className="w-14 h-14 rounded-full border-2 border-dark-ink"
          />
          <div className="min-w-0">
            <span className="font-label text-label-sm text-on-surface-variant uppercase block">
              Selected Portrait
            </span>
            <span className="font-title text-title-md text-on-surface block truncate">
              {selectedAvatar.label}
            </span>
          </div>
        </div>

        {/* 10 Unique Profile Pictures Grid */}
        <div className="grid grid-cols-5 gap-2.5 mb-4">
          {PROFILE_AVATARS.map((avatar) => {
            const isSelected = player.avatarIndex === avatar.index;
            const isTaken = usedByOthers.has(avatar.index);
            return (
              <button
                key={avatar.id}
                type="button"
                onClick={() => {
                  soundEngine.playTap();
                  onSelectAvatar(player.id, avatar.index);
                }}
                aria-label={`Select ${avatar.label} portrait${isTaken ? ' (used by another player)' : ''}`}
                aria-pressed={isSelected}
                className={`relative flex flex-col items-center gap-1 p-1 rounded-lg transition-transform duration-press-tactile active:scale-95 cursor-pointer ${
                  isSelected
                    ? 'bg-primary-container ring-2 ring-primary'
                    : 'hover:bg-surface-container'
                }`}
              >
                <div className="relative">
                  <PlayerAvatar
                    avatarIndex={avatar.index}
                    alt={avatar.label}
                    className={`w-12 h-12 rounded-full border-2 ${
                      isSelected ? 'border-primary' : 'border-dark-ink'
                    }`}
                  />
                  {isSelected && (
                    <span className="absolute -bottom-0.5 -right-0.5 w-5 h-5 rounded-full bg-primary text-on-primary border border-dark-ink flex items-center justify-center">
                      <span
                        className="material-symbols-outlined text-[13px]"
                        aria-hidden="true"
                      >
                        check
                      </span>
                    </span>
                  )}
                  {!isSelected && isTaken && (
                    <span
                      title="In use by another player"
                      className="absolute -top-0.5 -right-0.5 w-4 h-4 rounded-full bg-tertiary text-on-tertiary border border-dark-ink flex items-center justify-center"
                    >
                      <span
                        className="material-symbols-outlined text-[10px]"
                        aria-hidden="true"
                      >
                        person
                      </span>
                    </span>
                  )}
                </div>
                <span className="font-label text-[10px] leading-tight text-on-surface text-center truncate w-full">
                  {avatar.label}
                </span>
              </button>
            );
          })}
        </div>

        {/* Done CTA */}
        <button
          type="button"
          onClick={handleClose}
          className="w-full min-h-[48px] bg-primary text-on-primary border-2 border-dark-ink rounded-md shadow-[0_3px_0_#302D26] active:translate-y-[2px] active:shadow-[0_1px_0_#302D26] transition-transform duration-press-tactile font-label text-label-lg uppercase tracking-wider cursor-pointer"
        >
          Done
        </button>
      </div>
    </div>
  );
};
