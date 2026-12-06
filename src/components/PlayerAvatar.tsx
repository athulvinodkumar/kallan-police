import React, { useState } from 'react';
import { getProfileAvatar } from '../constants/assets';

interface PlayerAvatarProps {
  avatarIndex: number;
  alt: string;
  className?: string;
  imgClassName?: string;
}

export const PlayerAvatar: React.FC<PlayerAvatarProps> = ({
  avatarIndex,
  alt,
  className = 'w-10 h-10 rounded-full border-2 border-dark-ink',
  imgClassName = '',
}) => {
  const [failed, setFailed] = useState(false);
  const avatar = getProfileAvatar(avatarIndex);

  return (
    <div
      className={`relative overflow-hidden bg-surface-container-low shrink-0 ${className}`}
    >
      {failed ? (
        <div
          role="img"
          aria-label={alt}
          className="w-full h-full flex items-center justify-center bg-surface-container-high text-on-surface-variant"
        >
          <span className="material-symbols-outlined text-[20px]" aria-hidden="true">
            person
          </span>
        </div>
      ) : (
        <img
          src={avatar.src}
          alt={alt}
          referrerPolicy="no-referrer"
          onError={() => setFailed(true)}
          className={`w-full h-full block ${avatar.cropClass} ${imgClassName}`}
        />
      )}
    </div>
  );
};
