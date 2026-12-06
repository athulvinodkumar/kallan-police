import React from 'react';

interface IndieShellProps {
  children: React.ReactNode;
  variant?: 'sky' | 'village' | 'emerald' | 'coral' | 'blue';
  className?: string;
}

/** Zero-Gradient Flat Comic Game Stage */
export const IndieShell: React.FC<IndieShellProps> = ({
  children,
  variant = 'sky',
  className = '',
}) => {
  const bgClass =
    variant === 'emerald'
      ? 'bg-[#16A34A] text-white'
      : variant === 'coral'
        ? 'comic-canvas-orange text-white'
        : variant === 'blue'
          ? 'comic-canvas-blue text-white'
          : 'comic-canvas text-on-surface';

  return (
    <div
      className={`min-h-screen w-full max-w-[430px] mx-auto relative overflow-hidden flex flex-col shadow-[0_0_40px_rgba(41,40,32,0.1)] ${bgClass} ${className}`}
    >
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

/** Bold Flat Comic Top Bar */
export const IndieHeader: React.FC<IndieHeaderProps> = ({
  title,
  subtitle,
  onBack,
  backLabel = 'Back',
  rightSlot,
}) => (
  <header className="px-page-margin pt-4 pb-3 bg-surface-container-low border-b-[3.5px] border-dark-ink flex items-center justify-between gap-3">
    <div className="flex items-center gap-3 min-w-0">
      {onBack && (
        <button
          type="button"
          onClick={onBack}
          aria-label={backLabel}
          className="w-11 h-11 shrink-0 bg-tertiary text-on-tertiary comic-btn flex items-center justify-center cursor-pointer"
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
