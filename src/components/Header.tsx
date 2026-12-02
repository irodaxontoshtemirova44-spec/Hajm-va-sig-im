import React from 'react';
import {
  ArrowLeft,
  Moon,
  Settings,
  Sun,
  Volume2,
  VolumeX,
} from 'lucide-react';
import { Language, ThemeMode } from '../types';
import { UI_TEXT } from '../i18n/translations';
import { Mascot } from './Mascot';

interface HeaderProps {
  lang: Language;
  onChangeLang: (lang: Language) => void;
  theme: ThemeMode;
  onToggleTheme: () => void;
  muted: boolean;
  onToggleMute: () => void;
  showBackToMap: boolean;
  onBackToMap: () => void;
  onOpenSettings: () => void;
  studentName?: string;
}

const LANG_OPTIONS: { code: Language; flag: string; label: string }[] = [
  { code: 'uz', flag: '🇺🇿', label: "O'zbek" },
  { code: 'ru', flag: '🇷🇺', label: 'Русский' },
  { code: 'en', flag: '🇬🇧', label: 'English' },
];

export const Header: React.FC<HeaderProps> = ({
  lang,
  onChangeLang,
  theme,
  onToggleTheme,
  muted,
  onToggleMute,
  showBackToMap,
  onBackToMap,
  onOpenSettings,
  studentName,
}) => {
  return (
    <header className="no-print sticky top-0 z-30 border-b border-sky-200/80 bg-white/95 px-3 py-2.5 shadow-xs dark:border-sky-900/80 dark:bg-slate-900/95 sm:px-6">
      <div className="mx-auto flex max-w-6xl flex-wrap items-center justify-between gap-2.5">
        {/* Left: Brand or Back to Map */}
        <div className="flex items-center gap-2.5">
          {showBackToMap ? (
            <button
              type="button"
              onClick={onBackToMap}
              className="inline-flex min-h-10 cursor-pointer items-center gap-1.5 rounded-xl border border-sky-200 bg-sky-50 px-3 py-1.5 text-sm font-bold text-sky-900 transition-colors hover:bg-sky-100 focus-visible:ring-2 focus-visible:ring-sky-500 focus-visible:outline-none dark:border-sky-800 dark:bg-sky-950 dark:text-sky-100 dark:hover:bg-sky-900"
            >
              <ArrowLeft className="h-4 w-4 shrink-0" />
              <span className="whitespace-nowrap">{UI_TEXT.backToMap[lang]}</span>
            </button>
          ) : null}

          <div className="flex items-center gap-2">
            <Mascot size={36} mood="happy" />
            <div className="leading-tight">
              <div className="font-display text-base font-extrabold text-sky-900 sm:text-lg dark:text-sky-100">
                {UI_TEXT.appName[lang]}
              </div>
              {studentName ? (
                <div className="text-xs font-semibold text-sky-700 dark:text-sky-300">
                  {studentName}
                </div>
              ) : null}
            </div>
          </div>
        </div>

        {/* Center/Right: Language switcher + utilities */}
        <div className="flex flex-wrap items-center gap-2">
          <div
            role="group"
            aria-label="Language switcher"
            className="flex items-center rounded-xl border border-sky-200 bg-sky-50 p-0.5 dark:border-sky-800 dark:bg-slate-800"
          >
            {LANG_OPTIONS.map((opt) => {
              const active = lang === opt.code;
              return (
                <button
                  key={opt.code}
                  type="button"
                  onClick={() => onChangeLang(opt.code)}
                  className={`min-h-9 cursor-pointer rounded-lg px-2.5 py-1 text-xs font-bold whitespace-nowrap transition-colors focus-visible:ring-2 focus-visible:ring-sky-500 focus-visible:outline-none sm:text-sm ${
                    active
                      ? 'bg-sky-600 text-white shadow-xs'
                      : 'text-slate-700 hover:bg-sky-100 dark:text-slate-200 dark:hover:bg-slate-700'
                  }`}
                >
                  <span className="mr-1" aria-hidden="true">
                    {opt.flag}
                  </span>
                  {opt.label}
                </button>
              );
            })}
          </div>

          <button
            type="button"
            onClick={onToggleTheme}
            aria-label={theme === 'dark' ? 'Switch to light mode' : 'Switch to dark mode'}
            className="inline-flex h-10 w-10 cursor-pointer items-center justify-center rounded-xl border border-sky-200 bg-white text-slate-700 transition-colors hover:bg-sky-50 focus-visible:ring-2 focus-visible:ring-sky-500 focus-visible:outline-none dark:border-sky-800 dark:bg-slate-800 dark:text-amber-300 dark:hover:bg-slate-700"
          >
            {theme === 'dark' ? <Sun className="h-5 w-5" /> : <Moon className="h-5 w-5" />}
          </button>

          <button
            type="button"
            onClick={onToggleMute}
            aria-label={muted ? 'Unmute sounds' : 'Mute sounds'}
            className="inline-flex h-10 w-10 cursor-pointer items-center justify-center rounded-xl border border-sky-200 bg-white text-slate-700 transition-colors hover:bg-sky-50 focus-visible:ring-2 focus-visible:ring-sky-500 focus-visible:outline-none dark:border-sky-800 dark:bg-slate-800 dark:text-sky-200 dark:hover:bg-slate-700"
          >
            {muted ? <VolumeX className="h-5 w-5 text-rose-500" /> : <Volume2 className="h-5 w-5" />}
          </button>

          <button
            type="button"
            onClick={onOpenSettings}
            aria-label={UI_TEXT.settingsTitle[lang]}
            className="inline-flex h-10 w-10 cursor-pointer items-center justify-center rounded-xl border border-sky-200 bg-white text-slate-700 transition-colors hover:bg-sky-50 focus-visible:ring-2 focus-visible:ring-sky-500 focus-visible:outline-none dark:border-sky-800 dark:bg-slate-800 dark:text-sky-200 dark:hover:bg-slate-700"
          >
            <Settings className="h-5 w-5" />
          </button>
        </div>
      </div>
    </header>
  );
};
