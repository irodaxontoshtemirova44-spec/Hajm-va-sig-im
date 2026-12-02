import React, { useState } from 'react';
import { CheckCircle2, HelpCircle, MessageSquareHeart } from 'lucide-react';
import { StudentProfile } from '../types';
import { CASE_STUDIES } from '../math/caseStudies';
import { checkVolumeAnswer, parseStudentNumber } from '../math/units';
import { Box3DViewer } from './Box3DViewer';
import { UnitInput } from './UnitInput';
import { MascotBubble } from './Mascot';
import { sound } from '../utils/sound';
import { UI_TEXT } from '../i18n/translations';

interface CaseStudiesSectionProps {
  profile: StudentProfile;
  onCompleteCase: (caseId: string) => void;
  onSaveReflection: (caseId: string, text: string) => void;
  onToggle2D: () => void;
}

export const CaseStudiesSection: React.FC<CaseStudiesSectionProps> = ({
  profile,
  onCompleteCase,
  onSaveReflection,
  onToggle2D,
}) => {
  const lang = profile.language;
  const darkMode = profile.theme === 'dark';

  const [selectedId, setSelectedId] = useState(CASE_STUDIES[0].id);
  const current = CASE_STUDIES.find((c) => c.id === selectedId) ?? CASE_STUDIES[0];

  const [stepInputs, setStepInputs] = useState<Record<string, string>>({});
  const [stepUnits, setStepUnits] = useState<Record<string, string>>({});
  const [stepResults, setStepResults] = useState<Record<string, 'correct' | 'wrong'>>({});
  const [stepHints, setStepHints] = useState<Record<string, boolean>>({});
  const [reflectionDraft, setReflectionDraft] = useState(
    profile.reflections[current.id] ?? '',
  );
  const [reflectionSaved, setReflectionSaved] = useState(false);

  const selectCase = (id: string) => {
    setSelectedId(id);
    setReflectionDraft(profile.reflections[id] ?? '');
    setReflectionSaved(false);
  };

  const checkStep = (stepId: string) => {
    const st = current.steps.find((s) => s.id === stepId);
    if (!st) return;
    const raw = stepInputs[stepId] ?? '';
    const num = parseStudentNumber(raw);
    if (num === null) return;
    const unit = stepUnits[stepId] ?? st.expectedUnit;
    const res = checkVolumeAnswer({
      studentValue: num,
      studentUnit: unit,
      expectedValue: st.expectedValue,
      expectedUnit: st.expectedUnit,
      strictUnit: st.strictUnit,
    });

    if (res.correct) {
      sound.playSplash();
      const updated: Record<string, 'correct' | 'wrong'> = {
        ...stepResults,
        [stepId]: 'correct',
      };
      setStepResults(updated);
      const allDone = current.steps.every((s) => updated[s.id] === 'correct');
      if (allDone) {
        onCompleteCase(current.id);
      }
    } else {
      sound.playBloop();
      setStepResults((prev) => ({ ...prev, [stepId]: 'wrong' }));
    }
  };

  return (
    <div className="mx-auto max-w-6xl space-y-5 px-4 py-6">
      {/* Case selector */}
      <div className="grid gap-2.5 sm:grid-cols-2 lg:grid-cols-5">
        {CASE_STUDIES.map((cs) => {
          const active = cs.id === current.id;
          const done = profile.completedCases.includes(cs.id);
          return (
            <button
              key={cs.id}
              type="button"
              onClick={() => selectCase(cs.id)}
              className={`flex min-h-16 cursor-pointer items-center gap-2.5 rounded-2xl border p-3 text-left transition-all ${
                active
                  ? 'border-sky-600 bg-sky-600 text-white shadow-md'
                  : 'border-sky-200 bg-white text-slate-800 hover:bg-sky-50 dark:border-sky-800 dark:bg-slate-900 dark:text-slate-100'
              }`}
            >
              <span className="text-2xl">{cs.icon}</span>
              <div className="min-w-0 flex-1">
                <div className="truncate text-xs font-extrabold">{cs.title[lang]}</div>
                <div
                  className={`truncate text-xs ${
                    active ? 'text-sky-100' : 'text-slate-500 dark:text-slate-400'
                  }`}
                >
                  {cs.location[lang]}
                </div>
              </div>
              {done && (
                <CheckCircle2
                  className={`h-4 w-4 shrink-0 ${
                    active ? 'text-amber-300' : 'text-emerald-500'
                  }`}
                />
              )}
            </button>
          );
        })}
      </div>

      {/* Main Case Workspace */}
      <div className="grid gap-6 rounded-3xl border border-sky-200 bg-white p-5 shadow-sm dark:border-sky-800/80 dark:bg-slate-900 sm:p-7 lg:grid-cols-12">
        <div className="space-y-5 lg:col-span-7">
          <div>
            <div className="text-xs font-bold text-sky-700 dark:text-sky-300">
              {current.icon} {current.location[lang]}
            </div>
            <h1 className="font-display mt-1 text-2xl font-extrabold text-slate-900 sm:text-3xl dark:text-white">
              {current.title[lang]}
            </h1>
            <p className="mt-2 rounded-2xl border border-sky-100 bg-sky-50/70 p-4 text-base leading-relaxed font-semibold text-slate-800 dark:border-sky-900 dark:bg-sky-950/40 dark:text-slate-100">
              {current.story[lang]}
            </p>
          </div>

          {/* Connected multi-step questions */}
          <div className="space-y-4">
            {current.steps.map((st) => {
              const res = stepResults[st.id];
              const currentUnit = stepUnits[st.id] ?? st.expectedUnit;
              return (
                <div
                  key={st.id}
                  className={`rounded-2xl border p-4 transition-colors ${
                    res === 'correct'
                      ? 'border-emerald-300 bg-emerald-50/60 dark:border-emerald-800 dark:bg-emerald-950/30'
                      : 'border-slate-200 bg-slate-50/70 dark:border-slate-800 dark:bg-slate-800/60'
                  }`}
                >
                  <p className="text-base font-bold text-slate-900 dark:text-white">
                    {st.prompt[lang]}
                  </p>

                  <div className="mt-3 flex flex-wrap items-center gap-2.5">
                    <UnitInput
                      value={stepInputs[st.id] ?? ''}
                      onChangeValue={(v) =>
                        setStepInputs((prev) => ({ ...prev, [st.id]: v }))
                      }
                      unit={currentUnit}
                      onChangeUnit={(u) =>
                        setStepUnits((prev) => ({ ...prev, [st.id]: u }))
                      }
                      allowUnitSelector={st.allowUnitSelector}
                      fixedUnitLabel={
                        st.allowUnitSelector
                          ? undefined
                          : st.expectedUnit === 'count'
                          ? { uz: 'dona', ru: 'шт.', en: 'pcs' }[lang]
                          : st.expectedUnit === 'days'
                          ? { uz: 'kun', ru: 'дней', en: 'days' }[lang]
                          : st.expectedUnit
                      }
                      disabled={res === 'correct'}
                      onEnter={() => checkStep(st.id)}
                    />

                    {res !== 'correct' && (
                      <>
                        <button
                          type="button"
                          onClick={() => checkStep(st.id)}
                          className="min-h-12 cursor-pointer rounded-xl bg-sky-600 px-5 text-sm font-extrabold text-white hover:bg-sky-500"
                        >
                          {UI_TEXT.checkAnswer[lang]}
                        </button>
                        <button
                          type="button"
                          onClick={() =>
                            setStepHints((prev) => ({ ...prev, [st.id]: true }))
                          }
                          className="inline-flex min-h-11 cursor-pointer items-center gap-1 rounded-xl border border-amber-300 bg-amber-50 px-3 text-xs font-bold text-amber-900 dark:border-amber-800 dark:bg-amber-950/50 dark:text-amber-200"
                        >
                          <HelpCircle className="h-4 w-4" />
                          {UI_TEXT.freeHintBtn[lang]}
                        </button>
                      </>
                    )}
                  </div>

                  {stepHints[st.id] && res !== 'correct' && (
                    <p className="mt-2 text-sm font-semibold text-amber-800 dark:text-amber-200">
                      💡 {st.hint[lang]}
                    </p>
                  )}

                  {res === 'wrong' && (
                    <p className="mt-2 text-sm font-bold text-rose-600 dark:text-rose-400">
                      {
                        {
                          uz: "Yana bir bor tekshirib ko'ring yoki maslahatni oching!",
                          ru: 'Попробуйте ещё раз или откройте подсказку!',
                          en: 'Try again or check the hint!',
                        }[lang]
                      }
                    </p>
                  )}

                  {res === 'correct' && (
                    <p className="mt-2 text-sm font-extrabold text-emerald-700 dark:text-emerald-300">
                      ✓ {st.explanation[lang]}
                    </p>
                  )}
                </div>
              );
            })}
          </div>

          {/* Open-ended Reflection Question */}
          <div className="rounded-2xl border border-cyan-200 bg-cyan-50/70 p-4 dark:border-cyan-900 dark:bg-cyan-950/30">
            <div className="flex items-center gap-2 font-display text-base font-extrabold text-cyan-900 dark:text-cyan-200">
              <MessageSquareHeart className="h-5 w-5" />
              {
                {
                  uz: 'Siz nima qilgan bo‘lardingiz? (Saqlanadi, baholanmaydi)',
                  ru: 'А как бы поступили вы? (Сохраняется, без оценки)',
                  en: 'What would you do? (Saved, ungraded)',
                }[lang]
              }
            </div>
            <p className="mt-1.5 text-sm font-bold text-slate-800 dark:text-slate-100">
              {current.reflectionPrompt[lang]}
            </p>
            <textarea
              rows={2}
              value={reflectionDraft}
              onChange={(e) => {
                setReflectionDraft(e.target.value);
                setReflectionSaved(false);
              }}
              placeholder={
                {
                  uz: 'Fikringizni yozing...',
                  ru: 'Напишите вашу идею...',
                  en: 'Write your thoughts...',
                }[lang]
              }
              className="mt-2 w-full rounded-xl border border-cyan-200 bg-white p-3 text-sm font-semibold text-slate-800 focus:border-sky-500 focus:outline-none dark:border-cyan-800 dark:bg-slate-900 dark:text-slate-100"
            />
            <div className="mt-2 flex items-center gap-3">
              <button
                type="button"
                onClick={() => {
                  onSaveReflection(current.id, reflectionDraft.trim());
                  setReflectionSaved(true);
                  sound.playSplash();
                }}
                className="min-h-10 cursor-pointer rounded-xl bg-cyan-700 px-4 text-xs font-extrabold text-white hover:bg-cyan-600"
              >
                { { uz: 'Fikrni saqlash', ru: 'Сохранить ответ', en: 'Save Reflection' }[lang] }
              </button>
              {reflectionSaved && (
                <span className="text-xs font-bold text-emerald-700 dark:text-emerald-300">
                  ✓ { { uz: 'Saqlandi!', ru: 'Сохранено!', en: 'Saved!' }[lang] }
                </span>
              )}
            </div>
          </div>
        </div>

        {/* Visual Sidebar */}
        <div className="space-y-4 lg:col-span-5">
          {current.visual && (
            <Box3DViewer
              a={current.visual.a}
              b={current.visual.b}
              c={current.visual.c}
              waterHeight={current.visual.waterHeight}
              showUnitCubes={current.id === 'moving_day'}
              labelA={current.visual.labelA}
              labelB={current.visual.labelB}
              labelC={current.visual.labelC}
              lang={lang}
              prefer2D={profile.prefer2D}
              darkMode={darkMode}
              onToggleMode={onToggle2D}
              height={320}
            />
          )}

          <MascotBubble
            lang={lang}
            mood="happy"
            message={
              {
                uz: "Har bir bosqichni diqqat bilan bajaring. O'lchamlar birligiga (m, dm, cm) alohida e'tibor bering!",
                ru: 'Решайте шаг за шагом и обязательно следите за единицами измерения (m, dm, cm)!',
                en: 'Solve one step at a time and always check the units (m, dm, cm) carefully!',
              }[lang]
            }
          />
        </div>
      </div>
    </div>
  );
};
