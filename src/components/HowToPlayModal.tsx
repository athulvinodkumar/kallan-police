import React from 'react';
import { CornerFlourishes, KasavuDivider } from './TraditionalMotifs';
import { soundEngine } from '../utils/audio';

interface HowToPlayModalProps {
  open: boolean;
  onClose: () => void;
}

export const HowToPlayModal: React.FC<HowToPlayModalProps> = ({ open, onClose }) => {
  if (!open) return null;

  const handleClose = () => {
    soundEngine.playTap();
    onClose();
  };

  return (
    <div
      className="fixed inset-0 z-50 bg-dark-ink/60 backdrop-blur-[2px] flex items-end sm:items-center justify-center p-4"
      role="dialog"
      aria-modal="true"
      aria-labelledby="howToPlayTitle"
      onClick={(e) => {
        if (e.target === e.currentTarget) handleClose();
      }}
    >
      <div className="relative w-full max-w-[390px] comic-panel p-5 animate-surface-enter">
        <CornerFlourishes />
        <div className="flex items-center justify-between gap-2 mb-2">
          <h2 id="howToPlayTitle" className="font-display text-[22px] text-on-surface">
            How to Play
          </h2>
          <button
            type="button"
            onClick={handleClose}
            aria-label="Close rules"
            className="w-10 h-10 bg-surface text-on-surface comic-btn flex items-center justify-center cursor-pointer"
          >
            <span className="material-symbols-outlined text-[20px]" aria-hidden="true">
              close
            </span>
          </button>
        </div>

        <KasavuDivider className="mb-3" />

        <ol className="flex flex-col gap-3 text-body-md text-on-surface-variant mb-5">
          <li className="comic-divider-row pb-2">
            <strong className="text-on-surface">1. Pass the phone:</strong> Each player unlocks
            and peeks their secret card to see if they are Police, Kallan, or Citizen.
          </li>
          <li className="comic-divider-row pb-2">
            <strong className="text-on-surface">2. Investigate:</strong> The Police steps
            forward and accuses who they think the Kallan is before time runs out!
          </li>
          <li>
            <strong className="text-on-surface">3. Score points:</strong> Catch the Kallan to win
            Police points. Wrong guesses pass the Police badge!
          </li>
        </ol>

        <button
          type="button"
          onClick={handleClose}
          className="w-full min-h-[50px] bg-primary text-on-primary comic-btn font-display text-[18px] tracking-wide cursor-pointer"
        >
          Got It!
        </button>
      </div>
    </div>
  );
};
