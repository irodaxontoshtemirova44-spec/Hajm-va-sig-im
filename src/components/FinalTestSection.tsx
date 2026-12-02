import React, { useEffect, useState } from 'react';
import { Award, CheckCircle2, Clock, Play, RotateCcw, XCircle } from 'lucide-react';
import {
  Language,
  StudentProfile,
  TestQuestion,
  TestResultRecord,
  TopicId,
} from '../types';
import { drawBalancedTestQuestions, getUzbekGrade } from '../math/testBank';
import { checkVolumeAnswer, formatNumber, parseStudentNumber } from '../math/units';
import { TOPIC_LABELS, UI_TEXT } from '../i18n/translations';
import { UnitInput } from './UnitInput';
import { MascotBubble } from './Mascot';
import { sound } from '../utils/sound';

interface FinalTestSectionProps {
  profile: StudentProfile;
  onFinishTest: (record: TestResultRecord) => void;
  onGoToCertificate: () => void;
}

interface GradedAnswer {
  question: TestQuestion;
  isCorrect: boolean;
  userSummary: string;
  correctSummary: string;
}

export const FinalTestSection: React.FC<FinalTestSectionProps> = ({
  profile,
  onFinishTest,
  onGoToCertificate,
}) => {
  const lang: Language = profile.language;

  const [phase, setPhase] = useState<'intro' | 'running' | 'summary'>('intro');
  const [useTimer, setUseTimer] = useState(true);
  const [questions, setQuestions] = useState<TestQuestion[]>([]);
  const [qIndex, setQIndex] = useState(0);
  const [elapsedSec, setElapsedSec] = useState(0);
  const [remainingSec, setRemainingSec] = useState(20 * 60);

  // Per-question answer states
  const [selectedOpt, setSelectedOpt] = useState<number | null>(null);
  const [numVal, setNumVal] = useState('');
  const [numUnit, setNumUnit] = useState('cm³');
  // Matching state: maps left index (0..2) -> selected right index (0..2)
  const [shuffledRightOrder, setShuffledRightOrder] = useState<number[]>([0, 1, 2]);
  const [matchPicks, setMatchPicks] = useState<Record<number, number>>({});

  const [graded, setGraded] = useState<GradedAnswer[]>([]);
  const [lastRecord, setLastRecord] = useState<TestResultRecord | null>(null);

  const prepareQuestionControls = (q: TestQuestion) => {
    setSelectedOpt(null);
    setNumVal('');
    setNumUnit(q.expectedUnit && q.expectedUnit !== 'count' ? q.expectedUnit : 'cm³');
    setMatchPicks({});
    setShuffledRightOrder([0, 1, 2].sort(() => Math.random() - 0.5));
  };

  const startTest = () => {
    const drawn = drawBalancedTestQuestions().map((q) => {
      if (q.options && q.type !== 'true_false') {
        // Shuffle MCQ options safely and remap correctOptionIndex
        const indices = q.options.uz.map((_, i) => i).sort(() => Math.random() - 0.5);
        const newCorrect = indices.indexOf(q.correctOptionIndex ?? 0);
        return {
          ...q,
          options: {
            uz: indices.map((i) => q.options!.uz[i]),
            ru: indices.map((i) => q.options!.ru[i]),
            en: indices.map((i) => q.options!.en[i]),
          },
          correctOptionIndex: newCorrect,
        };
      }
      return q;
    });

    setQuestions(drawn);
    setQIndex(0);
    setGraded([]);
    setLastRecord(null);
    setElapsedSec(0);
    setRemainingSec(20 * 60);
    if (drawn[0]) prepareQuestionControls(drawn[0]);
    setPhase('running');
  };

  const finishNow = (finalAnswers: GradedAnswer[]) => {
    const byTopic: Record<TopicId, { correct: number; total: number }> = {
      cube_cuboid: { correct: 0, total: 0 },
      units: { correct: 0, total: 0 },
      capacity: { correct: 0, total: 0 },
      water_problems: { correct: 0, total: 0 },
    };

    let correctCount = 0;
    finalAnswers.forEach((a) => {
      byTopic[a.question.topic].total += 1;
      if (a.isCorrect) {
        correctCount += 1;
        byTopic[a.question.topic].correct += 1;
      }
    });

    const total = questions.length || 20;
    const percent = Math.round((correctCount / total) * 100);
    const grade = getUzbekGrade(percent);

    const rec: TestResultRecord = {
      id: `test_${Date.now()}`,
      dateISO: new Date().toISOString(),
      score: correctCount,
      total,
      percent,
      grade,
      byTopic,
      durationSeconds: elapsedSec,
    };

    setLastRecord(rec);
    setPhase('summary');
    if (percent >= 56) sound.playFanfare();
    else sound.playBloop();
    onFinishTest(rec);
  };

  useEffect(() => {
    if (phase !== 'running') return;
    const id = window.setInterval(() => {
      setElapsedSec((e) => e + 1);
      if (useTimer) {
        setRemainingSec((r) => {
          if (r <= 1) {
            return 0;
          }
          return r - 1;
        });
      }
    }, 1000);
    return () => window.clearInterval(id);
  }, [phase, useTimer]);

  // Auto-submit if countdown reaches 0
  useEffect(() => {
    if (phase === 'running' && useTimer && remainingSec === 0) {
      const remainingQs = questions.slice(graded.length).map((q) => ({
        question: q,
        isCorrect: false,
        userSummary: '—',
        correctSummary: q.options
          ? q.options[lang][q.correctOptionIndex ?? 0]
          : `${formatNumber(q.expectedValue ?? 0)} ${q.expectedUnit ?? ''}`,
      }));
      finishNow([...graded, ...remainingQs]);
    }
    // eslint-disable-next-line react-hooks/exhaustive-deps
  }, [remainingSec, phase, useTimer]);

  const currentQ = questions[qIndex];

  const canAdvance = (): boolean => {
    if (!currentQ) return false;
    if (currentQ.type === 'number_unit') {
      return parseStudentNumber(numVal) !== null;
    }
    if (currentQ.type === 'matching') {
      return Object.keys(matchPicks).length === (currentQ.matchPairs?.length ?? 3);
    }
    return selectedOpt !== null;
  };

  const handleSubmitAndNext = () => {
    if (!currentQ || !canAdvance()) return;

    let isCorrect = false;
    let userSummary = '';
    let correctSummary = '';

    if (currentQ.type === 'number_unit') {
      const val = parseStudentNumber(numVal) ?? 0;
      const check = checkVolumeAnswer({
        studentValue: val,
        studentUnit: numUnit,
        expectedValue: currentQ.expectedValue ?? 0,
        expectedUnit: currentQ.expectedUnit ?? 'cm³',
        strictUnit: !!currentQ.strictUnit,
      });
      isCorrect = check.correct;
      userSummary = `${numVal} ${numUnit}`;
      correctSummary = `${formatNumber(currentQ.expectedValue ?? 0)} ${currentQ.expectedUnit ?? ''}`;
    } else if (currentQ.type === 'matching' && currentQ.matchPairs) {
      isCorrect = currentQ.matchPairs.every((_, leftIdx) => matchPicks[leftIdx] === leftIdx);
      userSummary = currentQ.matchPairs
        .map((p, i) => `${p.left[lang]} → ${currentQ.matchPairs![matchPicks[i]]?.right[lang] ?? '?'}`)
        .join('; ');
      correctSummary = currentQ.matchPairs
        .map((p) => `${p.left[lang]} → ${p.right[lang]}`)
        .join('; ');
    } else if (currentQ.options) {
      isCorrect = selectedOpt === currentQ.correctOptionIndex;
      userSummary = currentQ.options[lang][selectedOpt ?? 0] ?? '';
      correctSummary = currentQ.options[lang][currentQ.correctOptionIndex ?? 0] ?? '';
    }

    const nextGraded = [
      ...graded,
      { question: currentQ, isCorrect, userSummary, correctSummary },
    ];
    setGraded(nextGraded);

    if (qIndex + 1 >= questions.length) {
      finishNow(nextGraded);
    } else {
      const nextQ = questions[qIndex + 1];
      setQIndex(qIndex + 1);
      prepareQuestionControls(nextQ);
    }
  };

  const gradeLabels: Record<2 | 3 | 4 | 5, Record<Language, string>> = {
    5: { uz: "5 — A'lo!", ru: '5 — Отлично!', en: 'Grade 5 — Excellent!' },
    4: { uz: '4 — Yaxshi!', ru: '4 — Хорошо!', en: 'Grade 4 — Good!' },
    3: { uz: '3 — Qoniqarli', ru: '3 — Удовлетворительно', en: 'Grade 3 — Satisfactory' },
    2: { uz: "2 — Qayta urinib ko'ring", ru: '2 — Попробуйте ещё раз', en: 'Grade 2 — Try Again' },
  };

  const getRecommendation = (rec: TestResultRecord): string => {
    const entries = Object.entries(rec.byTopic) as [TopicId, { correct: number; total: number }][];
    const weakest = entries.sort(
      (a, b) => a[1].correct / Math.max(1, a[1].total) - b[1].correct / Math.max(1, b[1].total),
    )[0];
    if (rec.percent >= 86) {
      return {
        uz: `Ajoyib natija, ${profile.name}! Siz mavzuni mukammal o'zlashtirdingiz!`,
        ru: `Прекрасный результат, ${profile.name}! Вы отлично усвоили тему!`,
        en: `Outstanding job, ${profile.name}! You have mastered volume and capacity!`,
      }[lang];
    }
    const topicName = TOPIC_LABELS[weakest[0]][lang];
    return {
      uz: `Tavsiya: "${topicName}" mavzusidagi darsni takrorlang va o'yinlarda mashq qiling!`,
      ru: `Рекомендация: повторите тему «${topicName}» и потренируйтесь в играх!`,
      en: `Recommendation: review "${topicName}" in the lessons and practice in the games!`,
    }[lang];
  };

  return (
    <div className="mx-auto max-w-4xl space-y-5 px-4 py-6">
      {phase === 'intro' && (
        <div className="space-y-6 rounded-3xl border border-sky-200 bg-white p-6 shadow-sm dark:border-sky-800 dark:bg-slate-900 sm:p-8">
          <h1 className="font-display text-3xl font-extrabold text-slate-900 dark:text-white">
            📝 {UI_TEXT.stations.test[lang]}
          </h1>
          <p className="text-base leading-relaxed text-slate-700 dark:text-slate-200">
            {
              {
                uz: "Yakuniy test 64 ta savoldan tasodifiy tanlangan 20 ta savoldan iborat (har bir mavzudan 5 tadan). Test davomida orqaga qaytib bo'lmaydi.",
                ru: 'Итоговый тест состоит из 20 случайных вопросов из банка (по 5 из каждой темы). Возвращаться назад нельзя.',
                en: 'The Final Test draws 20 balanced questions from our 64-question bank (5 per topic). You move forward one question at a time.',
              }[lang]
            }
          </p>

          <div className="rounded-2xl border border-sky-100 bg-sky-50/70 p-4 text-sm font-bold dark:border-sky-900 dark:bg-slate-800">
            {
              {
                uz: "Baholash mezoni: 86–100% = 5 (A'lo) · 71–85% = 4 (Yaxshi) · 56–70% = 3 (Qoniqarli) · <56% = 2",
                ru: 'Шкала оценок: 86–100% = 5 · 71–85% = 4 · 56–70% = 3 · <56% = 2',
                en: 'Grading scale: 86–100% = 5 (A’lo) · 71–85% = 4 (Yaxshi) · 56–70% = 3 · <56% = 2',
              }[lang]
            }
          </div>

          <div className="flex flex-wrap items-center gap-3">
            <button
              type="button"
              onClick={() => setUseTimer(true)}
              className={`min-h-11 cursor-pointer rounded-xl border px-4 text-sm font-bold ${
                useTimer
                  ? 'border-sky-600 bg-sky-600 text-white'
                  : 'border-slate-200 bg-slate-50 dark:border-slate-700 dark:bg-slate-800'
              }`}
            >
              ⏱ { { uz: 'Taymer bilan (20 daq)', ru: 'С таймером (20 мин)', en: 'Timed (20 min)' }[lang] }
            </button>
            <button
              type="button"
              onClick={() => setUseTimer(false)}
              className={`min-h-11 cursor-pointer rounded-xl border px-4 text-sm font-bold ${
                !useTimer
                  ? 'border-sky-600 bg-sky-600 text-white'
                  : 'border-slate-200 bg-slate-50 dark:border-slate-700 dark:bg-slate-800'
              }`}
            >
              { { uz: 'Taymersiz', ru: 'Без таймера', en: 'Untimed' }[lang] }
            </button>
          </div>

          <button
            type="button"
            onClick={startTest}
            className="inline-flex min-h-14 cursor-pointer items-center gap-2 rounded-2xl bg-violet-600 px-8 text-lg font-extrabold text-white shadow-md hover:bg-violet-500"
          >
            <Play className="h-5 w-5" />
            { { uz: 'Testni boshlash', ru: 'Начать тест', en: 'Start Final Test' }[lang] }
          </button>
        </div>
      )}

      {phase === 'running' && currentQ && (
        <div className="space-y-5 rounded-3xl border border-sky-200 bg-white p-6 shadow-sm dark:border-sky-800 dark:bg-slate-900 sm:p-8">
          <div className="flex flex-wrap items-center justify-between gap-2">
            <span className="text-sm font-extrabold text-sky-700 dark:text-sky-300">
              {TOPIC_LABELS[currentQ.topic][lang]} · {qIndex + 1}/{questions.length}
            </span>
            {useTimer && (
              <span className="font-math flex items-center gap-1.5 text-base font-extrabold text-slate-700 dark:text-slate-200">
                <Clock className="h-4 w-4 text-sky-600" />
                {Math.floor(remainingSec / 60)}:
                {String(remainingSec % 60).padStart(2, '0')}
              </span>
            )}
          </div>

          <div className="h-2.5 w-full overflow-hidden rounded-full bg-sky-100 dark:bg-slate-800">
            <div
              className="h-full rounded-full bg-violet-600 transition-all"
              style={{ width: `${((qIndex + 1) / questions.length) * 100}%` }}
            />
          </div>

          <h2 className="font-display text-xl font-extrabold text-slate-900 sm:text-2xl dark:text-white">
            {currentQ.prompt[lang]}
          </h2>

          {/* Question Type Renderers */}
          {currentQ.type === 'number_unit' ? (
            <UnitInput
              value={numVal}
              onChangeValue={setNumVal}
              unit={numUnit}
              onChangeUnit={setNumUnit}
              allowUnitSelector={
                currentQ.expectedUnit !== 'cm' &&
                currentQ.expectedUnit !== 'min'
              }
              fixedUnitLabel={
                currentQ.expectedUnit === 'cm' || currentQ.expectedUnit === 'min'
                  ? currentQ.expectedUnit
                  : undefined
              }
              onEnter={handleSubmitAndNext}
              size="lg"
            />
          ) : currentQ.type === 'matching' && currentQ.matchPairs ? (
            <div className="space-y-3">
              {currentQ.matchPairs.map((pair, leftIdx) => (
                <div
                  key={leftIdx}
                  className="flex flex-wrap items-center justify-between gap-3 rounded-2xl border border-slate-200 bg-slate-50 p-3 dark:border-slate-700 dark:bg-slate-800"
                >
                  <span className="font-bold text-slate-900 dark:text-white">
                    {pair.left[lang]}
                  </span>
                  <select
                    value={matchPicks[leftIdx] ?? ''}
                    onChange={(e) =>
                      setMatchPicks((prev) => ({
                        ...prev,
                        [leftIdx]: Number(e.target.value),
                      }))
                    }
                    className="h-11 min-w-44 rounded-xl border border-sky-300 bg-white px-3 font-bold dark:border-sky-700 dark:bg-slate-900"
                  >
                    <option value="" disabled>
                      — { { uz: 'Tanlang', ru: 'Выберите', en: 'Select' }[lang] } —
                    </option>
                    {shuffledRightOrder.map((origIdx) => (
                      <option key={origIdx} value={origIdx}>
                        {currentQ.matchPairs![origIdx].right[lang]}
                      </option>
                    ))}
                  </select>
                </div>
              ))}
            </div>
          ) : (
            <div className="grid gap-3 sm:grid-cols-2">
              {currentQ.options?.[lang].map((opt, idx) => (
                <button
                  key={opt}
                  type="button"
                  onClick={() => setSelectedOpt(idx)}
                  className={`min-h-14 cursor-pointer rounded-2xl border-2 px-4 py-3 text-left text-base font-bold transition-all ${
                    selectedOpt === idx
                      ? 'border-violet-600 bg-violet-50 text-violet-950 dark:bg-violet-950/60 dark:text-white'
                      : 'border-slate-200 bg-slate-50 text-slate-800 hover:border-sky-400 dark:border-slate-700 dark:bg-slate-800 dark:text-slate-100'
                  }`}
                >
                  {opt}
                </button>
              ))}
            </div>
          )}

          <div className="pt-2">
            <button
              type="button"
              disabled={!canAdvance()}
              onClick={handleSubmitAndNext}
              className="min-h-13 cursor-pointer rounded-2xl bg-violet-600 px-8 text-base font-extrabold text-white shadow-sm hover:bg-violet-500 disabled:opacity-40"
            >
              {qIndex + 1 >= questions.length
                ? { uz: 'Testni yakunlash', ru: 'Завершить тест', en: 'Finish Test' }[lang]
                : { uz: 'Keyingi savol →', ru: 'Следующий вопрос →', en: 'Next Question →' }[lang]}
            </button>
          </div>
        </div>
      )}

      {phase === 'summary' && lastRecord && (
        <div className="space-y-6">
          <div className="rounded-3xl border border-sky-200 bg-white p-6 shadow-sm dark:border-sky-800 dark:bg-slate-900 sm:p-8">
            <div className="flex flex-col items-center gap-4 text-center sm:flex-row sm:justify-between sm:text-left">
              <div>
                <div className="font-display text-3xl font-extrabold text-slate-900 dark:text-white">
                  {gradeLabels[lastRecord.grade][lang]}
                </div>
                <p className="font-math mt-1 text-xl font-extrabold text-sky-700 dark:text-sky-300">
                  {lastRecord.score}/{lastRecord.total} ({lastRecord.percent}%)
                </p>
              </div>
              <div className="flex flex-wrap gap-2">
                <button
                  type="button"
                  onClick={onGoToCertificate}
                  className="inline-flex min-h-12 cursor-pointer items-center gap-2 rounded-xl bg-emerald-600 px-5 text-sm font-extrabold text-white hover:bg-emerald-500"
                >
                  <Award className="h-4 w-4" />
                  { { uz: 'Sertifikatni ochish', ru: 'Открыть сертификат', en: 'View Certificate' }[lang] }
                </button>
                <button
                  type="button"
                  onClick={() => setPhase('intro')}
                  className="inline-flex min-h-12 cursor-pointer items-center gap-2 rounded-xl border border-sky-300 px-4 text-sm font-bold"
                >
                  <RotateCcw className="h-4 w-4" />
                  { { uz: 'Qayta topshirish', ru: 'Пройти снова', en: 'Retake' }[lang] }
                </button>
              </div>
            </div>

            <div className="mt-5">
              <MascotBubble
                lang={lang}
                mood={lastRecord.percent >= 71 ? 'cheering' : 'happy'}
                message={getRecommendation(lastRecord)}
              />
            </div>

            {/* Breakdown by topic */}
            <div className="mt-6 grid gap-3 sm:grid-cols-2">
              {(Object.keys(lastRecord.byTopic) as TopicId[]).map((tid) => {
                const stat = lastRecord.byTopic[tid];
                const pct = Math.round((stat.correct / Math.max(1, stat.total)) * 100);
                return (
                  <div
                    key={tid}
                    className="rounded-2xl border border-slate-200 bg-slate-50 p-3.5 dark:border-slate-800 dark:bg-slate-800"
                  >
                    <div className="flex items-center justify-between text-sm font-bold">
                      <span>{TOPIC_LABELS[tid][lang]}</span>
                      <span className="font-math">
                        {stat.correct}/{stat.total} ({pct}%)
                      </span>
                    </div>
                    <div className="mt-2 h-2 overflow-hidden rounded-full bg-slate-200 dark:bg-slate-700">
                      <div
                        className="h-full rounded-full bg-sky-600"
                        style={{ width: `${pct}%` }}
                      />
                    </div>
                  </div>
                );
              })}
            </div>
          </div>

          {/* Wrong Answers Review */}
          {graded.some((g) => !g.isCorrect) && (
            <div className="space-y-3 rounded-3xl border border-rose-200 bg-white p-6 shadow-sm dark:border-rose-900/60 dark:bg-slate-900">
              <h3 className="font-display text-xl font-extrabold text-rose-700 dark:text-rose-300">
                {
                  {
                    uz: "Xato qilingan savollar tahlili:",
                    ru: 'Разбор ошибок:',
                    en: 'Review of incorrect answers:',
                  }[lang]
                }
              </h3>
              {graded
                .filter((g) => !g.isCorrect)
                .map((item) => (
                  <div
                    key={item.question.id}
                    className="rounded-2xl border border-rose-100 bg-rose-50/50 p-4 dark:border-rose-900/40 dark:bg-rose-950/20"
                  >
                    <div className="font-bold text-slate-900 dark:text-white">
                      {item.question.prompt[lang]}
                    </div>
                    <div className="mt-1.5 flex flex-wrap gap-4 text-sm font-bold">
                      <span className="inline-flex items-center gap-1 text-rose-600 dark:text-rose-400">
                        <XCircle className="h-4 w-4" /> {item.userSummary}
                      </span>
                      <span className="inline-flex items-center gap-1 text-emerald-700 dark:text-emerald-300">
                        <CheckCircle2 className="h-4 w-4" /> {item.correctSummary}
                      </span>
                    </div>
                    <p className="mt-1.5 text-sm font-semibold text-slate-700 dark:text-slate-300">
                      {item.question.explanation[lang].join(' ')}
                    </p>
                  </div>
                ))}
            </div>
          )}
        </div>
      )}
    </div>
  );
};
