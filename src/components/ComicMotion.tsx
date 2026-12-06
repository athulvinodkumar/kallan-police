import React, { useMemo } from 'react';
import { motion } from 'motion/react';

const CONFETTI_COLORS = ['#F4B942', '#356B50', '#E87955', '#F7E9C8'];

/** Flat-vector comic confetti burst (zero gradients, thick ink borders) */
export const ComicConfettiBurst: React.FC<{ count?: number }> = ({ count = 20 }) => {
  const pieces = useMemo(() => {
    return Array.from({ length: count }, (_, i) => {
      const angle = (i / count) * Math.PI * 2 + (i % 3) * 0.18;
      const dist = 90 + (i % 5) * 34;
      const tx = Math.cos(angle) * dist;
      const ty = Math.sin(angle) * dist - 30;
      const rot = (i % 2 === 0 ? 1 : -1) * (140 + (i % 4) * 60);
      const size = 10 + (i % 3) * 4;
      const color = CONFETTI_COLORS[i % CONFETTI_COLORS.length];
      const isRound = i % 4 === 0;
      return { id: i, tx, ty, rot, size, color, isRound };
    });
  }, [count]);

  return (
    <div
      className="pointer-events-none fixed inset-0 z-40 overflow-hidden flex items-center justify-center"
      aria-hidden="true"
    >
      {pieces.map((p) => (
        <motion.div
          key={p.id}
          initial={{ x: 0, y: -40, scale: 0, rotate: 0, opacity: 1 }}
          animate={{
            x: p.tx,
            y: [p.ty * 0.4, p.ty + 110],
            scale: [0, 1.15, 0.9],
            rotate: p.rot,
            opacity: [1, 1, 0],
          }}
          transition={{
            duration: 1.15,
            ease: [0.16, 1, 0.3, 1],
            delay: (p.id % 5) * 0.025,
          }}
          style={{
            width: p.size,
            height: p.size,
            backgroundColor: p.color,
            borderRadius: p.isRound ? '9999px' : '3px',
            border: '2.5px solid #292820',
            boxShadow: '2px 2px 0 #292820',
            position: 'absolute',
          }}
        />
      ))}
    </div>
  );
};

/** Slamming Comic Stamp / Badge Entrance */
export const ComicStampSlam: React.FC<{
  children: React.ReactNode;
  className?: string;
  rotate?: number;
}> = ({ children, className = '', rotate = -2 }) => (
  <motion.div
    initial={{ scale: 2.1, rotate: rotate - 8, opacity: 0 }}
    animate={{ scale: 1, rotate, opacity: 1 }}
    transition={{
      type: 'spring',
      stiffness: 460,
      damping: 22,
      mass: 0.9,
    }}
    className={className}
  >
    {children}
  </motion.div>
);

/** Smooth Bouncy Panel Entrance */
export const ComicPopIn: React.FC<{
  children: React.ReactNode;
  delay?: number;
  className?: string;
}> = ({ children, delay = 0, className = '' }) => (
  <motion.div
    initial={{ opacity: 0, y: 18, scale: 0.95 }}
    animate={{ opacity: 1, y: 0, scale: 1 }}
    transition={{
      type: 'spring',
      stiffness: 380,
      damping: 26,
      delay,
    }}
    className={className}
  >
    {children}
  </motion.div>
);

/** Staggered Grid / List Container */
export const ComicStaggerContainer: React.FC<{
  children: React.ReactNode;
  className?: string;
}> = ({ children, className = '' }) => (
  <motion.div
    initial="hidden"
    animate="show"
    variants={{
      hidden: {},
      show: {
        transition: {
          staggerChildren: 0.045,
        },
      },
    }}
    className={className}
  >
    {children}
  </motion.div>
);

export const comicStaggerItemVariants = {
  hidden: { opacity: 0, y: 14, scale: 0.94 },
  show: {
    opacity: 1,
    y: 0,
    scale: 1,
    transition: {
      type: 'spring' as const,
      stiffness: 400,
      damping: 25,
    },
  },
};
