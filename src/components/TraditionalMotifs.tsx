import React from 'react';

interface IconProps {
  className?: string;
}

/** Cartoon-styled glowing trophy/lamp emblem */
export const NilavilakkuIcon: React.FC<IconProps> = ({ className = 'w-6 h-6' }) => (
  <svg viewBox="0 0 32 32" fill="none" className={className} aria-hidden="true">
    <path
      d="M16 3C13.8 6.2 13 8.2 14 10C14.6 11 15.3 11.4 16 11.4C16.7 11.4 17.4 11 18 10C19 8.2 18.2 6.2 16 3Z"
      fill="#FF5A4E"
      stroke="#1E1B2E"
      strokeWidth="2"
      strokeLinejoin="round"
    />
    <path
      d="M8.5 13.5H23.5L20.5 17.5H11.5L8.5 13.5Z"
      fill="#FFB82E"
      stroke="#1E1B2E"
      strokeWidth="2"
      strokeLinejoin="round"
    />
    <path d="M16 11.5V13.5" stroke="#1E1B2E" strokeWidth="2.2" strokeLinecap="round" />
    <path d="M16 17.5V25" stroke="#1E1B2E" strokeWidth="2.6" strokeLinecap="round" />
    <circle cx="16" cy="21" r="2" fill="#FFB82E" stroke="#1E1B2E" strokeWidth="1.8" />
    <path
      d="M10 27.5C11.2 25.5 13.2 24.5 16 24.5C18.8 24.5 20.8 25.5 22 27.5H10Z"
      fill="#FFB82E"
      stroke="#1E1B2E"
      strokeWidth="2"
      strokeLinejoin="round"
    />
  </svg>
);

/** Playful Indie Star Divider */
export const KasavuDivider: React.FC<{ className?: string }> = ({ className = '' }) => (
  <div className={`flex items-center justify-center gap-2.5 w-full ${className}`} aria-hidden="true">
    <span className="h-[2.5px] rounded-full flex-1 bg-dark-ink/15" />
    <svg viewBox="0 0 24 24" className="w-5 h-5 shrink-0" fill="none">
      <path
        d="M12 2.5L14.8 8.3L21.2 9.2L16.6 13.7L17.7 20L12 17L6.3 20L7.4 13.7L2.8 9.2L9.2 8.3L12 2.5Z"
        fill="#FFB82E"
        stroke="#1E1B2E"
        strokeWidth="2"
        strokeLinejoin="round"
      />
    </svg>
    <span className="h-[2.5px] rounded-full flex-1 bg-dark-ink/15" />
  </div>
);

/** Playful Comic Corner Sparkles */
export const CornerFlourishes: React.FC<{ className?: string }> = ({ className = '' }) => (
  <>
    <span
      className={`w-2.5 h-2.5 rounded-full bg-tertiary border-2 border-dark-ink absolute top-2.5 left-2.5 pointer-events-none ${className}`}
      aria-hidden="true"
    />
    <span
      className={`w-2.5 h-2.5 rounded-full bg-tertiary border-2 border-dark-ink absolute top-2.5 right-2.5 pointer-events-none ${className}`}
      aria-hidden="true"
    />
  </>
);

/** Chunky Cartoon Hourglass */
export const BrassSandglassIcon: React.FC<IconProps> = ({ className = 'w-5 h-5' }) => (
  <svg viewBox="0 0 24 24" fill="none" className={className} aria-hidden="true">
    <path d="M5.5 3H18.5M5.5 21H18.5" stroke="currentColor" strokeWidth="2.4" strokeLinecap="round" />
    <path
      d="M7 3.5C7 8 11 10.5 12 12C11 13.5 7 16 7 20.5H17C17 16 13 13.5 12 12C13 10.5 17 8 17 3.5H7Z"
      fill="#FFF0C2"
      stroke="currentColor"
      strokeWidth="2.1"
      strokeLinejoin="round"
    />
    <path d="M9 18.5H15L12 14.5L9 18.5Z" fill="#FFB82E" stroke="currentColor" strokeWidth="1.2" />
  </svg>
);

/** Chunky Cartoon Police Shield Badge */
export const PoliceCrestIcon: React.FC<IconProps> = ({ className = 'w-5 h-5' }) => (
  <svg viewBox="0 0 24 24" fill="none" className={className} aria-hidden="true">
    <path
      d="M12 2.5L19.5 5.8V11.5C19.5 16.2 16.2 19.8 12 21.8C7.8 19.8 4.5 16.2 4.5 11.5V5.8L12 2.5Z"
      fill="#FFB82E"
      stroke="#1E1B2E"
      strokeWidth="2.2"
      strokeLinejoin="round"
    />
    <path
      d="M12 7.5L13.4 10.2L16.4 10.6L14.2 12.7L14.7 15.7L12 14.3L9.3 15.7L9.8 12.7L7.6 10.6L10.6 10.2L12 7.5Z"
      fill="#1E1B2E"
    />
  </svg>
);

/** Cartoon Rulebook Icon */
export const PalmScrollIcon: React.FC<IconProps> = ({ className = 'w-5 h-5' }) => (
  <svg viewBox="0 0 24 24" fill="none" className={className} aria-hidden="true">
    <rect
      x="4.5"
      y="3.5"
      width="15"
      height="17"
      rx="3"
      fill="#FFF0C2"
      stroke="#1E1B2E"
      strokeWidth="2.2"
    />
    <path d="M8.5 8.5H15.5M8.5 12H15.5M8.5 15.5H12.5" stroke="#1E1B2E" strokeWidth="2" strokeLinecap="round" />
  </svg>
);

interface QuickMuteButtonProps {
  musicEnabled: boolean;
  onToggle: () => void;
}

/** Chunky Cartoon Quick BGM Mute Toggle */
export const QuickMuteButton: React.FC<QuickMuteButtonProps> = ({
  musicEnabled,
  onToggle,
}) => (
  <button
    type="button"
    onClick={onToggle}
    aria-label={musicEnabled ? 'Mute background music' : 'Unmute background music'}
    title={musicEnabled ? 'Mute BGM' : 'Unmute BGM'}
    className="w-10 h-10 shrink-0 rounded-DEFAULT bg-surface-container-low text-on-surface btn-woodblock inline-flex items-center justify-center cursor-pointer"
  >
    <span className="material-symbols-outlined text-[20px]" aria-hidden="true">
      {musicEnabled ? 'volume_up' : 'volume_off'}
    </span>
  </button>
);
