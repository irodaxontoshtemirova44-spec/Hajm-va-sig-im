import React, { useMemo, useState } from 'react';
import { Award, CheckCircle2, Droplets, Lock, Star } from 'lucide-react';
import { Language, StationId, StudentProfile } from '../types';
import {
  DAILY_TEASERS,
  UI_TEXT,
  WATER_FACTS,
} from '../i18n/translations';
import { Mascot } from './Mascot';
import { sound } from '../utils/sound';

interface LearningMapProps {
  profile: StudentProfile;
  onSelectStation: (station: StationId) => void;
  onSolveDailyTeaser: () => void;
}

const STATION_LIST: {
  id: StationId;
  emoji: string;
  accent: string;
}[] = [
  { id: 'learn', emoji: '📘', accent: 'from-sky-500 to-cyan-500' },
  { id: 'practice', emoji: '✏️', accent: 'from-teal-500 to-emerald-500' },
  { id: 'games', emoji: '🎮', accent: 'from-indigo-500 to-sky-500' },
  { id: 'cases', emoji: '🧩', accent: 'from-amber-500 to-orange-500' },
  { id: 'test', emoji: '📝', accent: 'from-violet-500 to-fuchsia-500' },
  { id: 'results', emoji: '🏆', accent: 'from-emerald-500 to-teal-500' },
];

export const LearningMap: React.FC<LearningMapProps> = ({
  profile,
  onSelectStation,
  onSolveDailyTeaser,
}) => {
  const lang: Language = profile.language;

  // Deterministic daily teaser & water fact based on calendar day
  const dayIndex = useMemo(() => {
    const now = new Date();
    return Math.floor(now.getTime() / 86400000);
  }, []);

  const todayKey = useMemo(() => new Date().toISOString().slice(0, 10), []);
  const teaser = DAILY_TEASERS[dayIndex % DAILY_TEASERS.length];
  const waterFact = WATER_FACTS[lang][dayIndex % WATER_FACTS[lang].length];

  const [teaserChoice, setTeaserChoice] = useState<number | null>(null);
  const teaserSolvedToday = profile.dailyTeaserSolvedDate === todayKey;

  const isUnlocked = (id: StationId): boolean => {
    if (profile.teacherUnlocked) return true;
    switch (id) {
      case 'learn':
        return true;
      case 'practice':
        return profile.completedLessons.length >= 1;
      case 'games':
        return profile.practiceSolved >= 2;
      case 'cases':
        return Object.values(profile.gamesPlayed).reduce((s, v) => s + v, 0) >= 1;
      case 'test':
        return profile.completedCases.length >= 1;
      case 'results':
        return profile.testHistory.length >= 1;
    }
  };

  const isCompleted = (id: StationId): boolean => {
    switch (id) {
      case 'learn':
        return profile.completedLessons.length >= 5;
      case 'practice':
        return profile.practiceSolved >= 5;
      case 'games':
        return Object.keys(profile.gamesPlayed).length >= 3;
      case 'cases':
        return profile.completedCases.length >= 2;
      case 'test':
        return profile.testHistory.some((t) => t.percent >= 56);
      case 'results':
        return profile.testHistory.some((t) => t.percent >= 86);
    }
  };

  const overallPercent = useMemo(() => {
    const parts = [
      Math.min(1, profile.completedLessons.length / 5),
      Math.min(1, profile.practiceSolved / 5),
      Math.min(1, Object.keys(profile.gamesPlayed).length / 5),
      Math.min(1, profile.completedCases.length / 5),
      profile.testHistory.length > 0 ? 1 : 0,
    ];
    return Math.round((parts.reduce((a, b) => a + b, 0) / parts.length) * 100);
  }, [profile]);

  const greeting = {
    uz: `Salom, ${profile.name}! Suv dunyosi xaritasiga xush kelibsiz!`,
    ru: `Привет, ${profile.name}! Добро пожаловать на подводную карту!`,
    en: `Hi, ${profile.name}! Welcome to the Underwater Adventure Map!`,
  }[lang];

  return (
    <div className="mx-auto max-w-6xl space-y-6 px-4 py-6">
      {/* Top Summary Banner */}
      <section className="rounded-3xl border border-sky-200 bg-white p-5 shadow-sm dark:border-sky-800/80 dark:bg-slate-900 sm:p-6">
        <div className="flex flex-col gap-5 lg:flex-row lg:items-center lg:justify-between">
          <div className="flex items-center gap-4">
            <Mascot mood="cheering" size={76} className="animate-float-slow" />
            <div>
              <h1 className="font-display text-2xl font-extrabold text-slate-900 sm:text-3xl dark:text-white">
                {greeting}
              </h1>
              <p className="mt-1 text-sm font-semibold text-sky-700 dark:text-sky-300">
                {profile.className ? `${profile.className} · ` : ''}
                {UI_TEXT.appSubtitle[lang]}
              </p>
            </div>
          </div>

          <div className="grid grid-cols-3 gap-3 sm:min-w-[340px]">
            <div className="rounded-2xl border border-sky-100 bg-sky-50/80 p-3 text-center dark:border-sky-900 dark:bg-sky-950/60">
              <div className="text-xs font-bold text-slate-600 dark:text-slate-300">
                {UI_TEXT.overallProgress[lang]}
              </div>
              <div className="font-math mt-1 text-2xl font-extrabold text-sky-700 dark:text-sky-300">
                {overallPercent}%
              </div>
            </div>

            <div className="rounded-2xl border border-amber-200/80 bg-amber-50/80 p-3 text-center dark:border-amber-900/60 dark:bg-amber-950/40">
              <div className="flex items-center justify-center gap-1 text-xs font-bold text-amber-800 dark:text-amber-300">
                <Star className="h-3.5 w-3.5 fill-amber-400 text-amber-500" />
                {UI_TEXT.starsLabel[lang]}
              </div>
              <div className="font-math mt-1 text-2xl font-extrabold text-amber-700 dark:text-amber-300">
                {profile.stars}
              </div>
            </div>

            <div className="rounded-2xl border border-emerald-200/80 bg-emerald-50/80 p-3 text-center dark:border-emerald-900/60 dark:bg-emerald-950/40">
              <div className="flex items-center justify-center gap-1 text-xs font-bold text-emerald-800 dark:text-emerald-300">
                <Award className="h-3.5 w-3.5" />
                {UI_TEXT.badgesLabel[lang]}
              </div>
              <div className="font-math mt-1 text-2xl font-extrabold text-emerald-700 dark:text-emerald-300">
                {profile.badges.length}/7
              </div>
            </div>
          </div>
        </div>

        {/* Overall progress bar */}
        <div className="mt-4 h-3.5 w-full overflow-hidden rounded-full bg-sky-100 dark:bg-slate-800">
          <div
            className="h-full rounded-full bg-gradient-to-r from-sky-500 via-cyan-500 to-emerald-500 transition-all duration-500"
            style={{ width: `${Math.max(4, overallPercent)}%` }}
          />
        </div>
      </section>

      {/* Underwater Adventure Stations Grid */}
      <section aria-label="Adventure Stations">
        <div className="grid gap-4 sm:grid-cols-2 lg:grid-cols-3">
          {STATION_LIST.map((st, idx) => {
            const unlocked = isUnlocked(st.id);
            const done = isCompleted(st.id);
            return (
              <button
                key={st.id}
                type="button"
                disabled={!unlocked}
                onClick={() => onSelectStation(st.id)}
                className={`group relative flex min-h-40 cursor-pointer flex-col justify-between rounded-3xl border p-5 text-left transition-all focus-visible:ring-2 focus-visible:ring-sky-500 focus-visible:outline-none ${
                  unlocked
                    ? 'border-sky-200 bg-white shadow-sm hover:-translate-y-0.5 hover:border-sky-400 hover:shadow-md dark:border-sky-800/80 dark:bg-slate-900 dark:hover:border-sky-500'
                    : 'cursor-not-allowed border-slate-200 bg-slate-100/80 opacity-75 dark:border-slate-800 dark:bg-slate-900/50'
                }`}
              >
                <div className="flex items-start justify-between gap-3">
                  <div
                    className={`flex h-14 w-14 items-center justify-center rounded-2xl bg-gradient-to-br text-3xl shadow-xs ${
                      unlocked ? st.accent : 'from-slate-300 to-slate-400 dark:from-slate-700 dark:to-slate-800'
                    }`}
                  >
                    <span aria-hidden="true">{st.emoji}</span>
                  </div>

                  <div className="flex items-center gap-1.5 text-xs font-bold">
                    {!unlocked ? (
                      <span className="inline-flex items-center gap-1 text-slate-500 dark:text-slate-400">
                        <Lock className="h-4 w-4" />
                      </span>
                    ) : done ? (
                      <span className="inline-flex items-center gap-1 text-emerald-600 dark:text-emerald-400">
                        <CheckCircle2 className="h-5 w-5" />
                      </span>
                    ) : (
                      <span className="font-math text-sky-600 dark:text-sky-400">
                        0{idx + 1}
                      </span>
                    )}
                  </div>
                </div>

                <div className="mt-4">
                  <h2 className="font-display text-xl font-extrabold text-slate-900 group-hover:text-sky-700 dark:text-white dark:group-hover:text-sky-300">
                    {UI_TEXT.stations[st.id][lang]}
                  </h2>
                  <p className="mt-1 text-sm leading-snug text-slate-600 dark:text-slate-300">
                    {unlocked ? UI_TEXT.stationDesc[st.id][lang] : UI_TEXT.stationLocked[lang]}
                  </p>
                </div>
              </button>
            );
          })}
        </div>
      </section>

      {/* Bottom Row: Daily Brain Teaser & Water Fact */}
      <section className="grid gap-4 lg:grid-cols-2">
        {/* Daily Brain Teaser */}
        <div className="rounded-3xl border border-amber-200 bg-white p-5 shadow-sm dark:border-amber-900/60 dark:bg-slate-900">
          <div className="flex items-center justify-between gap-2">
            <h3 className="font-display text-lg font-extrabold text-amber-800 dark:text-amber-300">
              💡 {UI_TEXT.dailyTeaserTitle[lang]}
            </h3>
            {teaserSolvedToday ? (
              <span className="text-xs font-bold text-emerald-600 dark:text-emerald-400">
                ✓ +2 ⭐
              </span>
            ) : null}
          </div>
          <p className="mt-2 font-semibold text-slate-800 dark:text-slate-100">
            {teaser.question[lang]}
          </p>

          <div className="mt-3 flex flex-wrap gap-2">
            {teaser.options[lang].map((opt, idx) => {
              const selected = teaserChoice === idx;
              const isCorrect = idx === teaser.correctIndex;
              const showRes = teaserChoice !== null || teaserSolvedToday;
              let cls =
                'border-sky-200 bg-sky-50 text-slate-800 hover:bg-sky-100 dark:border-sky-800 dark:bg-slate-800 dark:text-slate-100';
              if (showRes && isCorrect) {
                cls =
                  'border-emerald-500 bg-emerald-100 text-emerald-900 dark:bg-emerald-900/60 dark:text-emerald-100';
              } else if (selected && !isCorrect) {
                cls =
                  'border-rose-400 bg-rose-100 text-rose-900 dark:bg-rose-900/50 dark:text-rose-100';
              }
              return (
                <button
                  key={opt}
                  type="button"
                  disabled={teaserSolvedToday}
                  onClick={() => {
                    setTeaserChoice(idx);
                    if (idx === teaser.correctIndex) {
                      sound.playSplash();
                      if (!teaserSolvedToday) onSolveDailyTeaser();
                    } else {
                      sound.playBloop();
                    }
                  }}
                  className={`min-h-10 cursor-pointer rounded-xl border px-3.5 py-1.5 text-sm font-bold transition-colors ${cls}`}
                >
                  {opt}
                </button>
              );
            })}
          </div>

          {(teaserChoice !== null || teaserSolvedToday) ? (
            <p className="mt-3 text-sm font-semibold text-sky-800 dark:text-sky-200">
              {teaser.explanation[lang]}
            </p>
          ) : null}
        </div>

        {/* Water Fact Card */}
        <div className="flex flex-col justify-between rounded-3xl border border-cyan-200 bg-gradient-to-br from-cyan-50 to-sky-50 p-5 shadow-sm dark:border-cyan-900/70 dark:from-slate-900 dark:to-sky-950/60">
          <div>
            <div className="flex items-center gap-2 font-display text-lg font-extrabold text-cyan-800 dark:text-cyan-300">
              <Droplets className="h-5 w-5" />
              {UI_TEXT.waterFactTitle[lang]}
            </div>
            <p className="mt-2.5 text-base leading-relaxed font-semibold text-slate-800 dark:text-slate-100">
              {waterFact}
            </p>
          </div>

          <p className="mt-4 border-t border-cyan-200/70 pt-3 text-xs leading-relaxed text-cyan-900/80 dark:border-cyan-900 dark:text-cyan-200/80">
            {UI_TEXT.termsGlossary[lang]}
          </p>
        </div>
      </section>
    </div>
  );
};
