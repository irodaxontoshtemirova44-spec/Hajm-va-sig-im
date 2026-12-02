import React, { useEffect, useState } from 'react';
import { ArrowLeft, Check, Eye, Play, RotateCcw, Trophy, Users } from 'lucide-react';
import { Language } from '../types';
import { TEST_BANK } from '../math/testBank';
import { formatNumber } from '../math/units';
import { sound } from '../utils/sound';

interface TeamModeProps {
  lang: Language;
  onExit: () => void;
}

interface Team {
  name: string;
  color: string;
  score: number;
}

const DEFAULT_COLORS = ['bg-sky-600', 'bg-emerald-600', 'bg-amber-500', 'bg-violet-600'];

export const TeamMode: React.FC<TeamModeProps> = ({ lang, onExit }) => {
  const [phase, setPhase] = useState<'setup' | 'play' | 'podium'>('setup');
  const [teamCount, setTeamCount] = useState(2);
  const [teamNames, setTeamNames] = useState(['1-jamoa', '2-jamoa', '3-jamoa', '4-jamoa']);
  const [timerSetting, setTimerSetting] = useState<0 | 30 | 60>(30);
  const [questionLimit, setQuestionLimit] = useState(8);

  const [teams, setTeams] = useState<Team[]>([]);
  const [questions, setQuestions] = useState<typeof TEST_BANK>([]);
  const [qIdx, setQIdx] = useState(0);
  const [revealed, setRevealed] = useState(false);
  const [secondsLeft, setSecondsLeft] = useState(0);
  const [awardedRound, setAwardedRound] = useState<Record<number, boolean>>({});

  useEffect(() => {
    if (phase !== 'play' || timerSetting === 0 || revealed || secondsLeft <= 0) return;
    const t = window.setInterval(() => {
      setSecondsLeft((s) => (s > 0 ? s - 1 : 0));
    }, 1000);
    return () => window.clearInterval(t);
  }, [phase, timerSetting, revealed, secondsLeft]);

  const startGame = () => {
    const initialTeams: Team[] = Array.from({ length: teamCount }, (_, i) => ({
      name: teamNames[i].trim() || `Team ${i + 1}`,
      color: DEFAULT_COLORS[i],
      score: 0,
    }));
    const pool = TEST_BANK.filter((q) => q.type !== 'matching')
      .sort(() => Math.random() - 0.5)
      .slice(0, questionLimit);

    setTeams(initialTeams);
    setQuestions(pool);
    setQIdx(0);
    setRevealed(false);
    setAwardedRound({});
    setSecondsLeft(timerSetting);
    setPhase('play');
  };

  const toggleTeamPoint = (idx: number) => {
    const already = !!awardedRound[idx];
    sound.playSplash();
    setAwardedRound((prev) => ({ ...prev, [idx]: !already }));
    setTeams((prev) =>
      prev.map((tm, i) =>
        i === idx ? { ...tm, score: tm.score + (already ? -10 : 10) } : tm,
      ),
    );
  };

  const nextRound = () => {
    if (qIdx + 1 >= questions.length) {
      sound.playFanfare();
      setPhase('podium');
    } else {
      setQIdx((i) => i + 1);
      setRevealed(false);
      setAwardedRound({});
      setSecondsLeft(timerSetting);
    }
  };

  const currentQ = questions[qIdx];
  const answerText = currentQ
    ? currentQ.options
      ? currentQ.options[lang][currentQ.correctOptionIndex ?? 0]
      : `${formatNumber(currentQ.expectedValue ?? 0)} ${currentQ.expectedUnit ?? ''}`
    : '';

  return (
    <div className="mx-auto max-w-5xl space-y-5 px-4 py-6">
      <div className="flex items-center justify-between">
        <button
          type="button"
          onClick={onExit}
          className="inline-flex min-h-11 cursor-pointer items-center gap-2 rounded-xl border border-sky-200 bg-white px-4 text-sm font-bold text-slate-800 dark:border-sky-800 dark:bg-slate-900 dark:text-slate-100"
        >
          <ArrowLeft className="h-4 w-4" />
          { { uz: "O'yinlarga qaytish", ru: 'Назад к играм', en: 'Back to Games' }[lang] }
        </button>
        <div className="flex items-center gap-2 font-display text-xl font-extrabold text-indigo-700 dark:text-indigo-300">
          <Users className="h-6 w-6" />
          {
            {
              uz: 'Sinf jamoalari musobaqasi',
              ru: 'Командная игра для класса',
              en: 'Classroom Team Mode',
            }[lang]
          }
        </div>
      </div>

      {phase === 'setup' && (
        <div className="space-y-6 rounded-3xl border border-indigo-200 bg-white p-6 shadow-sm dark:border-indigo-900 dark:bg-slate-900 sm:p-8">
          <div className="grid gap-6 sm:grid-cols-2">
            <div>
              <div className="text-sm font-bold text-slate-700 dark:text-slate-200">
                { { uz: 'Jamoalar soni:', ru: 'Количество команд:', en: 'Number of teams:' }[lang] }
              </div>
              <div className="mt-2 flex gap-2">
                {[2, 3, 4].map((n) => (
                  <button
                    key={n}
                    type="button"
                    onClick={() => setTeamCount(n)}
                    className={`min-h-12 flex-1 cursor-pointer rounded-xl border text-lg font-extrabold ${
                      teamCount === n
                        ? 'border-indigo-600 bg-indigo-600 text-white'
                        : 'border-slate-200 bg-slate-50 dark:border-slate-700 dark:bg-slate-800'
                    }`}
                  >
                    {n}
                  </button>
                ))}
              </div>
            </div>

            <div>
              <div className="text-sm font-bold text-slate-700 dark:text-slate-200">
                { { uz: 'Taymer:', ru: 'Таймер:', en: 'Timer:' }[lang] }
              </div>
              <div className="mt-2 flex gap-2">
                {([0, 30, 60] as const).map((sec) => (
                  <button
                    key={sec}
                    type="button"
                    onClick={() => setTimerSetting(sec)}
                    className={`min-h-12 flex-1 cursor-pointer rounded-xl border text-sm font-extrabold ${
                      timerSetting === sec
                        ? 'border-indigo-600 bg-indigo-600 text-white'
                        : 'border-slate-200 bg-slate-50 dark:border-slate-700 dark:bg-slate-800'
                    }`}
                  >
                    {sec === 0 ? { uz: "Yo'q", ru: 'Без', en: 'Off' }[lang] : `${sec} s`}
                  </button>
                ))}
              </div>
            </div>
          </div>

          <div className="grid gap-3 sm:grid-cols-2">
            {Array.from({ length: teamCount }, (_, i) => (
              <div key={i}>
                <label className="text-xs font-bold text-slate-500">
                  Team {i + 1}
                </label>
                <input
                  type="text"
                  value={teamNames[i]}
                  onChange={(e) => {
                    const next = [...teamNames];
                    next[i] = e.target.value;
                    setTeamNames(next);
                  }}
                  className="mt-1 h-12 w-full rounded-xl border border-slate-200 bg-slate-50 px-3 font-bold dark:border-slate-700 dark:bg-slate-800"
                />
              </div>
            ))}
          </div>

          <div className="flex items-center justify-between gap-4">
            <div className="flex items-center gap-2">
              <span className="text-sm font-bold">
                { { uz: 'Savollar:', ru: 'Вопросов:', en: 'Questions:' }[lang] }
              </span>
              {[6, 8, 12].map((q) => (
                <button
                  key={q}
                  type="button"
                  onClick={() => setQuestionLimit(q)}
                  className={`min-h-10 cursor-pointer rounded-xl border px-3 font-bold ${
                    questionLimit === q
                      ? 'border-indigo-600 bg-indigo-600 text-white'
                      : 'border-slate-200 bg-slate-50 dark:border-slate-700 dark:bg-slate-800'
                  }`}
                >
                  {q}
                </button>
              ))}
            </div>

            <button
              type="button"
              onClick={startGame}
              className="inline-flex min-h-14 cursor-pointer items-center gap-2 rounded-2xl bg-indigo-600 px-8 text-lg font-extrabold text-white shadow-md hover:bg-indigo-500"
            >
              <Play className="h-5 w-5" />
              { { uz: 'Musobaqani boshlash', ru: 'Начать игру', en: 'Start Match' }[lang] }
            </button>
          </div>
        </div>
      )}

      {phase === 'play' && currentQ && (
        <div className="space-y-5">
          {/* Live Scoreboard */}
          <div className="grid gap-3 sm:grid-cols-2 lg:grid-cols-4">
            {teams.map((tm, i) => (
              <div
                key={i}
                className={`${tm.color} flex items-center justify-between rounded-2xl p-4 text-white shadow-sm`}
              >
                <span className="truncate font-display text-lg font-extrabold">
                  {tm.name}
                </span>
                <span className="font-math text-2xl font-extrabold">{tm.score}</span>
              </div>
            ))}
          </div>

          {/* Big Projector Question Card */}
          <div className="rounded-3xl border border-indigo-200 bg-white p-6 shadow-md dark:border-indigo-900 dark:bg-slate-900 sm:p-10">
            <div className="flex items-center justify-between text-sm font-bold text-slate-500">
              <span>
                {qIdx + 1} / {questions.length}
              </span>
              {timerSetting > 0 && (
                <span
                  className={`font-math text-xl font-extrabold ${
                    secondsLeft <= 5 ? 'text-rose-600' : 'text-indigo-600 dark:text-indigo-300'
                  }`}
                >
                  ⏱ {secondsLeft}s
                </span>
              )}
            </div>

            <h2 className="font-display mt-4 text-2xl leading-snug font-extrabold text-slate-900 sm:text-4xl dark:text-white">
              {currentQ.prompt[lang]}
            </h2>

            {currentQ.options && (
              <div className="mt-6 grid gap-3 sm:grid-cols-2">
                {currentQ.options[lang].map((opt, i) => (
                  <div
                    key={opt}
                    className={`rounded-2xl border p-4 text-lg font-bold ${
                      revealed && i === currentQ.correctOptionIndex
                        ? 'border-emerald-500 bg-emerald-100 text-emerald-950 dark:bg-emerald-900/60 dark:text-emerald-100'
                        : 'border-slate-200 bg-slate-50 dark:border-slate-700 dark:bg-slate-800'
                    }`}
                  >
                    {opt}
                  </div>
                ))}
              </div>
            )}

            {!revealed ? (
              <div className="mt-8">
                <button
                  type="button"
                  onClick={() => setRevealed(true)}
                  className="inline-flex min-h-14 cursor-pointer items-center gap-2 rounded-2xl bg-indigo-600 px-7 text-lg font-extrabold text-white hover:bg-indigo-500"
                >
                  <Eye className="h-5 w-5" />
                  { { uz: "Javobni ko'rsatish", ru: 'Показать ответ', en: 'Reveal Answer' }[lang] }
                </button>
              </div>
            ) : (
              <div className="mt-6 space-y-5 border-t border-slate-200 pt-5 dark:border-slate-800">
                <div className="rounded-2xl bg-emerald-50 p-4 dark:bg-emerald-950/50">
                  <div className="font-display text-2xl font-extrabold text-emerald-800 dark:text-emerald-200">
                    ✓ {answerText}
                  </div>
                  <p className="mt-1 text-base font-semibold text-emerald-900 dark:text-emerald-100">
                    {currentQ.explanation[lang][0]}
                  </p>
                </div>

                <div>
                  <div className="mb-2 text-sm font-bold text-slate-600 dark:text-slate-300">
                    {
                      {
                        uz: "To'g'ri topgan jamoalarni bosing (+10 ball):",
                        ru: 'Нажмите на команды, ответившие верно (+10 баллов):',
                        en: 'Tap teams that answered correctly (+10 pts):',
                      }[lang]
                    }
                  </div>
                  <div className="flex flex-wrap gap-2.5">
                    {teams.map((tm, idx) => (
                      <button
                        key={idx}
                        type="button"
                        onClick={() => toggleTeamPoint(idx)}
                        className={`inline-flex min-h-12 cursor-pointer items-center gap-2 rounded-xl border px-4 py-2 font-bold transition-all ${
                          awardedRound[idx]
                            ? 'border-emerald-600 bg-emerald-600 text-white'
                            : 'border-slate-300 bg-white text-slate-800 dark:border-slate-700 dark:bg-slate-800 dark:text-slate-100'
                        }`}
                      >
                        {awardedRound[idx] && <Check className="h-4 w-4" />}
                        {tm.name}
                      </button>
                    ))}
                  </div>
                </div>

                <button
                  type="button"
                  onClick={nextRound}
                  className="min-h-14 cursor-pointer rounded-2xl bg-sky-600 px-8 text-lg font-extrabold text-white hover:bg-sky-500"
                >
                  {qIdx + 1 >= questions.length
                    ? { uz: "G'oliblarni ko'rish", ru: 'Итоги игры', en: 'Show Winner' }[lang]
                    : { uz: 'Keyingi savol →', ru: 'Следующий вопрос →', en: 'Next Question →' }[lang]}
                </button>
              </div>
            )}
          </div>
        </div>
      )}

      {phase === 'podium' && (
        <div className="space-y-6 rounded-3xl border border-amber-300 bg-white p-8 text-center shadow-md dark:border-amber-800 dark:bg-slate-900">
          <Trophy className="mx-auto h-16 w-16 text-amber-500" />
          <h2 className="font-display text-3xl font-extrabold text-slate-900 dark:text-white">
            { { uz: 'Musobaqa natijalari!', ru: 'Результаты игры!', en: 'Final Standings!' }[lang] }
          </h2>
          <div className="mx-auto max-w-md space-y-3">
            {[...teams]
              .sort((a, b) => b.score - a.score)
              .map((tm, rank) => (
                <div
                  key={tm.name}
                  className="flex items-center justify-between rounded-2xl border border-amber-200 bg-amber-50/70 px-5 py-4 dark:border-amber-900 dark:bg-slate-800"
                >
                  <span className="font-display text-xl font-extrabold">
                    #{rank + 1} · {tm.name}
                  </span>
                  <span className="font-math text-2xl font-extrabold text-amber-600 dark:text-amber-300">
                    {tm.score}
                  </span>
                </div>
              ))}
          </div>
          <button
            type="button"
            onClick={() => setPhase('setup')}
            className="inline-flex min-h-12 cursor-pointer items-center gap-2 rounded-2xl bg-indigo-600 px-6 font-bold text-white"
          >
            <RotateCcw className="h-4 w-4" />
            { { uz: 'Yana o‘ynash', ru: 'Играть снова', en: 'Play Again' }[lang] }
          </button>
        </div>
      )}
    </div>
  );
};
