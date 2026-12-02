import React, { useState } from 'react';
import { ArrowRight, HelpCircle, ListChecks } from 'lucide-react';
import { Difficulty, Language, PracticeProblem, StudentProfile } from '../types';
import {
  detectMistakeFeedback,
  generatePracticeProblem,
} from '../math/problemGenerator';
import { checkVolumeAnswer, parseStudentNumber } from '../math/units';
import { GROWTH_MESSAGES, UI_TEXT } from '../i18n/translations';
import { Box3DViewer } from './Box3DViewer';
import { MascotBubble } from './Mascot';
import { UnitInput } from './UnitInput';
import { sound } from '../utils/sound';

interface PracticeSectionProps {
  profile: StudentProfile;
  onSolved: (withoutHint: boolean, difficulty: Difficulty) => void;
  onUseHintStar: () => void;
  onToggle2D: () => void;
}

export const PracticeSection: React.FC<PracticeSectionProps> = ({
  profile,
  onSolved,
  onUseHintStar,
  onToggle2D,
}) => {
  const lang: Language = profile.language;
  const darkMode = profile.theme === 'dark';

  const [difficulty, setDifficulty] = useState<Difficulty>('easy');
  const [guidedMode, setGuidedMode] = useState(true);
  const [problem, setProblem] = useState<PracticeProblem>(() =>
    generatePracticeProblem('easy'),
  );

  const [estimatePick, setEstimatePick] = useState<number | null>(null);
  const [stepValues, setStepValues] = useState<Record<string, string>>({});
  const [stepChecked, setStepChecked] = useState<Record<string, boolean>>({});
  const [answerVal, setAnswerVal] = useState('');
  const [answerUnit, setAnswerUnit] = useState<string>(problem.expectedUnit);
  const [showHint, setShowHint] = useState(false);
  const [usedHint, setUsedHint] = useState(false);
  const [status, setStatus] = useState<'idle' | 'correct' | 'wrong'>('idle');
  const [feedbackMsg, setFeedbackMsg] = useState('');

  const loadNewProblem = (diff: Difficulty) => {
    const next = generatePracticeProblem(diff);
    setProblem(next);
    setEstimatePick(null);
    setStepValues({});
    setStepChecked({});
    setAnswerVal('');
    setAnswerUnit(next.expectedUnit);
    setShowHint(false);
    setUsedHint(false);
    setStatus('idle');
    setFeedbackMsg('');
  };

  const handleDifficultyChange = (diff: Difficulty) => {
    setDifficulty(diff);
    loadNewProblem(diff);
  };

  const handleRevealHint = () => {
    if (!showHint) {
      if (profile.stars > 0) {
        onUseHintStar();
      }
      setShowHint(true);
      setUsedHint(true);
    }
  };

  const handleCheckStep = (stepId: string, expected: number) => {
    const raw = stepValues[stepId] ?? '';
    const num = parseStudentNumber(raw);
    if (num === null) return;
    if (Math.abs(num - expected) <= 0.01) {
      sound.playSplash();
      setStepChecked((prev) => ({ ...prev, [stepId]: true }));
    } else {
      sound.playBloop();
      setStepChecked((prev) => ({ ...prev, [stepId]: false }));
    }
  };

  const handleCheckMain = () => {
    const num = parseStudentNumber(answerVal);
    if (num === null) return;

    const check = checkVolumeAnswer({
      studentValue: num,
      studentUnit: answerUnit,
      expectedValue: problem.expectedValue,
      expectedUnit: problem.expectedUnit,
      strictUnit: problem.strictUnit,
    });

    if (check.correct) {
      sound.playSplash();
      setStatus('correct');
      setFeedbackMsg(
        `${UI_TEXT.correctShout[lang]}, ${profile.name}! +${
          difficulty === 'easy' ? 2 : difficulty === 'medium' ? 3 : 4
        } ⭐`,
      );
      onSolved(!usedHint, difficulty);
      return;
    }

    sound.playBloop();
    setStatus('wrong');

    if (check.equivalentDifferentUnit) {
      setFeedbackMsg(
        {
          uz: `Qiymat to'g'ri, lekin bu savolda javobni ${problem.expectedUnit} birligida yozish so'ralgan!`,
          ru: `Число верное, но в этой задаче просят ответ именно в ${problem.expectedUnit}!`,
          en: `That equals the same amount, but this question asks specifically for ${problem.expectedUnit}!`,
        }[lang],
      );
      return;
    }

    const smart = detectMistakeFeedback(problem, num, answerUnit, lang);
    const growth =
      GROWTH_MESSAGES[lang][Math.floor(Math.random() * GROWTH_MESSAGES[lang].length)];
    setFeedbackMsg(smart ?? growth);
  };

  const diffButtons: { id: Difficulty; icon: string; label: Record<Language, string> }[] = [
    { id: 'easy', icon: '🐟', label: { uz: 'Oson', ru: 'Лёгкий', en: 'Easy' } },
    { id: 'medium', icon: '🐠', label: { uz: "O'rta", ru: 'Средний', en: 'Medium' } },
    { id: 'hard', icon: '🐬', label: { uz: 'Qiyin', ru: 'Сложный', en: 'Hard' } },
  ];

  return (
    <div className="mx-auto max-w-5xl space-y-5 px-4 py-6">
      {/* Top Controls */}
      <div className="flex flex-wrap items-center justify-between gap-3 rounded-3xl border border-sky-200 bg-white p-4 shadow-sm dark:border-sky-800 dark:bg-slate-900">
        <div className="flex flex-wrap gap-2">
          {diffButtons.map((d) => (
            <button
              key={d.id}
              type="button"
              onClick={() => handleDifficultyChange(d.id)}
              className={`min-h-11 cursor-pointer rounded-xl border px-4 py-2 text-sm font-extrabold transition-colors ${
                difficulty === d.id
                  ? 'border-sky-600 bg-sky-600 text-white shadow-xs'
                  : 'border-sky-200 bg-sky-50 text-slate-800 hover:bg-sky-100 dark:border-sky-800 dark:bg-slate-800 dark:text-slate-100'
              }`}
            >
              <span className="mr-1.5">{d.icon}</span>
              {d.label[lang]}
            </button>
          ))}
        </div>

        <button
          type="button"
          onClick={() => setGuidedMode((v) => !v)}
          className={`inline-flex min-h-11 cursor-pointer items-center gap-2 rounded-xl border px-3.5 py-2 text-xs font-extrabold transition-colors ${
            guidedMode
              ? 'border-emerald-500 bg-emerald-50 text-emerald-800 dark:bg-emerald-950/60 dark:text-emerald-200'
              : 'border-slate-200 bg-slate-50 text-slate-700 dark:border-slate-700 dark:bg-slate-800 dark:text-slate-200'
          }`}
        >
          <ListChecks className="h-4 w-4" />
          {
            {
              uz: guidedMode ? 'Qadam-baqadam: YONIQ' : 'Qadam-baqadam: O‘CHIQ',
              ru: guidedMode ? 'По шагам: ВКЛ' : 'По шагам: ВЫКЛ',
              en: guidedMode ? 'Step-by-step: ON' : 'Step-by-step: OFF',
            }[lang]
          }
        </button>
      </div>

      {/* Problem Card */}
      <div className="grid gap-6 rounded-3xl border border-sky-200 bg-white p-5 shadow-sm dark:border-sky-800/80 dark:bg-slate-900 sm:p-7 lg:grid-cols-12">
        <div className={`space-y-5 ${problem.visualBox ? 'lg:col-span-7' : 'lg:col-span-12'}`}>
          <div>
            <div className="text-xs font-extrabold text-sky-600 dark:text-sky-400">
              {problem.title[lang]}
            </div>
            <h2 className="font-display mt-1 text-xl font-extrabold text-slate-900 sm:text-2xl dark:text-white">
              {problem.question[lang]}
            </h2>
          </div>

          {/* Estimate First Mini-Challenge */}
          {problem.estimateChallenge && (
            <div className="rounded-2xl border border-amber-200 bg-amber-50/70 p-4 dark:border-amber-900/60 dark:bg-amber-950/30">
              <div className="text-xs font-extrabold text-amber-900 dark:text-amber-200">
                🎯 {problem.estimateChallenge.prompt[lang]}
              </div>
              <div className="mt-2.5 flex flex-wrap gap-2">
                {problem.estimateChallenge.options.map((opt, idx) => {
                  const chosen = estimatePick === idx;
                  const right = idx === problem.estimateChallenge!.correctIndex;
                  return (
                    <button
                      key={opt}
                      type="button"
                      onClick={() => {
                        setEstimatePick(idx);
                        if (right) sound.playSplash();
                        else sound.playBloop();
                      }}
                      className={`font-math min-h-10 cursor-pointer rounded-xl border px-3.5 py-1.5 text-sm font-bold ${
                        estimatePick !== null && right
                          ? 'border-emerald-500 bg-emerald-100 text-emerald-900 dark:bg-emerald-900/60 dark:text-emerald-100'
                          : chosen
                          ? 'border-rose-400 bg-rose-100 text-rose-900 dark:bg-rose-900/50 dark:text-rose-100'
                          : 'border-amber-300 bg-white text-slate-800 dark:border-amber-800 dark:bg-slate-900 dark:text-slate-100'
                      }`}
                    >
                      {opt}
                    </button>
                  );
                })}
              </div>
            </div>
          )}

          {/* Guided Step-by-Step Inputs */}
          {guidedMode && problem.guidedSteps.length > 0 && (
            <div className="space-y-3 rounded-2xl border border-sky-100 bg-sky-50/60 p-4 dark:border-sky-900 dark:bg-slate-800/60">
              <div className="text-xs font-extrabold text-sky-800 dark:text-sky-300">
                {
                  {
                    uz: 'Qadam-baqadam yordam:',
                    ru: 'Пошаговая помощь:',
                    en: 'Step-by-step helper:',
                  }[lang]
                }
              </div>
              {problem.guidedSteps.map((st) => {
                const ok = stepChecked[st.id];
                return (
                  <div
                    key={st.id}
                    className="flex flex-wrap items-center justify-between gap-2 rounded-xl bg-white p-3 dark:bg-slate-900"
                  >
                    <div className="text-sm font-bold text-slate-800 dark:text-slate-100">
                      {st.prompt[lang]}
                    </div>
                    <div className="flex items-center gap-2">
                      <input
                        type="text"
                        inputMode="decimal"
                        value={stepValues[st.id] ?? ''}
                        onChange={(e) =>
                          setStepValues((prev) => ({ ...prev, [st.id]: e.target.value }))
                        }
                        onKeyDown={(e) => {
                          if (e.key === 'Enter') handleCheckStep(st.id, st.expectedValue);
                        }}
                        className="font-math h-10 w-24 rounded-lg border border-sky-200 bg-sky-50/50 px-2.5 text-center text-sm font-bold dark:border-sky-700 dark:bg-slate-800"
                        placeholder="?"
                      />
                      <button
                        type="button"
                        onClick={() => handleCheckStep(st.id, st.expectedValue)}
                        className={`min-h-10 cursor-pointer rounded-lg px-3 text-xs font-extrabold text-white ${
                          ok === true
                            ? 'bg-emerald-600'
                            : ok === false
                            ? 'bg-rose-500'
                            : 'bg-sky-600 hover:bg-sky-500'
                        }`}
                      >
                        {ok === true ? '✓' : 'OK'}
                      </button>
                    </div>
                  </div>
                );
              })}
            </div>
          )}

          {/* Final Answer Box */}
          <div className="space-y-3">
            <div className="text-sm font-extrabold text-slate-800 dark:text-slate-200">
              {
                {
                  uz: 'Yakuniy javobingiz:',
                  ru: 'Ваш итоговый ответ:',
                  en: 'Your final answer:',
                }[lang]
              }
            </div>
            <div className="flex flex-wrap items-center gap-3">
              <UnitInput
                value={answerVal}
                onChangeValue={(v) => {
                  setAnswerVal(v);
                  if (status !== 'idle') setStatus('idle');
                }}
                unit={answerUnit}
                onChangeUnit={setAnswerUnit}
                allowUnitSelector={problem.allowUnitSelector}
                fixedUnitLabel={
                  problem.allowUnitSelector
                    ? undefined
                    : problem.expectedUnit === 'count'
                    ? { uz: 'dona', ru: 'шт.', en: 'pcs' }[lang]
                    : problem.expectedUnit
                }
                disabled={status === 'correct'}
                onEnter={handleCheckMain}
                size="lg"
              />

              {status !== 'correct' ? (
                <button
                  type="button"
                  onClick={handleCheckMain}
                  className="min-h-14 cursor-pointer rounded-xl bg-emerald-600 px-6 text-base font-extrabold text-white shadow-sm hover:bg-emerald-500"
                >
                  {UI_TEXT.checkAnswer[lang]}
                </button>
              ) : (
                <button
                  type="button"
                  onClick={() => loadNewProblem(difficulty)}
                  className="inline-flex min-h-14 cursor-pointer items-center gap-2 rounded-xl bg-sky-600 px-6 text-base font-extrabold text-white shadow-sm hover:bg-sky-500"
                >
                  <span>{UI_TEXT.nextQuestion[lang]}</span>
                  <ArrowRight className="h-5 w-5" />
                </button>
              )}

              {status !== 'correct' && (
                <button
                  type="button"
                  onClick={handleRevealHint}
                  disabled={showHint}
                  className="inline-flex min-h-12 cursor-pointer items-center gap-1.5 rounded-xl border border-amber-300 bg-amber-50 px-4 text-sm font-bold text-amber-900 hover:bg-amber-100 disabled:opacity-50 dark:border-amber-800 dark:bg-amber-950/50 dark:text-amber-200"
                >
                  <HelpCircle className="h-4 w-4" />
                  {profile.stars > 0 ? UI_TEXT.hintBtn[lang] : UI_TEXT.freeHintBtn[lang]}
                </button>
              )}
            </div>
          </div>

          {/* Hint bubble */}
          {showHint && (
            <MascotBubble
              lang={lang}
              mood="thinking"
              message={problem.hint[lang]}
            />
          )}

          {/* Feedback + Step-by-Step Solution */}
          {status !== 'idle' && (
            <div className="space-y-3">
              <MascotBubble
                lang={lang}
                mood={status === 'correct' ? 'cheering' : 'oops'}
                message={feedbackMsg}
              />

              <div className="rounded-2xl border border-sky-200 bg-sky-50/70 p-4 dark:border-sky-800 dark:bg-slate-800/80">
                <div className="text-xs font-extrabold text-sky-800 dark:text-sky-300">
                  {
                    {
                      uz: "Bosqichma-bosqich yechim:",
                      ru: 'Пошаговое решение:',
                      en: 'Step-by-step solution:',
                    }[lang]
                  }
                </div>
                <ul className="mt-2 space-y-1.5 text-sm font-semibold text-slate-800 dark:text-slate-100">
                  {problem.stepsExplanation[lang].map((line, i) => (
                    <li key={i}>• {line}</li>
                  ))}
                </ul>
              </div>
            </div>
          )}
        </div>

        {/* 3D/2D visual helper when applicable */}
        {problem.visualBox && (
          <div className="lg:col-span-5">
            <Box3DViewer
              a={problem.visualBox.a}
              b={problem.visualBox.b}
              c={problem.visualBox.c}
              waterHeight={problem.visualBox.waterHeight}
              showUnitCubes={!problem.visualBox.waterHeight}
              unitLabel={problem.visualBox.dimUnit}
              labelA={problem.meta?.a ? `${problem.meta.a} cm` : undefined}
              labelB={problem.meta?.b ? `${problem.meta.b} cm` : undefined}
              labelC={
                problem.meta?.containerHeight
                  ? `${problem.meta.containerHeight} cm`
                  : problem.meta?.c
                  ? `${problem.meta.c} cm`
                  : undefined
              }
              lang={lang}
              prefer2D={profile.prefer2D}
              darkMode={darkMode}
              onToggleMode={onToggle2D}
            />
          </div>
        )}
      </div>
    </div>
  );
};
