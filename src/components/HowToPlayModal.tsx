import React from 'react';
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
      className="fixed inset-0 z-50 bg-dark-ink/60 flex items-end sm:items-center justify-center p-4"
      role="dialog"
      aria-modal="true"
      aria-labelledby="howToPlayTitle"
      onClick={(e) => {
        if (e.target === e.currentTarget) handleClose();
      }}
    >
      <div className="w-full max-w-[390px] bg-surface-container-low border-2 border-dark-ink rounded-xl p-5 shadow-[0_6px_0_#302D26] animate-surface-enter">
        <div className="flex items-center justify-between gap-2 mb-3">
          <h2 id="howToPlayTitle" className="font-headline text-headline-sm text-on-surface">
            How to Play
          </h2>
          <button
            type="button"
            onClick={handleClose}
            aria-label="Close rules"
            className="w-11 h-11 rounded-DEFAULT border-2 border-dark-ink bg-surface text-on-surface flex items-center justify-center active:translate-y-[1px] transition-transform duration-press-tactile"
          >
            <span className="material-symbols-outlined text-[20px]" aria-hidden="true">
              close
            </span>
          </button>
        </div>

        <ol className="flex flex-col gap-2.5 text-body-md text-on-surface-variant mb-4">
          <li>
            <strong className="text-on-surface">1. Pass the phone:</strong> Each player swipes up
            their card in secret to see if they are Police, Kallan, or Citizen.
          </li>
          <li>
            <strong className="text-on-surface">2. Investigate:</strong> The Police reveals
            themselves and accuses who they think the Kallan is before time runs out.
          </li>
          <li>
            <strong className="text-on-surface">3. Score points:</strong> Catch the Kallan to win
            Police points. Wrong guesses pass the Police badge!
          </li>
        </ol>

        <button
          type="button"
          onClick={handleClose}
          className="w-full min-h-[48px] bg-primary text-on-primary border-2 border-dark-ink rounded-md shadow-[0_3px_0_#302D26] active:translate-y-[2px] active:shadow-[0_1px_0_#302D26] transition-transform duration-press-tactile font-label text-label-lg uppercase tracking-wider"
        >
          Got It
        </button>
      </div>
    </div>
  );
};
