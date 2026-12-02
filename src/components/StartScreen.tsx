import React, { useState } from 'react';
import { ArrowRight, Sparkles, UserPlus } from 'lucide-react';
import { Language, StudentProfile } from '../types';
import { UI_TEXT } from '../i18n/translations';
import { Mascot } from './Mascot';

interface StartScreenProps {
  lang: Language;
  savedProfile: StudentProfile | null;
  onContinueSaved: () => void;
  onStartNew: (name: string, className: string) => void;
}

export const StartScreen: React.FC<StartScreenProps> = ({
  lang,
  savedProfile,
  onContinueSaved,
  onStartNew,
}) => {
  const [name, setName] = useState('');
  const [className, setClassName] = useState('');
  const [error, setError] = useState('');
  const [showNewForm, setShowNewForm] = useState(!savedProfile?.name);

  const handleSubmit = (e: React.FormEvent) => {
    e.preventDefault();
    const trimmed = name.trim();
    if (trimmed.length < 2 || trimmed.length > 20) {
      setError(UI_TEXT.nameError[lang]);
      return;
    }
    setError('');
    onStartNew(trimmed, className.trim().slice(0, 12));
  };

  return (
    <div className="mx-auto flex min-h-[calc(100vh-80px)] max-w-5xl items-center justify-center px-4 py-8">
      <div className="grid w-full items-center gap-8 rounded-3xl border border-sky-200 bg-white/95 p-6 shadow-lg dark:border-sky-800/80 dark:bg-slate-900/95 sm:p-10 lg:grid-cols-12">
        {/* Left Mascot & Welcome */}
        <div className="flex flex-col items-center text-center lg:col-span-6 lg:items-start lg:text-left">
          <div className="relative mb-4 inline-flex items-center justify-center rounded-full bg-gradient-to-b from-sky-100 to-cyan-100 p-6 dark:from-sky-900/60 dark:to-cyan-950/60">
            <Mascot mood="cheering" size={140} className="animate-float-slow" />
          </div>

          <p className="text-sm font-bold text-sky-700 dark:text-sky-300">
            {UI_TEXT.appSubtitle[lang]}
          </p>
          <h1 className="font-display mt-1 text-3xl font-extrabold tracking-tight text-slate-900 sm:text-4xl dark:text-white">
            {UI_TEXT.startWelcome[lang]}
          </h1>
          <p className="mt-3 text-base leading-relaxed text-slate-700 dark:text-slate-300">
            {UI_TEXT.startDesc[lang]}
          </p>

          <div className="mt-5 rounded-2xl border border-sky-100 bg-sky-50/80 p-3.5 text-xs leading-relaxed text-sky-900 dark:border-sky-900 dark:bg-sky-950/50 dark:text-sky-200">
            {UI_TEXT.termsGlossary[lang]}
          </div>
        </div>

        {/* Right Form / Continue Profile */}
        <div className="lg:col-span-6">
          {savedProfile && savedProfile.name && !showNewForm ? (
            <div className="space-y-4 rounded-2xl border border-sky-200 bg-sky-50/60 p-6 dark:border-sky-800 dark:bg-slate-800/70">
              <div className="text-sm font-bold text-sky-700 dark:text-sky-300">
                {UI_TEXT.continueAs[lang]}
              </div>
              <div className="flex items-center justify-between gap-3 rounded-2xl border border-sky-200 bg-white p-4 dark:border-sky-700 dark:bg-slate-900">
                <div>
                  <div className="font-display text-2xl font-extrabold text-slate-900 dark:text-white">
                    {savedProfile.name}
                    {savedProfile.className ? ` · ${savedProfile.className}` : ''}
                  </div>
                  <div className="mt-1 text-sm font-semibold text-slate-600 dark:text-slate-300">
                    ⭐ {savedProfile.stars} · 📘 {savedProfile.completedLessons.length}/5
                  </div>
                </div>
                <Mascot mood="happy" size={56} />
              </div>

              <button
                type="button"
                onClick={onContinueSaved}
                className="flex min-h-14 w-full cursor-pointer items-center justify-center gap-2 rounded-2xl bg-sky-600 px-6 py-3.5 text-lg font-extrabold text-white shadow-md transition-transform hover:bg-sky-500 active:scale-99 focus-visible:ring-2 focus-visible:ring-sky-400 focus-visible:outline-none"
              >
                <span>{UI_TEXT.startBtn[lang]}</span>
                <ArrowRight className="h-5 w-5" />
              </button>

              <button
                type="button"
                onClick={() => setShowNewForm(true)}
                className="flex min-h-12 w-full cursor-pointer items-center justify-center gap-2 rounded-2xl border border-sky-300 bg-white px-4 py-2.5 text-sm font-bold text-sky-900 transition-colors hover:bg-sky-50 focus-visible:ring-2 focus-visible:ring-sky-400 focus-visible:outline-none dark:border-sky-700 dark:bg-slate-900 dark:text-sky-100 dark:hover:bg-slate-800"
              >
                <UserPlus className="h-4 w-4" />
                <span>{UI_TEXT.newStudentBtn[lang]}</span>
              </button>
            </div>
          ) : (
            <form
              onSubmit={handleSubmit}
              className="space-y-4 rounded-2xl border border-sky-200 bg-sky-50/60 p-6 dark:border-sky-800 dark:bg-slate-800/70"
            >
              <div>
                <label
                  htmlFor="student-name"
                  className="block text-sm font-bold text-slate-800 dark:text-slate-100"
                >
                  {UI_TEXT.firstNameLabel[lang]}
                </label>
                <input
                  id="student-name"
                  type="text"
                  maxLength={20}
                  value={name}
                  onChange={(e) => {
                    setName(e.target.value);
                    if (error) setError('');
                  }}
                  placeholder={UI_TEXT.firstNamePlaceholder[lang]}
                  className="mt-1.5 h-13 w-full rounded-xl border-2 border-sky-200 bg-white px-4 text-lg font-bold text-slate-900 focus:border-sky-500 focus:outline-none focus-visible:ring-2 focus-visible:ring-sky-400 dark:border-sky-700 dark:bg-slate-900 dark:text-white"
                />
                {error ? (
                  <p className="mt-1.5 text-sm font-bold text-rose-600 dark:text-rose-400">
                    {error}
                  </p>
                ) : null}
              </div>

              <div>
                <label
                  htmlFor="student-class"
                  className="block text-sm font-bold text-slate-800 dark:text-slate-100"
                >
                  {UI_TEXT.classLabel[lang]}
                </label>
                <input
                  id="student-class"
                  type="text"
                  maxLength={12}
                  value={className}
                  onChange={(e) => setClassName(e.target.value)}
                  placeholder={UI_TEXT.classPlaceholder[lang]}
                  className="mt-1.5 h-12 w-full rounded-xl border-2 border-sky-200 bg-white px-4 text-base font-bold text-slate-900 focus:border-sky-500 focus:outline-none focus-visible:ring-2 focus-visible:ring-sky-400 dark:border-sky-700 dark:bg-slate-900 dark:text-white"
                />
              </div>

              <button
                type="submit"
                className="flex min-h-14 w-full cursor-pointer items-center justify-center gap-2 rounded-2xl bg-sky-600 px-6 py-3.5 text-lg font-extrabold text-white shadow-md transition-colors hover:bg-sky-500 focus-visible:ring-2 focus-visible:ring-sky-400 focus-visible:outline-none"
              >
                <Sparkles className="h-5 w-5" />
                <span>{UI_TEXT.startBtn[lang]}</span>
                <ArrowRight className="h-5 w-5" />
              </button>

              {savedProfile && savedProfile.name ? (
                <button
                  type="button"
                  onClick={() => setShowNewForm(false)}
                  className="w-full cursor-pointer py-2 text-center text-sm font-bold text-sky-700 hover:underline dark:text-sky-300"
                >
                  ← {UI_TEXT.continueAs[lang]} {savedProfile.name}
                </button>
              ) : null}
            </form>
          )}
        </div>
      </div>
    </div>
  );
};
