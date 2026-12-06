import React from 'react';
import { GAME_IMAGES } from '../constants/assets';

interface IndieShellProps {
  children: React.ReactNode;
  variant?: 'sky' | 'village' | 'emerald' | 'coral';
  className?: string;
}

/** Ground-up Playful Cartoon – Modern Indie mobile stage */
export const IndieShell: React.FC<IndieShellProps> = ({
  children,
  variant = 'sky',
  className = '',
}) => {
  const bgClass =
    variant === 'emerald'
      ? 'bg-gradient-to-b from-[#3EB849] via-[#2F9E3A] to-[#237B2C] text-white'
      : variant === 'coral'
        ? 'bg-gradient-to-b from-[#EC643B] via-[#D94E26] to-[#B53A17] text-white'
        : 'indie-sky-bg text-on-surface';

  return (
    <div
      className={`min-h-screen w-full max-w-[430px] mx-auto relative overflow-hidden flex flex-col border-x-[3px] border-dark-ink ${bgClass} ${className}`}
    >
      {variant === 'village' && (
        <>
          <img
            src={GAME_IMAGES.INDIE_VILLAGE}
            alt=""
            aria-hidden="true"
            className="absolute inset-0 w-full h-full object-cover object-center pointer-events-none select-none"
          />
          <div
            className="absolute inset-0 bg-gradient-to-b from-[#9BE2F8]/55 via-transparent to-[#3B2314]/60 pointer-events-none"
            aria-hidden="true"
          />
        </>
      )}
      <div className="relative z-10 flex-1 flex flex-col">{children}</div>
    </div>
  );
};

interface IndieHeaderProps {
  title: string;
  subtitle?: string;
  onBack?: () => void;
  backLabel?: string;
  rightSlot?: React.ReactNode;
}

/** Floating Cozy Timber/Ivory Top Bar */
export const IndieHeader: React.FC<IndieHeaderProps> = ({
  title,
  subtitle,
  onBack,
  backLabel = 'Back',
  rightSlot,
}) => (
  <header className="px-page-margin pt-4 pb-2 flex items-center justify-between gap-3">
    <div className="flex items-center gap-3 min-w-0">
      {onBack && (
        <button
          type="button"
          onClick={onBack}
          aria-label={backLabel}
          className="w-11 h-11 shrink-0 bg-surface-container-low text-on-surface indie-btn flex items-center justify-center cursor-pointer"
        >
          <span className="material-symbols-outlined text-[22px]" aria-hidden="true">
            arrow_back
          </span>
        </button>
      )}
      <div className="min-w-0">
        <h1 className="font-headline text-headline-lg-mobile text-on-surface leading-tight truncate">
          {title}
        </h1>
        {subtitle && (
          <p className="font-body text-body-md text-on-surface-variant truncate">
            {subtitle}
          </p>
        )}
      </div>
    </div>
    {rightSlot && <div className="shrink-0 flex items-center gap-2">{rightSlot}</div>}
  </header>
);
