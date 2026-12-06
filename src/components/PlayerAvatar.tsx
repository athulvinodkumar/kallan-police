import React from 'react';
import { ComicAvatarSvg } from './ComicArt';

interface PlayerAvatarProps {
  avatarIndex: number;
  alt: string;
  className?: string;
  imgClassName?: string;
}

export const PlayerAvatar: React.FC<PlayerAvatarProps> = ({
  avatarIndex,
  alt,
  className = 'w-10 h-10 rounded-full border-[3px] border-dark-ink',
  imgClassName = '',
}) => {
  return (
    <div
      role="img"
      aria-label={alt}
      className={`relative overflow-hidden bg-surface-container-low shrink-0 ${className}`}
    >
      <ComicAvatarSvg
        index={avatarIndex}
        className={`w-full h-full block ${imgClassName}`}
      />
    </div>
  );
};
