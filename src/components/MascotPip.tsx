import React from 'react';
import { motion } from 'motion/react';
import { MascotMood } from '../types';

interface MascotPipProps {
  mood?: MascotMood;
  size?: 'sm' | 'md' | 'lg';
  className?: string;
}

export const MascotPip: React.FC<MascotPipProps> = ({
  mood = 'welcoming',
  size = 'md',
  className = '',
}) => {
  const dimensions =
    size === 'sm' ? 'w-14 h-16' : size === 'lg' ? 'w-32 h-36 sm:w-36 sm:h-40' : 'w-20 h-24';

  const bodyTransition =
    mood === 'celebrating'
      ? { y: [0, -6, 0], rotate: [0, -2, 2, 0] }
      : mood === 'thinking'
      ? { y: [0, -3, 0], rotate: [0, -2, -2, 0] }
      : mood === 'curious'
      ? { y: [0, -4, 0], rotate: [0, 3, 0] }
      : { y: [0, -4, 0], rotate: [0, 0.8, -0.8, 0] };

  return (
    <motion.div
      className={`relative inline-flex items-center justify-center select-none shrink-0 ${dimensions} ${className}`}
      animate={bodyTransition}
      transition={{
        duration: mood === 'celebrating' ? 1.8 : 3.4,
        repeat: Infinity,
        ease: 'easeInOut',
      }}
      aria-label={`Pip the Be Bodywise companion (${mood})`}
      role="img"
    >
      <svg
        viewBox="0 0 140 156"
        fill="none"
        xmlns="http://www.w3.org/2000/svg"
        className="w-full h-full drop-shadow-[0_10px_18px_rgba(21,87,176,0.16)]"
      >
        {mood === 'celebrating' && (
          <g>
            <circle cx="22" cy="36" r="4" fill="#60A5FA" />
            <circle cx="118" cy="32" r="4.5" fill="#A78BFA" />
            <circle cx="124" cy="72" r="3" fill="#1557B0" />
            <circle cx="16" cy="76" r="3.5" fill="#93C5FD" />
          </g>
        )}

        {/* Ground soft shadow */}
        <ellipse cx="70" cy="146" rx="34" ry="6" fill="#0E2F5C" fillOpacity="0.1" />

        {/* Little botanical drop sprout in Be Bodywise blue & lavender */}
        <path
          d="M70 28C70 16 79 8 90 10C87 21 79 26 70 28Z"
          fill="#1557B0"
        />
        <path
          d="M70 28C66 19 57 14 49 17C53 25 61 28 70 28Z"
          fill="#7C6EE6"
        />

        {/* Main soft rounded droplet body in Be Bodywise soft royal blue */}
        <path
          d="M70 26C95 26 116 55 116 89C116 121 96 139 70 139C44 139 24 121 24 89C24 55 45 26 70 26Z"
          fill="#3B7DDD"
        />

        {/* Crisp white belly patch */}
        <path
          d="M70 72C88 72 101 87 101 107C101 124 87 135 70 135C53 135 39 124 39 107C39 87 52 72 70 72Z"
          fill="#FFFFFF"
        />

        {/* Subtle hand nubs */}
        <ellipse
          cx="23"
          cy="94"
          rx="8"
          ry="6"
          transform={mood === 'welcoming' ? 'rotate(-24 23 94)' : 'rotate(12 23 94)'}
          fill="#2D6BC7"
        />
        <ellipse
          cx="117"
          cy="94"
          rx="8"
          ry="6"
          transform={mood === 'welcoming' ? 'rotate(24 117 94)' : 'rotate(-12 117 94)'}
          fill="#2D6BC7"
        />

        {/* Soft lavender cheeks */}
        <ellipse cx="44" cy="83" rx="8" ry="5" fill="#C4B5FD" fillOpacity="0.82" />
        <ellipse cx="96" cy="83" rx="8" ry="5" fill="#C4B5FD" fillOpacity="0.82" />

        {/* Eyebrows based on mood */}
        {mood === 'curious' && (
          <>
            <path d="M44 62Q51 57 58 61" stroke="#0E2F5C" strokeWidth="2.4" strokeLinecap="round" />
            <path d="M82 58Q89 53 96 57" stroke="#0E2F5C" strokeWidth="2.4" strokeLinecap="round" />
          </>
        )}
        {mood === 'empathetic' && (
          <>
            <path d="M43 62Q50 64 56 59" stroke="#0E2F5C" strokeWidth="2.4" strokeLinecap="round" />
            <path d="M84 59Q90 64 97 62" stroke="#0E2F5C" strokeWidth="2.4" strokeLinecap="round" />
          </>
        )}

        {/* Eyes */}
        {mood === 'happy' || mood === 'celebrating' ? (
          <>
            <path
              d="M44 74C46 68 54 68 56 74"
              stroke="#0E2F5C"
              strokeWidth="3.2"
              strokeLinecap="round"
            />
            <path
              d="M84 74C86 68 94 68 96 74"
              stroke="#0E2F5C"
              strokeWidth="3.2"
              strokeLinecap="round"
            />
          </>
        ) : (
          <>
            <motion.g
              animate={{ scaleY: [1, 1, 0.12, 1] }}
              transition={{ duration: 4.5, repeat: Infinity, times: [0, 0.92, 0.96, 1] }}
              style={{ transformOrigin: '50px 72px' }}
            >
              <circle
                cx={mood === 'thinking' ? 52 : 50}
                cy={mood === 'thinking' ? 70 : 72}
                r="6"
                fill="#0E2F5C"
              />
              <circle
                cx={mood === 'thinking' ? 54 : 52}
                cy={mood === 'thinking' ? 68 : 70}
                r="2"
                fill="#FFFFFF"
              />
            </motion.g>
            <motion.g
              animate={{ scaleY: [1, 1, 0.12, 1] }}
              transition={{ duration: 4.5, repeat: Infinity, times: [0, 0.92, 0.96, 1] }}
              style={{ transformOrigin: '90px 72px' }}
            >
              <circle
                cx={mood === 'thinking' ? 92 : 90}
                cy={mood === 'thinking' ? 70 : 72}
                r="6"
                fill="#0E2F5C"
              />
              <circle
                cx={mood === 'thinking' ? 94 : 92}
                cy={mood === 'thinking' ? 68 : 70}
                r="2"
                fill="#FFFFFF"
              />
            </motion.g>
          </>
        )}

        {/* Mouth */}
        {mood === 'welcoming' && (
          <path
            d="M61 84C64 90 76 90 79 84"
            stroke="#0E2F5C"
            strokeWidth="3"
            strokeLinecap="round"
          />
        )}
        {(mood === 'happy' || mood === 'celebrating') && (
          <path
            d="M59 83C62 93 78 93 81 83Z"
            fill="#1557B0"
            stroke="#0E2F5C"
            strokeWidth="2"
            strokeLinejoin="round"
          />
        )}
        {mood === 'curious' && (
          <ellipse cx="70" cy="86" rx="4" ry="4.5" fill="#0E2F5C" />
        )}
        {mood === 'thinking' && (
          <path
            d="M63 86Q70 84 77 86"
            stroke="#0E2F5C"
            strokeWidth="2.8"
            strokeLinecap="round"
          />
        )}
        {mood === 'empathetic' && (
          <path
            d="M62 87Q70 84 78 87"
            stroke="#0E2F5C"
            strokeWidth="2.6"
            strokeLinecap="round"
          />
        )}
      </svg>
    </motion.div>
  );
};

interface MascotBubbleProps {
  mood?: MascotMood;
  name?: string;
  message: string;
  subtext?: string;
  actionLabel?: string;
  onAction?: () => void;
  size?: 'sm' | 'md';
}

export const MascotBubble: React.FC<MascotBubbleProps> = ({
  mood = 'happy',
  name = 'Pip · Be Bodywise Companion',
  message,
  subtext,
  actionLabel,
  onAction,
  size = 'sm',
}) => {
  return (
    <div className="flex flex-col sm:flex-row items-start sm:items-center gap-4 rounded-2xl bg-[#F6F8FB] border border-[#DCE6F5] p-5 sm:p-6">
      <div className="flex items-center gap-3 shrink-0">
        <MascotPip mood={mood} size={size} />
      </div>
      <div className="flex-1 min-w-0">
        <p className="text-xs font-semibold text-[#1557B0] mb-1">{name}</p>
        <p className="text-base font-medium text-[#0F172A] leading-relaxed">{message}</p>
        {subtext && <p className="text-sm text-[#475569] mt-1 leading-relaxed">{subtext}</p>}
      </div>
      {actionLabel && onAction && (
        <button
          type="button"
          onClick={onAction}
          className="px-4 py-2 rounded-xl bg-[#1557B0] text-white text-sm font-medium hover:bg-[#0E2F5C] transition-colors whitespace-nowrap shrink-0 cursor-pointer"
        >
          {actionLabel}
        </button>
      )}
    </div>
  );
};
