import React from 'react';
import { Language } from '../types';
import { UI_TEXT } from '../i18n/translations';

export type MascotMood = 'happy' | 'thinking' | 'cheering' | 'oops';

interface MascotProps {
  mood?: MascotMood;
  size?: number;
  className?: string;
}

export const Mascot: React.FC<MascotProps> = ({
  mood = 'happy',
  size = 84,
  className = '',
}) => {
  return (
    <svg
      width={size}
      height={size}
      viewBox="0 0 120 120"
      fill="none"
      xmlns="http://www.w3.org/2000/svg"
      className={`select-none shrink-0 ${className}`}
      aria-hidden="true"
    >
      <defs>
        <linearGradient id="dropBody" x1="28" y1="14" x2="94" y2="108" gradientUnits="userSpaceOnUse">
          <stop offset="0%" stopColor="#67E8F9" />
          <stop offset="52%" stopColor="#0EA5E9" />
          <stop offset="100%" stopColor="#0369A1" />
        </linearGradient>
        <linearGradient id="dropHighlight" x1="36" y1="26" x2="60" y2="66" gradientUnits="userSpaceOnUse">
          <stop offset="0%" stopColor="#FFFFFF" stopOpacity="0.85" />
          <stop offset="100%" stopColor="#FFFFFF" stopOpacity="0" />
        </linearGradient>
      </defs>

      {/* Soft shadow */}
      <ellipse cx="60" cy="111" rx="28" ry="5" fill="#0284C7" fillOpacity="0.2" />

      {/* Teardrop body */}
      <path
        d="M60 10C60 10 22 52 22 76C22 96.9868 39.0132 110 60 110C80.9868 110 98 96.9868 98 76C98 52 60 10 60 10Z"
        fill="url(#dropBody)"
        stroke="#0284C7"
        strokeWidth="3"
      />

      {/* Glossy shine */}
      <path
        d="M46 34C38 45 31 59 31 72C31 76 34 79 37 78C40 77 41 72 42 64C43 54 47 44 52 37C54 34 49 31 46 34Z"
        fill="url(#dropHighlight)"
      />

      {/* Little fins / arms */}
      {mood === 'cheering' ? (
        <>
          <path d="M24 68C14 58 12 48 18 44C23 41 28 50 28 60" fill="#38BDF8" stroke="#0284C7" strokeWidth="2.5" strokeLinecap="round" />
          <path d="M96 68C106 58 108 48 102 44C97 41 92 50 92 60" fill="#38BDF8" stroke="#0284C7" strokeWidth="2.5" strokeLinecap="round" />
        </>
      ) : (
        <>
          <path d="M23 73C16 76 14 82 18 85C22 88 27 83 27 79" fill="#38BDF8" stroke="#0284C7" strokeWidth="2.5" strokeLinecap="round" />
          <path d="M97 73C104 76 106 82 102 85C98 88 93 83 93 79" fill="#38BDF8" stroke="#0284C7" strokeWidth="2.5" strokeLinecap="round" />
        </>
      )}

      {/* Rosy cheeks */}
      <ellipse cx="40" cy="79" rx="5.5" ry="3.2" fill="#FDA4AF" fillOpacity="0.7" />
      <ellipse cx="80" cy="79" rx="5.5" ry="3.2" fill="#FDA4AF" fillOpacity="0.7" />

      {/* Eyes */}
      {mood === 'cheering' ? (
        <>
          <path d="M41 68C44 63 49 63 52 68" stroke="#0C2340" strokeWidth="3.5" strokeLinecap="round" />
          <path d="M68 68C71 63 76 63 79 68" stroke="#0C2340" strokeWidth="3.5" strokeLinecap="round" />
        </>
      ) : mood === 'oops' ? (
        <>
          <circle cx="47" cy="67" r="6.5" fill="#FFFFFF" stroke="#0C2340" strokeWidth="2.5" />
          <circle cx="47" cy="68" r="3" fill="#0C2340" />
          <circle cx="73" cy="67" r="6.5" fill="#FFFFFF" stroke="#0C2340" strokeWidth="2.5" />
          <circle cx="73" cy="68" r="3" fill="#0C2340" />
        </>
      ) : (
        <>
          <circle cx="47" cy="67" r="6.5" fill="#FFFFFF" />
          <circle cx={mood === 'thinking' ? 49 : 47} cy={mood === 'thinking' ? 65 : 67} r="3.6" fill="#0C2340" />
          <circle cx="45.5" cy="65" r="1.4" fill="#FFFFFF" />

          <circle cx="73" cy="67" r="6.5" fill="#FFFFFF" />
          <circle cx={mood === 'thinking' ? 75 : 73} cy={mood === 'thinking' ? 65 : 67} r="3.6" fill="#0C2340" />
          <circle cx="71.5" cy="65" r="1.4" fill="#FFFFFF" />
        </>
      )}

      {/* Mouth */}
      {mood === 'cheering' ? (
        <path d="M48 80C52 89 68 89 72 80Z" fill="#0C2340" stroke="#0C2340" strokeWidth="2" strokeLinejoin="round" />
      ) : mood === 'oops' ? (
        <ellipse cx="60" cy="83" rx="4.5" ry="5.5" fill="#0C2340" />
      ) : mood === 'thinking' ? (
        <path d="M53 82H67" stroke="#0C2340" strokeWidth="3.2" strokeLinecap="round" />
      ) : (
        <path d="M50 80C54 86 66 86 70 80" stroke="#0C2340" strokeWidth="3.2" strokeLinecap="round" />
      )}

      {/* Tiny bubble on top when cheering or thinking */}
      {mood === 'thinking' && (
        <circle cx="98" cy="28" r="6" fill="#BAE6FD" stroke="#0284C7" strokeWidth="2" />
      )}
      {mood === 'cheering' && (
        <>
          <circle cx="20" cy="24" r="5" fill="#FDE047" />
          <circle cx="101" cy="24" r="4.5" fill="#67E8F9" />
        </>
      )}
    </svg>
  );
};

interface MascotBubbleProps {
  lang: Language;
  mood?: MascotMood;
  message: string;
  className?: string;
}

export const MascotBubble: React.FC<MascotBubbleProps> = ({
  lang,
  mood = 'happy',
  message,
  className = '',
}) => {
  return (
    <div
      className={`flex items-start gap-3 rounded-2xl border border-sky-200 bg-sky-50/90 p-4 dark:border-sky-800/70 dark:bg-sky-950/60 ${className}`}
    >
      <Mascot mood={mood} size={60} className="mt-0.5" />
      <div className="min-w-0 flex-1">
        <div className="text-xs font-bold text-sky-700 dark:text-sky-300">
          {UI_TEXT.mascotName[lang]}
        </div>
        <p className="mt-0.5 text-sm leading-relaxed text-slate-800 dark:text-slate-100">
          {message}
        </p>
      </div>
    </div>
  );
};
