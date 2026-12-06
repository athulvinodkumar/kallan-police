import React from 'react';
import { RoleType } from '../types/game';

interface AvatarSvgProps {
  index: number;
  className?: string;
  width?: number | string;
  height?: number | string;
}

const AVATAR_BG_COLORS = [
  '#356B50', // 0: Shades Cop (Forest Green)
  '#E87955', // 1: Sneaky Thief (Warm Coral)
  '#F4B942', // 2: Campus Cool (Golden Honey)
  '#4B8B6B', // 3: Chai Boss (Sage)
  '#D96B49', // 4: Jasmine Star (Terracotta)
  '#356B50', // 5: Rhythm Kid
  '#292820', // 6: Bookworm
  '#F4B942', // 7: Grandma Boss
  '#E87955', // 8: Street Ace
  '#356B50', // 9: Mystery Spy
];

/** 100% Flat-Vector Comic Profile Pictures (Zero Gradients) */
export const ComicAvatarSvg: React.FC<AvatarSvgProps> = ({
  index,
  className = 'w-full h-full',
  width,
  height,
}) => {
  const safeIdx = ((index % 10) + 10) % 10;
  const bg = AVATAR_BG_COLORS[safeIdx];

  return (
    <svg viewBox="0 0 100 100" width={width} height={height} className={className} aria-hidden="true">
      {/* Solid Flat Pop-Art Background */}
      <rect width="100" height="100" fill={bg} />

      {/* Shoulders / Outfit */}
      <path
        d="M16 102 C18 76 32 70 50 70 C68 70 82 76 84 102 Z"
        fill={
          safeIdx === 0
            ? '#1E3A8A'
            : safeIdx === 1
              ? '#1F2937'
              : safeIdx === 3
                ? '#FDE047'
                : safeIdx === 4
                  ? '#BE185D'
                  : safeIdx === 8
                    ? '#16A34A'
                    : '#1E293B'
        }
        stroke="#292820"
        strokeWidth="4"
        strokeLinejoin="round"
      />

      {/* Neck */}
      <rect
        x="42"
        y="62"
        width="16"
        height="14"
        rx="4"
        fill={safeIdx === 4 || safeIdx === 7 ? '#D99B66' : '#F3BA8A'}
        stroke="#292820"
        strokeWidth="3.5"
      />

      {/* Character-specific Scarf / Collar */}
      {safeIdx === 1 && (
        <path
          d="M32 72 L50 86 L68 72 L58 68 L42 68 Z"
          fill="#22C55E"
          stroke="#292820"
          strokeWidth="3.5"
          strokeLinejoin="round"
        />
      )}
      {safeIdx === 0 && (
        <path
          d="M46 72 L54 72 L52 96 L48 96 Z"
          fill="#292820"
        />
      )}

      {/* Ears */}
      <circle
        cx="26"
        cy="48"
        r="6"
        fill={safeIdx === 4 || safeIdx === 7 ? '#D99B66' : '#F3BA8A'}
        stroke="#292820"
        strokeWidth="3.5"
      />
      <circle
        cx="74"
        cy="48"
        r="6"
        fill={safeIdx === 4 || safeIdx === 7 ? '#D99B66' : '#F3BA8A'}
        stroke="#292820"
        strokeWidth="3.5"
      />

      {/* Head */}
      <rect
        x="27"
        y="24"
        width="46"
        height="46"
        rx="20"
        fill={safeIdx === 4 || safeIdx === 7 ? '#D99B66' : '#F3BA8A'}
        stroke="#292820"
        strokeWidth="4"
      />

      {/* Hair / Hats */}
      {safeIdx === 0 && (
        <>
          {/* Police Cap */}
          <path
            d="M22 31 L28 13 L72 13 L78 31 Z"
            fill="#1D4ED8"
            stroke="#292820"
            strokeWidth="3.8"
            strokeLinejoin="round"
          />
          <path d="M24 31 H76 L72 37 H28 Z" fill="#292820" />
          <polygon
            points="50,16 55,20 53,27 47,27 45,20"
            fill="#FFD600"
            stroke="#292820"
            strokeWidth="2"
          />
        </>
      )}
      {safeIdx === 1 && (
        /* Spiky Thief Hair */
        <path
          d="M25 34 C24 20 34 12 46 14 L52 8 L58 15 L70 12 C74 20 75 28 73 34 C66 26 34 26 25 34 Z"
          fill="#7C2D12"
          stroke="#292820"
          strokeWidth="3.8"
          strokeLinejoin="round"
        />
      )}
      {safeIdx === 2 && (
        /* Wavy Campus Hair */
        <path
          d="M25 36 C24 16 40 12 52 14 C66 12 76 20 74 36 C65 26 35 26 25 36 Z"
          fill="#292820"
          stroke="#292820"
          strokeWidth="3.5"
        />
      )}
      {safeIdx === 3 && (
        /* Chai Boss Side-part */
        <path
          d="M26 34 C26 18 42 15 54 16 C66 16 74 22 73 34 C64 25 36 26 26 34 Z"
          fill="#1F2937"
          stroke="#292820"
          strokeWidth="3.5"
        />
      )}
      {safeIdx === 4 && (
        <>
          {/* Jasmine Hair + Flower */}
          <path
            d="M24 44 C22 18 38 13 50 14 C64 13 78 18 76 44 C70 28 30 28 24 44 Z"
            fill="#292820"
            stroke="#292820"
            strokeWidth="3.5"
          />
          <circle cx="71" cy="24" r="6" fill="#FFFFFF" stroke="#292820" strokeWidth="2.5" />
          <circle cx="71" cy="24" r="2.2" fill="#FFD600" />
        </>
      )}
      {safeIdx === 5 && (
        <>
          {/* Headband Kid */}
          <path
            d="M26 32 C26 16 42 13 54 14 L64 10 L74 28 Z"
            fill="#292820"
            stroke="#292820"
            strokeWidth="3.5"
          />
          <rect
            x="26"
            y="27"
            width="48"
            height="7"
            rx="3"
            fill="#FF6B00"
            stroke="#292820"
            strokeWidth="3"
          />
        </>
      )}
      {safeIdx === 6 && (
        /* Bookworm Bob */
        <path
          d="M23 48 C22 18 36 13 50 14 C64 13 78 18 77 48 C71 30 62 27 50 27 C38 27 29 30 23 48 Z"
          fill="#312E81"
          stroke="#292820"
          strokeWidth="3.5"
        />
      )}
      {safeIdx === 7 && (
        <>
          {/* Grandma Silver Bun */}
          <circle cx="50" cy="14" r="10" fill="#E5E7EB" stroke="#292820" strokeWidth="3.5" />
          <path
            d="M26 36 C26 20 40 16 50 16 C60 16 74 20 74 36 C64 27 36 27 26 36 Z"
            fill="#E5E7EB"
            stroke="#292820"
            strokeWidth="3.5"
          />
        </>
      )}
      {safeIdx === 8 && (
        /* Backwards Cap */
        <>
          <path
            d="M26 33 C26 17 42 15 56 16 C68 17 75 24 74 33 Z"
            fill="#EF4444"
            stroke="#292820"
            strokeWidth="3.5"
          />
          <rect
            x="16"
            y="27"
            width="22"
            height="7"
            rx="3.5"
            fill="#292820"
          />
        </>
      )}
      {safeIdx === 9 && (
        /* Mystery Fedora */
        <>
          <path
            d="M28 28 L34 12 L50 15 L66 12 L72 28 Z"
            fill="#1E293B"
            stroke="#292820"
            strokeWidth="3.5"
            strokeLinejoin="round"
          />
          <rect x="20" y="26" width="60" height="6" rx="3" fill="#1E293B" stroke="#292820" strokeWidth="3" />
        </>
      )}

      {/* Eyes / Shades / Masks */}
      {safeIdx === 0 || safeIdx === 9 ? (
        /* Bold Dark Aviator Shades */
        <g>
          <path
            d="M29 41 H48 L46 53 C45 55 32 55 30 51 Z"
            fill="#292820"
            stroke="#292820"
            strokeWidth="2.5"
          />
          <path
            d="M52 41 H71 L70 51 C68 55 55 55 54 53 Z"
            fill="#292820"
            stroke="#292820"
            strokeWidth="2.5"
          />
          <line x1="47" y1="43" x2="53" y2="43" stroke="#292820" strokeWidth="3" />
          <line x1="33" y1="44" x2="38" y2="49" stroke="#FFFFFF" strokeWidth="2" strokeLinecap="round" />
          <line x1="56" y1="44" x2="61" y2="49" stroke="#FFFFFF" strokeWidth="2" strokeLinecap="round" />
        </g>
      ) : safeIdx === 1 ? (
        /* Thief Domino Mask */
        <g>
          <path
            d="M27 39 C35 37 46 40 50 42 C54 40 65 37 73 39 L72 52 C64 55 55 52 50 49 C45 52 36 55 28 52 Z"
            fill="#292820"
          />
          <ellipse cx="39" cy="45" rx="5" ry="3.5" fill="#FFFFFF" />
          <ellipse cx="61" cy="45" rx="5" ry="3.5" fill="#FFFFFF" />
        </g>
      ) : (
        /* Expressive Cartoon Eyes */
        <g>
          <circle cx="40" cy="45" r="3.6" fill="#292820" />
          <circle cx="60" cy="45" r="3.6" fill="#292820" />
          <circle cx="41.2" cy="43.8" r="1.2" fill="#FFFFFF" />
          <circle cx="61.2" cy="43.8" r="1.2" fill="#FFFFFF" />
          {(safeIdx === 2 || safeIdx === 6 || safeIdx === 7) && (
            <>
              <rect
                x="32"
                y="39"
                width="16"
                height="12"
                rx="4"
                fill="none"
                stroke="#292820"
                strokeWidth="2.8"
              />
              <rect
                x="52"
                y="39"
                width="16"
                height="12"
                rx="4"
                fill="none"
                stroke="#292820"
                strokeWidth="2.8"
              />
              <line x1="48" y1="44" x2="52" y2="44" stroke="#292820" strokeWidth="2.8" />
            </>
          )}
        </g>
      )}

      {/* Mustache for Chai Boss */}
      {safeIdx === 3 && (
        <path
          d="M36 58 C41 53 47 55 50 57 C53 55 59 53 64 58 C60 61 54 60 50 58 C46 60 40 61 36 58 Z"
          fill="#292820"
        />
      )}

      {/* Mouth / Expression */}
      {safeIdx === 0 || safeIdx === 9 ? (
        <path d="M44 61 Q50 58 56 61" fill="none" stroke="#292820" strokeWidth="3" strokeLinecap="round" />
      ) : safeIdx === 1 || safeIdx === 8 ? (
        <path d="M42 58 Q51 64 60 56" fill="none" stroke="#292820" strokeWidth="3" strokeLinecap="round" />
      ) : (
        <path d="M43 57 Q50 64 57 57" fill="none" stroke="#292820" strokeWidth="3" strokeLinecap="round" />
      )}
    </svg>
  );
};

/** Bold Flat-Vector Split Card Back (Noir Navy/Cyan vs Crimson + Halftone Yellow Bolt, Zero Gradients) */
export const ComicCardBackSvg: React.FC<{ className?: string }> = ({
  className = 'w-full h-full',
}) => (
  <svg viewBox="0 0 300 420" className={className} preserveAspectRatio="xMidYMid slice" aria-hidden="true">
    {/* Forest Green Left Half */}
    <rect width="300" height="420" fill="#356B50" />
    {/* Warm Coral Right Half */}
    <polygon points="168,0 300,0 300,420 132,420" fill="#E87955" />

    {/* Jagged Cream Lightning Bolt Divider */}
    <polygon
      points="164,0 132,126 172,140 120,275 162,286 116,420 144,420 192,272 152,258 202,124 160,112 192,0"
      fill="#F7E9C8"
      stroke="#292820"
      strokeWidth="6"
      strokeLinejoin="round"
    />

    {/* Center Comic "?" Medallion */}
    <circle cx="150" cy="210" r="54" fill="#F4B942" stroke="#292820" strokeWidth="7" />
    <text
      x="150"
      y="232"
      textAnchor="middle"
      fontFamily="Bangers, Impact, sans-serif"
      fontSize="68"
      fill="#292820"
    >
      ?
    </text>
  </svg>
);

/** Bold Flat-Vector Role Card Illustration (Zero Gradients) */
export const ComicRoleCardArt: React.FC<{ roleType: RoleType; className?: string }> = ({
  roleType,
  className = 'w-36 h-36',
}) => {
  if (roleType === 'police') {
    return (
      <svg viewBox="0 0 140 140" className={className} aria-hidden="true">
        <rect width="140" height="140" rx="14" fill="#356B50" />
        <polygon points="70,70 10,0 40,0" fill="#438061" />
        <polygon points="70,70 100,0 130,0" fill="#438061" />
        <polygon points="70,70 140,40 140,80" fill="#438061" />
        <polygon points="70,70 0,50 0,90" fill="#438061" />
        <g transform="translate(20, 18)">
          <ComicAvatarSvg index={0} width={100} height={100} className="" />
        </g>
        <rect x="6" y="6" width="128" height="128" rx="10" fill="none" stroke="#292820" strokeWidth="5" />
      </svg>
    );
  }

  if (roleType === 'kallan') {
    return (
      <svg viewBox="0 0 140 140" className={className} aria-hidden="true">
        <rect width="140" height="140" rx="14" fill="#E87955" />
        <polygon points="70,70 10,0 40,0" fill="#F09172" />
        <polygon points="70,70 100,0 130,0" fill="#F09172" />
        <polygon points="70,70 140,40 140,80" fill="#F09172" />
        <polygon points="70,70 0,50 0,90" fill="#F09172" />
        <g transform="translate(20, 18)">
          <ComicAvatarSvg index={1} width={100} height={100} className="" />
        </g>
        <circle cx="110" cy="110" r="20" fill="#F4B942" stroke="#292820" strokeWidth="4" />
        <text
          x="110"
          y="118"
          textAnchor="middle"
          fontFamily="Bangers, Impact, sans-serif"
          fontSize="24"
          fill="#292820"
        >
          $
        </text>
        <rect x="6" y="6" width="128" height="128" rx="10" fill="none" stroke="#292820" strokeWidth="5" />
      </svg>
    );
  }

  return (
    <svg viewBox="0 0 140 140" className={className} aria-hidden="true">
      <rect width="140" height="140" rx="14" fill="#F4B942" />
      <polygon points="70,70 10,0 40,0" fill="#F7CA69" />
      <polygon points="70,70 100,0 130,0" fill="#F7CA69" />
      <polygon points="70,70 140,40 140,80" fill="#F7CA69" />
      <polygon points="70,70 0,50 0,90" fill="#F7CA69" />
      <g transform="translate(20, 18)">
        <ComicAvatarSvg index={3} width={100} height={100} className="" />
      </g>
      <rect x="6" y="6" width="128" height="128" rx="10" fill="none" stroke="#292820" strokeWidth="5" />
    </svg>
  );
};

/** Main Menu Split-Screen Coral vs Forest Green Lightning Showdown (Zero Gradients) */
export const ComicVersusHero: React.FC<{ className?: string }> = ({
  className = 'w-full h-[270px]',
}) => (
  <svg viewBox="0 0 380 260" className={className} preserveAspectRatio="xMidYMid slice" aria-hidden="true">
    {/* Coral Left Panel (Kallan) */}
    <rect width="380" height="260" fill="#E87955" />
    <polygon points="95,130 0,0 50,0" fill="#F09172" />
    <polygon points="95,130 0,80 0,145" fill="#F09172" />
    <polygon points="95,130 0,210 45,260 0,260" fill="#F09172" />

    {/* Forest Green Right Panel (Police) */}
    <polygon points="205,0 380,0 380,260 175,260" fill="#356B50" />
    <polygon points="285,130 380,10 380,75" fill="#438061" />
    <polygon points="285,130 380,155 380,220" fill="#438061" />
    <polygon points="285,130 310,260 365,260" fill="#438061" />

    {/* Flat City Silhouettes */}
    <path d="M0 260 V190 H24 V165 H52 V200 H80 V175 H110 V260 Z" fill="#C45C3B" />
    <path d="M250 260 V185 H280 V160 H315 V195 H345 V170 H380 V260 Z" fill="#254C39" />

    {/* Criminal / Kallan (Left) — Expressive Flat-Vector Character */}
    <g transform="translate(24, 44)">
      {/* White/Cream Die-Cut Sticker Backing */}
      <circle cx="68" cy="96" r="64" fill="#F7E9C8" stroke="#292820" strokeWidth="5" />
      {/* Body */}
      <path
        d="M24 156 C26 122 44 114 68 114 C92 114 110 122 112 156 Z"
        fill="#292820"
        stroke="#292820"
        strokeWidth="4"
      />
      {/* Bandana */}
      <path d="M46 114 L68 134 L90 114 Z" fill="#356B50" stroke="#292820" strokeWidth="3.5" strokeLinejoin="round" />
      {/* Head */}
      <rect x="38" y="54" width="60" height="58" rx="26" fill="#F3BA8A" stroke="#292820" strokeWidth="4.5" />
      {/* Spiky Hair */}
      <path
        d="M35 66 C34 46 48 36 63 39 L72 30 L80 40 L95 36 C100 47 101 58 98 66 C88 55 48 55 35 66 Z"
        fill="#5C2614"
        stroke="#292820"
        strokeWidth="4"
        strokeLinejoin="round"
      />
      {/* Domino Eye Mask */}
      <path
        d="M39 74 C50 71 63 75 68 78 C73 75 86 71 97 74 L96 90 C85 93 74 90 68 86 C62 90 51 93 40 90 Z"
        fill="#292820"
      />
      <ellipse cx="53" cy="82" rx="6.5" ry="4.5" fill="#F7E9C8" />
      <ellipse cx="83" cy="82" rx="6.5" ry="4.5" fill="#F7E9C8" />
      {/* Mischievous Smirk */}
      <path d="M56 99 Q69 107 82 96" fill="none" stroke="#292820" strokeWidth="3.8" strokeLinecap="round" />
      {/* Loot Bag */}
      <g transform="translate(86, 108) rotate(-10)">
        <path d="M12 12 L28 12 L38 42 C38 48 2 48 2 42 Z" fill="#F4B942" stroke="#292820" strokeWidth="4" strokeLinejoin="round" />
        <path d="M10 6 L30 6 L26 14 L14 14 Z" fill="#F4B942" stroke="#292820" strokeWidth="3.5" strokeLinejoin="round" />
        <text x="20" y="38" textAnchor="middle" fontFamily="Bangers, sans-serif" fontSize="22" fill="#292820">$</text>
      </g>
    </g>

    {/* Police Officer (Right) — Expressive Flat-Vector Character */}
    <g transform="translate(222, 44)">
      {/* Cream Die-Cut Sticker Backing */}
      <circle cx="68" cy="96" r="64" fill="#F7E9C8" stroke="#292820" strokeWidth="5" />
      {/* Uniform Body */}
      <path
        d="M24 156 C26 122 44 114 68 114 C92 114 110 122 112 156 Z"
        fill="#254C39"
        stroke="#292820"
        strokeWidth="4"
      />
      {/* Tie & Gold Badge */}
      <path d="M64 116 L72 116 L70 148 L66 148 Z" fill="#292820" />
      <polygon points="86,126 95,121 104,126 101,137 95,141 89,137" fill="#F4B942" stroke="#292820" strokeWidth="2.5" />
      {/* Head */}
      <rect x="38" y="54" width="60" height="58" rx="26" fill="#F3BA8A" stroke="#292820" strokeWidth="4.5" />
      {/* Police Cap */}
      <path
        d="M31 61 L40 35 L96 35 L105 61 Z"
        fill="#356B50"
        stroke="#292820"
        strokeWidth="4.2"
        strokeLinejoin="round"
      />
      <path d="M33 61 H103 L98 69 H38 Z" fill="#292820" />
      <polygon points="68,39 75,44 72,53 64,53 61,44" fill="#F4B942" stroke="#292820" strokeWidth="2.5" />
      {/* Dark Aviator Shades */}
      <path d="M40 74 H65 L62 90 C60 93 43 93 41 88 Z" fill="#292820" />
      <path d="M71 74 H96 L95 88 C93 93 76 93 74 90 Z" fill="#292820" />
      <line x1="63" y1="77" x2="73" y2="77" stroke="#292820" strokeWidth="4" />
      <line x1="45" y1="78" x2="52" y2="85" stroke="#F7E9C8" strokeWidth="2.5" strokeLinecap="round" />
      <line x1="76" y1="78" x2="83" y2="85" stroke="#F7E9C8" strokeWidth="2.5" strokeLinecap="round" />
      {/* Determined Frown */}
      <path d="M58 101 Q68 96 78 101" fill="none" stroke="#292820" strokeWidth="3.8" strokeLinecap="round" />
    </g>

    {/* Jagged Cream Lightning Bolt Center Divider */}
    <polygon
      points="204,0 176,82 212,92 164,176 200,186 164,260 188,260 226,174 190,164 236,80 200,70 224,0"
      fill="#F7E9C8"
      stroke="#292820"
      strokeWidth="6"
      strokeLinejoin="round"
    />
  </svg>
);
