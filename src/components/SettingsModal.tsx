import React, { useState } from 'react';
import { BookOpen, KeyRound, RotateCcw, Unlock, Users, X } from 'lucide-react';
import { FontScale, Language, StudentProfile } from '../types';
import { UI_TEXT } from '../i18n/translations';
import { CASE_STUDIES } from '../math/caseStudies';
import { TEST_BANK } from '../math/testBank';
import { formatNumber } from '../math/units';

interface SettingsModalProps {
  profile: StudentProfile;
  onClose: () => void;
  onUpdateProfile: (patch: Partial<StudentProfile>) => void;
  onResetAll: () => void;
  onLaunchTeamMode: () => void;
}

export const SettingsModal: React.FC<SettingsModalProps> = ({
  profile,
  onClose,
  onUpdateProfile,
  onResetAll,
  onLaunchTeamMode,
}) => {
  const lang: Language = profile.language;
  const [pinInput, setPinInput] = useState('');
  const [pinVerified, setPinVerified] = useState(profile.teacherUnlocked);
  const [pinError, setPinError] = useState(false);
  const [confirmReset, setConfirmReset] = useState(false);
  const [showAnswerKey, setShowAnswerKey] = useState(false);

  const checkPin = (e: React.FormEvent) => {
    e.preventDefault();
    if (pinInput.trim() === (profile.teacherPin || '1234')) {
      setPinVerified(true);
      setPinError(false);
    } else {
      setPinError(true);
    }
  };

  return (
    <div
      className="fixed inset-0 z-50 flex items-center justify-center bg-slate-950/60 p-4"
      role="dialog"
      aria-modal="true"
      aria-label={UI_TEXT.settingsTitle[lang]}
    >
      <div className="max-h-[90vh] w-full max-w-lg overflow-y-auto rounded-3xl border border-sky-200 bg-white p-6 shadow-xl dark:border-sky-800 dark:bg-slate-900">
        <div className="flex items-center justify-between border-b border-slate-200 pb-3 dark:border-slate-800">
          <h2 className="font-display text-xl font-extrabold text-slate-900 dark:text-white">
            {UI_TEXT.settingsTitle[lang]}
          </h2>
          <button
            type="button"
            onClick={onClose}
            className="inline-flex h-10 w-10 cursor-pointer items-center justify-center rounded-xl text-slate-500 hover:bg-slate-100 dark:text-slate-300 dark:hover:bg-slate-800"
            aria-label="Close"
          >
            <X className="h-5 w-5" />
          </button>
        </div>

        <div className="mt-5 space-y-5">
          {/* Font size */}
          <div>
            <div className="text-sm font-bold text-slate-700 dark:text-slate-200">
              {UI_TEXT.fontSizeLabel[lang]}
            </div>
            <div className="mt-2 grid grid-cols-2 gap-2">
              {(['normal', 'large'] as FontScale[]).map((fs) => (
                <button
                  key={fs}
                  type="button"
                  onClick={() => onUpdateProfile({ fontScale: fs })}
                  className={`min-h-11 cursor-pointer rounded-xl border px-3 py-2 text-sm font-bold transition-colors ${
                    profile.fontScale === fs
                      ? 'border-sky-600 bg-sky-600 text-white'
                      : 'border-slate-200 bg-slate-50 text-slate-700 hover:bg-slate-100 dark:border-slate-700 dark:bg-slate-800 dark:text-slate-200'
                  }`}
                >
                  {fs === 'normal' ? UI_TEXT.fontNormal[lang] : UI_TEXT.fontLarge[lang]}
                </button>
              ))}
            </div>
          </div>

          {/* 3D vs Fast 2D */}
          <div>
            <div className="text-sm font-bold text-slate-700 dark:text-slate-200">
              {UI_TEXT.graphicsModeLabel[lang]}
            </div>
            <div className="mt-2 grid grid-cols-2 gap-2">
              <button
                type="button"
                onClick={() => onUpdateProfile({ prefer2D: false })}
                className={`min-h-11 cursor-pointer rounded-xl border px-3 py-2 text-sm font-bold transition-colors ${
                  !profile.prefer2D
                    ? 'border-sky-600 bg-sky-600 text-white'
                    : 'border-slate-200 bg-slate-50 text-slate-700 hover:bg-slate-100 dark:border-slate-700 dark:bg-slate-800 dark:text-slate-200'
                }`}
              >
                {UI_TEXT.mode3D[lang]}
              </button>
              <button
                type="button"
                onClick={() => onUpdateProfile({ prefer2D: true })}
                className={`min-h-11 cursor-pointer rounded-xl border px-3 py-2 text-sm font-bold transition-colors ${
                  profile.prefer2D
                    ? 'border-sky-600 bg-sky-600 text-white'
                    : 'border-slate-200 bg-slate-50 text-slate-700 hover:bg-slate-100 dark:border-slate-700 dark:bg-slate-800 dark:text-slate-200'
                }`}
              >
                {UI_TEXT.mode2D[lang]}
              </button>
            </div>
          </div>

          {/* Teacher Mode */}
          <div className="rounded-2xl border border-amber-200 bg-amber-50/70 p-4 dark:border-amber-900/60 dark:bg-amber-950/30">
            <div className="flex items-center gap-2 font-display text-base font-extrabold text-amber-900 dark:text-amber-200">
              <KeyRound className="h-4 w-4" />
              {UI_TEXT.teacherSection[lang]}
            </div>

            {!pinVerified ? (
              <form onSubmit={checkPin} className="mt-3 flex gap-2">
                <input
                  type="password"
                  inputMode="numeric"
                  value={pinInput}
                  onChange={(e) => {
                    setPinInput(e.target.value);
                    setPinError(false);
                  }}
                  placeholder="PIN (1234)"
                  className="font-math h-11 flex-1 rounded-xl border border-amber-300 bg-white px-3 text-base font-bold text-slate-900 dark:border-amber-800 dark:bg-slate-900 dark:text-white"
                />
                <button
                  type="submit"
                  className="h-11 cursor-pointer rounded-xl bg-amber-600 px-4 text-sm font-bold text-white hover:bg-amber-500"
                >
                  OK
                </button>
              </form>
            ) : (
              <div className="mt-3 space-y-2.5">
                <button
                  type="button"
                  onClick={() =>
                    onUpdateProfile({ teacherUnlocked: !profile.teacherUnlocked })
                  }
                  className="flex min-h-11 w-full cursor-pointer items-center justify-between rounded-xl border border-amber-300 bg-white px-4 py-2 text-sm font-bold text-slate-800 hover:bg-amber-100 dark:border-amber-800 dark:bg-slate-900 dark:text-slate-100"
                >
                  <span className="flex items-center gap-2">
                    <Unlock className="h-4 w-4 text-emerald-600" />
                    {UI_TEXT.unlockAllStations[lang]}
                  </span>
                  <span className="text-xs font-extrabold text-emerald-700 dark:text-emerald-400">
                    {profile.teacherUnlocked ? 'ON' : 'OFF'}
                  </span>
                </button>

                <button
                  type="button"
                  onClick={() => {
                    onClose();
                    onLaunchTeamMode();
                  }}
                  className="flex min-h-11 w-full cursor-pointer items-center gap-2 rounded-xl bg-indigo-600 px-4 py-2 text-sm font-bold text-white hover:bg-indigo-500"
                >
                  <Users className="h-4 w-4" />
                  {UI_TEXT.openTeamMode[lang]}
                </button>

                <button
                  type="button"
                  onClick={() => setShowAnswerKey((v) => !v)}
                  className="flex min-h-11 w-full cursor-pointer items-center justify-between rounded-xl border border-amber-300 bg-white px-4 py-2 text-sm font-bold text-slate-800 hover:bg-amber-100 dark:border-amber-800 dark:bg-slate-900 dark:text-slate-100"
                >
                  <span className="flex items-center gap-2">
                    <BookOpen className="h-4 w-4 text-sky-600" />
                    {
                      {
                        uz: 'Javoblar kaliti (Keys va Test)',
                        ru: 'Ключ ответов (Кейсы и Тест)',
                        en: 'Answer Key (Cases & Test)',
                      }[lang]
                    }
                  </span>
                  <span className="text-xs font-extrabold">{showAnswerKey ? '▲' : '▼'}</span>
                </button>

                {showAnswerKey && (
                  <div className="max-h-56 space-y-2 overflow-y-auto rounded-xl border border-amber-200 bg-white p-3 text-xs dark:border-amber-800 dark:bg-slate-900">
                    <div className="font-extrabold text-sky-700 dark:text-sky-300">
                      { { uz: 'Hayotiy masalalar:', ru: 'Кейсы:', en: 'Case Studies:' }[lang] }
                    </div>
                    {CASE_STUDIES.map((cs) => (
                      <div key={cs.id} className="border-b border-slate-100 pb-1.5 dark:border-slate-800">
                        <div className="font-bold">{cs.title[lang]}</div>
                        <div className="font-math text-slate-600 dark:text-slate-300">
                          {cs.steps
                            .map(
                              (s, i) =>
                                `${i + 1}) ${formatNumber(s.expectedValue)} ${s.expectedUnit}`,
                            )
                            .join(' · ')}
                        </div>
                      </div>
                    ))}
                    <div className="pt-1 font-extrabold text-sky-700 dark:text-sky-300">
                      { { uz: 'Test banki (64 savol):', ru: 'Банк теста (64 вопроса):', en: 'Test Bank (64 questions):' }[lang] }
                    </div>
                    {TEST_BANK.map((q, idx) => {
                      const ans = q.options
                        ? q.options[lang][q.correctOptionIndex ?? 0]
                        : q.matchPairs
                        ? q.matchPairs.map((m) => `${m.left[lang]}=${m.right[lang]}`).join(', ')
                        : `${formatNumber(q.expectedValue ?? 0)} ${q.expectedUnit ?? ''}`;
                      return (
                        <div key={q.id} className="border-b border-slate-100 pb-1 dark:border-slate-800">
                          <span className="font-bold">{idx + 1}. </span>
                          <span>{q.prompt[lang]} </span>
                          <span className="font-math font-extrabold text-emerald-700 dark:text-emerald-300">
                            → {ans}
                          </span>
                        </div>
                      );
                    })}
                  </div>
                )}

                {!confirmReset ? (
                  <button
                    type="button"
                    onClick={() => setConfirmReset(true)}
                    className="flex min-h-11 w-full cursor-pointer items-center gap-2 rounded-xl border border-rose-300 bg-white px-4 py-2 text-sm font-bold text-rose-700 hover:bg-rose-50 dark:border-rose-800 dark:bg-slate-900 dark:text-rose-300"
                  >
                    <RotateCcw className="h-4 w-4" />
                    {UI_TEXT.resetProgress[lang]}
                  </button>
                ) : (
                  <div className="flex items-center gap-2 rounded-xl border border-rose-300 bg-rose-50 p-2.5 dark:border-rose-800 dark:bg-rose-950/60">
                    <button
                      type="button"
                      onClick={() => {
                        onResetAll();
                        onClose();
                      }}
                      className="flex-1 cursor-pointer rounded-lg bg-rose-600 px-3 py-2 text-xs font-extrabold text-white"
                    >
                      {
                        {
                          uz: 'Ha, tozalash',
                          ru: 'Да, сбросить',
                          en: 'Yes, reset',
                        }[lang]
                      }
                    </button>
                    <button
                      type="button"
                      onClick={() => setConfirmReset(false)}
                      className="flex-1 cursor-pointer rounded-lg bg-white px-3 py-2 text-xs font-bold text-slate-700 dark:bg-slate-800 dark:text-slate-200"
                    >
                      {
                        {
                          uz: 'Bekor qilish',
                          ru: 'Отмена',
                          en: 'Cancel',
                        }[lang]
                      }
                    </button>
                  </div>
                )}
              </div>
            )}
            {pinError ? (
              <p className="mt-2 text-xs font-bold text-rose-600">
                {
                  {
                    uz: "PIN noto'g'ri (standart: 1234)",
                    ru: 'Неверный ПИН (по умолчанию: 1234)',
                    en: 'Wrong PIN (default: 1234)',
                  }[lang]
                }
              </p>
            ) : null}
          </div>
        </div>
      </div>
    </div>
  );
};
