import { motion } from 'framer-motion';

export interface LabMascotProps {
  mood?: 'happy' | 'excited' | 'encourage';
  size?: 'sm' | 'md' | 'lg';
  className?: string;
}

const SIZE_CLASSES: Record<NonNullable<LabMascotProps['size']>, string> = {
  sm: 'h-11 w-11',
  md: 'h-16 w-16',
  lg: 'h-24 w-24',
};

/**
 * Playful MedTech Erlenmeyer-flask mascot with mood-adaptive facial expressions and accents.
 */
export function LabMascot({
  mood = 'happy',
  size = 'md',
  className = '',
}: LabMascotProps) {
  const sizeClass = SIZE_CLASSES[size];

  return (
    <motion.div
      aria-hidden="true"
      animate={mood === 'excited' ? { y: [0, -5, 0] } : { y: [0, -2, 0] }}
      transition={{ duration: mood === 'excited' ? 1.8 : 3, repeat: Infinity, ease: 'easeInOut' }}
      className={`inline-flex shrink-0 items-center justify-center ${sizeClass} ${className}`}
    >
      <svg
        viewBox="0 0 100 100"
        fill="none"
        xmlns="http://www.w3.org/2000/svg"
        className="h-full w-full drop-shadow-sm"
      >
        {/* Ambient celebration sparkles */}
        {mood === 'excited' && (
          <>
            <path
              d="M18 24 L20 18 L22 24 L28 26 L22 28 L20 34 L18 28 L12 26 Z"
              fill="#10B981"
            />
            <path
              d="M82 22 L83.5 17 L85 22 L90 23.5 L85 25 L83.5 30 L82 25 L77 23.5 Z"
              fill="#F43F5E"
            />
            <circle cx="78" cy="40" r="3" fill="#8B5CF6" />
          </>
        )}

        {mood === 'encourage' && (
          <circle cx="80" cy="24" r="5" fill="#F43F5E" fillOpacity="0.25" />
        )}

        {/* Flask neck & glass body */}
        <path
          d="M40 16 H60 V33 L82 74 C85 80 81 88 74 88 H26 C19 88 15 80 18 74 L40 33 V16 Z"
          className="fill-white dark:fill-[#231C38]"
          stroke="#7C3AED"
          strokeWidth="4"
          strokeLinejoin="round"
        />

        {/* Purple top rim */}
        <rect x="35" y="11" width="30" height="7" rx="3.5" fill="#7C3AED" />

        {/* Mint reagent liquid */}
        <path
          d="M27 57 C36 53 45 60 54 57 C62 54 68 56 73 58 L80 73 C82 78 79 84 73 84 H27 C21 84 18 78 20 73 L27 57 Z"
          fill="#10B981"
          fillOpacity="0.88"
        />

        {/* Rising bubbles */}
        <circle cx="34" cy="48" r="2.5" fill="#8B5CF6" fillOpacity="0.65" />
        <circle cx="65" cy="45" r="2" fill="#10B981" fillOpacity="0.8" />
        <circle cx="50" cy="27" r="2" fill="#8B5CF6" fillOpacity="0.5" />

        {/* Friendly eyes */}
        {mood === 'excited' ? (
          <>
            <path
              d="M36 47 Q40 42 44 47"
              stroke="#1A152E"
              className="dark:stroke-[#F8FAFC]"
              strokeWidth="3"
              strokeLinecap="round"
            />
            <path
              d="M56 47 Q60 42 64 47"
              stroke="#1A152E"
              className="dark:stroke-[#F8FAFC]"
              strokeWidth="3"
              strokeLinecap="round"
            />
          </>
        ) : mood === 'encourage' ? (
          <>
            <circle cx="40" cy="46" r="3" className="fill-[#1A152E] dark:fill-[#F8FAFC]" />
            <path
              d="M56 46 Q60 43 64 46"
              stroke="#1A152E"
              className="dark:stroke-[#F8FAFC]"
              strokeWidth="2.8"
              strokeLinecap="round"
            />
          </>
        ) : (
          <>
            <circle cx="40" cy="46" r="3.2" className="fill-[#1A152E] dark:fill-[#F8FAFC]" />
            <circle cx="60" cy="46" r="3.2" className="fill-[#1A152E] dark:fill-[#F8FAFC]" />
            <circle cx="41" cy="44.8" r="1" fill="#FFFFFF" />
            <circle cx="61" cy="44.8" r="1" fill="#FFFFFF" />
          </>
        )}

        {/* Rosy cheeks */}
        <circle cx="33" cy="52" r="3" fill="#F43F5E" fillOpacity="0.35" />
        <circle cx="67" cy="52" r="3" fill="#F43F5E" fillOpacity="0.35" />

        {/* Mouth */}
        {mood === 'excited' ? (
          <path
            d="M42 63 Q50 74 58 63 Z"
            fill="#1A152E"
            stroke="#1A152E"
            strokeWidth="2"
            strokeLinejoin="round"
          />
        ) : mood === 'encourage' ? (
          <path
            d="M44 65 Q50 70 56 65"
            stroke="#1A152E"
            strokeWidth="3"
            strokeLinecap="round"
          />
        ) : (
          <path
            d="M43 64 Q50 71 57 64"
            stroke="#1A152E"
            strokeWidth="3"
            strokeLinecap="round"
          />
        )}
      </svg>
    </motion.div>
  );
}
