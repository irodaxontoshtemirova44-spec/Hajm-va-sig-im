import React, { useEffect, useState } from 'react';
import { ArrowLeft, CheckCircle2, Droplets, RotateCcw, Timer, Trophy, Users } from 'lucide-react';
import { BadgeId, Language, StudentProfile } from '../types';
import { Box3DViewer } from './Box3DViewer';
import { MascotBubble } from './Mascot';
import { TeamMode } from './TeamMode';
import { parseStudentNumber } from '../math/units';
import { sound } from '../utils/sound';
import { UI_TEXT } from '../i18n/translations';

interface GamesSectionProps {
  profile: StudentProfile;
  openTeamDirectly?: boolean;
  onClearDirectTeam?: () => void;
  onGameReward: (gameId: string, stars: number, badge?: BadgeId, converterScore?: number) => void;
  onToggle2D: () => void;
}

type GameId = 'lobby' | 'builder' | 'aquarium' | 'race' | 'compare' | 'detective' | 'team';

export const GamesSection: React.FC<GamesSectionProps> = ({
  profile,
  openTeamDirectly,
  onClearDirectTeam,
  onGameReward,
  onToggle2D,
}) => {
  const lang = profile.language;
  const darkMode = profile.theme === 'dark';

  const [activeGame, setActiveGame] = useState<GameId>(
    openTeamDirectly ? 'team' : 'lobby',
  );

  useEffect(() => {
    if (openTeamDirectly) {
      setActiveGame('team');
      onClearDirectTeam?.();
    }
  }, [openTeamDirectly, onClearDirectTeam]);

  // ========== 1. CUBE BUILDER ==========
  const TARGET_VOLUMES = [24, 36, 48, 60];
  const [targetIdx, setTargetIdx] = useState(0);
  const [cbA, setCbA] = useState(4);
  const [cbB, setCbB] = useState(3);
  const [cbC, setCbC] = useState(2);
  const [foundCombos, setFoundCombos] = useState<string[]>([]);
  const [cbMsg, setCbMsg] = useState('');

  const targetVol = TARGET_VOLUMES[targetIdx];
  const currentBuilderVol = cbA * cbB * cbC;

  const submitBuilderCombo = () => {
    if (currentBuilderVol !== targetVol) {
      sound.playBloop();
      setCbMsg(
        {
          uz: `Hozir ${currentBuilderVol} cm³. Maqsad: ${targetVol} cm³!`,
          ru: `Сейчас ${currentBuilderVol} cm³. Цель: ${targetVol} cm³!`,
          en: `Current is ${currentBuilderVol} cm³. Target: ${targetVol} cm³!`,
        }[lang],
      );
      return;
    }
    const key = `${cbA}×${cbB}×${cbC}`;
    if (foundCombos.includes(key)) {
      sound.playBloop();
      setCbMsg(
        {
          uz: `${key} kombinatsiyasi allaqachon topilgan! Boshqasini sinang.`,
          ru: `Комбинация ${key} уже найдена! Попробуйте другую.`,
          en: `${key} is already found! Try another combination.`,
        }[lang],
      );
      return;
    }
    const next = [...foundCombos, key];
    setFoundCombos(next);
    sound.playSplash();
    setCbMsg(
      {
        uz: `Barakalla! ${key} = ${targetVol} cm³ (+2 ⭐)`,
        ru: `Молодец! ${key} = ${targetVol} cm³ (+2 ⭐)`,
        en: `Awesome! ${key} = ${targetVol} cm³ (+2 ⭐)`,
      }[lang],
    );
    onGameReward('builder', 2, next.length >= 3 ? 'cube_master' : undefined);
  };

  // ========== 2. FILL THE AQUARIUM ==========
  const AQUA_LEVELS = [
    { a: 50, b: 20, c: 30, containerL: 5 }, // 30 l -> 6 buckets of 5l
    { a: 40, b: 25, c: 40, containerL: 10 }, // 40 l -> 4 buckets of 10l
    { a: 50, b: 40, c: 25, containerL: 5 }, // 50 l -> 10 buckets of 5l
    { a: 25, b: 20, c: 20, containerL: 1 }, // 10 l -> 10 bottles of 1l
  ];
  const [aqIdx, setAqIdx] = useState(0);
  const [aqPredict, setAqPredict] = useState('');
  const [aqLocked, setAqLocked] = useState(false);
  const [aqPoured, setAqPoured] = useState(0);
  const [aqMsg, setAqMsg] = useState('');

  const aqLevel = AQUA_LEVELS[aqIdx];
  const aqTotalLitres = (aqLevel.a * aqLevel.b * aqLevel.c) / 1000;
  const aqNeeded = aqTotalLitres / aqLevel.containerL;
  const aqLitresNow = Math.min(aqTotalLitres, aqPoured * aqLevel.containerL);
  const aqPercent = Math.round((aqLitresNow / aqTotalLitres) * 100);

  const pourOneContainer = () => {
    if (aqPoured >= aqNeeded) return;
    sound.playPour();
    const next = aqPoured + 1;
    setAqPoured(next);
    if (next === aqNeeded) {
      sound.playFanfare();
      const pred = parseStudentNumber(aqPredict) ?? 0;
      const diff = Math.abs(pred - aqNeeded);
      const bonus = diff === 0 ? 5 : diff <= 1 ? 3 : 2;
      setAqMsg(
        {
          uz: `Akvarium to'ldi! Baliqlar suzmoqda! Siz ${aqNeeded} ta idish quydingiz (+${bonus} ⭐).`,
          ru: `Аквариум полон! Рыбки плавают! Понадобилось ${aqNeeded} (+${bonus} ⭐).`,
          en: `Aquarium full! Fish are happy! It took ${aqNeeded} pours (+${bonus} ⭐).`,
        }[lang],
      );
      onGameReward('aquarium', bonus, 'aquarium_keeper');
    }
  };

  // ========== 3. UNIT CONVERTER RACE ==========
  interface RaceQ {
    prompt: string;
    expected: number;
    unit: string;
  }
  const makeRaceQ = (): RaceQ => {
    const type = Math.floor(Math.random() * 6);
    const n = Math.floor(Math.random() * 9) + 1;
    if (type === 0) return { prompt: `${n} l = ? ml`, expected: n * 1000, unit: 'ml' };
    if (type === 1) return { prompt: `${n} l = ? cm³`, expected: n * 1000, unit: 'cm³' };
    if (type === 2) return { prompt: `${n * 1000 + 500} ml = ? l`, expected: n + 0.5, unit: 'l' };
    if (type === 3) return { prompt: `${n} dm³ = ? cm³`, expected: n * 1000, unit: 'cm³' };
    if (type === 4) return { prompt: `${n} m³ = ? l`, expected: n * 1000, unit: 'l' };
    return { prompt: `${n * 1000} cm³ = ? dm³`, expected: n, unit: 'dm³' };
  };

  const [raceActive, setRaceActive] = useState(false);
  const [raceFinished, setRaceFinished] = useState(false);
  const [raceTime, setRaceTime] = useState(60);
  const [raceScore, setRaceScore] = useState(0);
  const [raceQ, setRaceQ] = useState<RaceQ>(() => makeRaceQ());
  const [raceInput, setRaceInput] = useState('');

  useEffect(() => {
    if (activeGame !== 'race' || !raceActive) return;
    if (raceTime <= 0) {
      setRaceActive(false);
      setRaceFinished(true);
      sound.playFanfare();
      onGameReward(
        'race',
        Math.max(1, raceScore),
        raceScore >= 5 ? 'unit_wizard' : undefined,
        raceScore,
      );
      return;
    }
    const id = window.setInterval(() => setRaceTime((t) => t - 1), 1000);
    return () => window.clearInterval(id);
  }, [activeGame, raceActive, raceTime, raceScore, onGameReward]);

  const submitRace = (e: React.FormEvent) => {
    e.preventDefault();
    const val = parseStudentNumber(raceInput);
    if (val === null) return;
    if (Math.abs(val - raceQ.expected) < 0.001) {
      sound.playSplash();
      setRaceScore((s) => s + 1);
    } else {
      sound.playBloop();
    }
    setRaceInput('');
    setRaceQ(makeRaceQ());
  };

  // ========== 4. WHICH HOLDS MORE? ==========
  const COMPARE_PAIRS = [
    {
      leftLabel: '20 cm × 10 cm × 5 cm',
      leftL: 1.0,
      rightLabel: '0.8 l',
      rightL: 0.8,
      explain: {
        uz: '20 × 10 × 5 = 1000 cm³ = 1 litr > 0.8 litr.',
        ru: '20 × 10 × 5 = 1000 cm³ = 1 л > 0.8 л.',
        en: '20 × 10 × 5 = 1000 cm³ = 1 l > 0.8 l.',
      },
    },
    {
      leftLabel: '1 dm³',
      leftL: 1.0,
      rightLabel: '1000 ml',
      rightL: 1.0,
      explain: {
        uz: '1 dm³ = 1 l = 1000 ml. Ular TENG!',
        ru: '1 dm³ = 1 l = 1000 ml. Они РАВНЫ!',
        en: '1 dm³ = 1 l = 1000 ml. They are EQUAL!',
      },
    },
    {
      leftLabel: '25 cm × 20 cm × 10 cm',
      leftL: 5.0,
      rightLabel: '6 litr',
      rightL: 6.0,
      explain: {
        uz: '25 × 20 × 10 = 5000 cm³ = 5 litr < 6 litr.',
        ru: '25 × 20 × 10 = 5000 cm³ = 5 л < 6 л.',
        en: '25 × 20 × 10 = 5000 cm³ = 5 l < 6 l.',
      },
    },
    {
      leftLabel: '2 m³',
      leftL: 2000,
      rightLabel: '1500 l',
      rightL: 1500,
      explain: {
        uz: '2 m³ = 2000 l > 1500 l.',
        ru: '2 m³ = 2000 l > 1500 l.',
        en: '2 m³ = 2000 l > 1500 l.',
      },
    },
  ];
  const [cmpIdx, setCmpIdx] = useState(0);
  const [cmpPick, setCmpPick] = useState<'left' | 'equal' | 'right' | null>(null);
  const cmpPair = COMPARE_PAIRS[cmpIdx];
  const cmpWinner: 'left' | 'equal' | 'right' =
    cmpPair.leftL > cmpPair.rightL
      ? 'left'
      : cmpPair.rightL > cmpPair.leftL
      ? 'right'
      : 'equal';

  // ========== 5. VOLUME DETECTIVE ==========
  const DETECTIVE_CASES = [
    {
      problem: {
        uz: '3 dm³ ni cm³ ga aylantiring:',
        ru: 'Переведите 3 dm³ в cm³:',
        en: 'Convert 3 dm³ to cm³:',
      },
      steps: [
        { text: '1 dm³ = 100 cm³', buggy: true },
        { text: '3 dm³ = 3 × 100', buggy: false },
        { text: '= 300 cm³', buggy: false },
      ],
      fixes: {
        uz: ['1 dm³ = 10 cm³', '1 dm³ = 1000 cm³', '1 dm³ = 10 000 cm³'],
        ru: ['1 dm³ = 10 cm³', '1 dm³ = 1000 cm³', '1 dm³ = 10 000 cm³'],
        en: ['1 dm³ = 10 cm³', '1 dm³ = 1000 cm³', '1 dm³ = 10,000 cm³'],
      },
      correctFix: 1,
    },
    {
      problem: {
        uz: 'O‘lchamlari 5 cm, 4 cm, 3 cm bo‘lgan kuboidning hajmini toping:',
        ru: 'Найдите объём параллелепипеда 5 cm, 4 cm, 3 cm:',
        en: 'Find the volume of a 5 cm × 4 cm × 3 cm cuboid:',
      },
      steps: [
        { text: 'a = 5 cm, b = 4 cm, c = 3 cm', buggy: false },
        { text: 'V = 5 + 4 + 3', buggy: true },
        { text: 'V = 12 cm³', buggy: false },
      ],
      fixes: {
        uz: ['V = 5 × 4 × 3 = 60 cm³', 'V = 5 × 4 + 3 = 23 cm³', 'V = 5 × 3 = 15 cm³'],
        ru: ['V = 5 × 4 × 3 = 60 cm³', 'V = 5 × 4 + 3 = 23 cm³', 'V = 5 × 3 = 15 cm³'],
        en: ['V = 5 × 4 × 3 = 60 cm³', 'V = 5 × 4 + 3 = 23 cm³', 'V = 5 × 3 = 15 cm³'],
      },
      correctFix: 0,
    },
    {
      problem: {
        uz: '4000 cm³ suv necha litr?',
        ru: 'Сколько литров в 4000 cm³?',
        en: 'How many litres is 4000 cm³?',
      },
      steps: [
        { text: '1 l = 1 cm³', buggy: true },
        { text: '4000 cm³ = 4000 l', buggy: false },
      ],
      fixes: {
        uz: ['1 l = 100 cm³ → 40 l', '1 l = 1000 cm³ → 4 l', '1 l = 10 cm³ → 400 l'],
        ru: ['1 l = 100 cm³ → 40 l', '1 l = 1000 cm³ → 4 l', '1 l = 10 cm³ → 400 l'],
        en: ['1 l = 100 cm³ → 40 l', '1 l = 1000 cm³ → 4 l', '1 l = 10 cm³ → 400 l'],
      },
      correctFix: 1,
    },
    {
      problem: {
        uz: '50×20×40 cm akvariumga 25 cm balandlikda suv quyildi. Suv hajmi?',
        ru: 'В аквариум 50×20×40 cm налили воду до 25 cm. Объём воды?',
        en: 'A 50×20×40 cm tank has water 25 cm deep. Water volume?',
      },
      steps: [
        { text: 'a = 50 cm, b = 20 cm', buggy: false },
        { text: 'V = 50 × 20 × 40 = 40 000 cm³', buggy: true },
        { text: '40 000 ÷ 1000 = 40 l', buggy: false },
      ],
      fixes: {
        uz: ['V = 50 × 20 × 25 = 25 000 cm³ = 25 l', 'V = 50 × 20 × 15 = 15 l', 'V = 50 × 40 × 25 = 50 l'],
        ru: ['V = 50 × 20 × 25 = 25 000 cm³ = 25 l', 'V = 50 × 20 × 15 = 15 l', 'V = 50 × 40 × 25 = 50 l'],
        en: ['V = 50 × 20 × 25 = 25,000 cm³ = 25 l', 'V = 50 × 20 × 15 = 15 l', 'V = 50 × 40 × 25 = 50 l'],
      },
      correctFix: 0,
    },
  ];
  const [detIdx, setDetIdx] = useState(0);
  const [detPickedStep, setDetPickedStep] = useState<number | null>(null);
  const [detSolvedCount, setDetSolvedCount] = useState(0);
  const [detDone, setDetDone] = useState(false);

  if (activeGame === 'team') {
    return <TeamMode lang={lang} onExit={() => setActiveGame('lobby')} />;
  }

  return (
    <div className="mx-auto max-w-6xl space-y-5 px-4 py-6">
      {activeGame !== 'lobby' && (
        <button
          type="button"
          onClick={() => setActiveGame('lobby')}
          className="inline-flex min-h-11 cursor-pointer items-center gap-2 rounded-xl border border-sky-200 bg-white px-4 text-sm font-bold text-slate-800 hover:bg-sky-50 dark:border-sky-800 dark:bg-slate-900 dark:text-slate-100"
        >
          <ArrowLeft className="h-4 w-4" />
          { { uz: "O'yinlar ro'yxati", ru: 'Все игры', en: 'All Games' }[lang] }
        </button>
      )}

      {/* LOBBY */}
      {activeGame === 'lobby' && (
        <div className="space-y-5">
          <div className="grid gap-4 sm:grid-cols-2 lg:grid-cols-3">
            {(
              [
                {
                  id: 'builder',
                  icon: '🧱',
                  title: { uz: 'Kub ustasi', ru: 'Строитель кубов', en: 'Cube Builder' },
                  desc: {
                    uz: 'Berilgan hajmga mos 3D shakllar yasang',
                    ru: 'Соберите 3D-фигуры нужного объёма',
                    en: 'Build 3D cuboids to match a target volume',
                  },
                },
                {
                  id: 'aquarium',
                  icon: '🐠',
                  title: { uz: "Akvariumni to'ldiring", ru: 'Наполни аквариум', en: 'Fill the Aquarium' },
                  desc: {
                    uz: 'Chelaklar sonini taxmin qiling va suv quying',
                    ru: 'Угадайте число вёдер и налейте воду рыбкам',
                    en: 'Predict buckets needed & pour to reveal fish',
                  },
                },
                {
                  id: 'race',
                  icon: '🏁',
                  title: { uz: 'Birliklar poygasi (60s)', ru: 'Гонка единиц (60с)', en: 'Unit Converter Race (60s)' },
                  desc: {
                    uz: `Rekordingiz: ${profile.bestConverterScore} ball`,
                    ru: `Ваш рекорд: ${profile.bestConverterScore}`,
                    en: `Personal best: ${profile.bestConverterScore}`,
                  },
                },
                {
                  id: 'compare',
                  icon: '⚖️',
                  title: { uz: "Qaysi biriga ko'proq sig'adi?", ru: 'Что вместит больше?', en: 'Which Holds More?' },
                  desc: {
                    uz: 'Turli birlikdagi ikki idishni taqqoslang',
                    ru: 'Сравните два сосуда в разных единицах',
                    en: 'Compare two containers in mixed units',
                  },
                },
                {
                  id: 'detective',
                  icon: '🔍',
                  title: { uz: 'Hajm izquvari', ru: 'Детектив объёма', en: 'Volume Detective' },
                  desc: {
                    uz: "Yechimdagi bitta yashirin xatoni toping",
                    ru: 'Найдите одну ошибку в готовом решении',
                    en: 'Spot the one wrong step in a solution',
                  },
                },
              ] as const
            ).map((g) => (
              <button
                key={g.id}
                type="button"
                onClick={() => setActiveGame(g.id)}
                className="flex min-h-40 cursor-pointer flex-col justify-between rounded-3xl border border-sky-200 bg-white p-5 text-left shadow-sm transition-all hover:-translate-y-0.5 hover:border-sky-400 hover:shadow-md dark:border-sky-800 dark:bg-slate-900"
              >
                <span className="text-4xl" aria-hidden="true">
                  {g.icon}
                </span>
                <div className="mt-3">
                  <h2 className="font-display text-xl font-extrabold text-slate-900 dark:text-white">
                    {g.title[lang]}
                  </h2>
                  <p className="mt-1 text-sm text-slate-600 dark:text-slate-300">
                    {g.desc[lang]}
                  </p>
                </div>
              </button>
            ))}

            {/* Classroom Team Mode card */}
            <button
              type="button"
              onClick={() => setActiveGame('team')}
              className="flex min-h-40 cursor-pointer flex-col justify-between rounded-3xl border border-indigo-300 bg-gradient-to-br from-indigo-600 to-sky-600 p-5 text-left text-white shadow-md transition-transform hover:-translate-y-0.5"
            >
              <Users className="h-10 w-10" />
              <div className="mt-3">
                <h2 className="font-display text-xl font-extrabold">
                  🏫{' '}
                  {
                    {
                      uz: 'Sinf jamoalari rejimi',
                      ru: 'Командный режим (проектор)',
                      en: 'Classroom Team Mode',
                    }[lang]
                  }
                </h2>
                <p className="mt-1 text-sm text-indigo-100">
                  {
                    {
                      uz: 'Proyektor uchun 2–4 jamoa musobaqasi',
                      ru: 'Для проектора: 2–4 команды с табло',
                      en: 'Projector mode for 2–4 teams with live scoreboard',
                    }[lang]
                  }
                </p>
              </div>
            </button>
          </div>
        </div>
      )}

      {/* GAME A: CUBE BUILDER */}
      {activeGame === 'builder' && (
        <div className="grid gap-6 rounded-3xl border border-sky-200 bg-white p-6 shadow-sm dark:border-sky-800 dark:bg-slate-900 lg:grid-cols-12">
          <div className="space-y-4 lg:col-span-5">
            <div className="flex items-center justify-between">
              <h2 className="font-display text-2xl font-extrabold">
                🧱 { { uz: 'Kub ustasi', ru: 'Строитель кубов', en: 'Cube Builder' }[lang] }
              </h2>
              <button
                type="button"
                onClick={() => {
                  setTargetIdx((i) => (i + 1) % TARGET_VOLUMES.length);
                  setFoundCombos([]);
                  setCbMsg('');
                }}
                className="cursor-pointer rounded-xl bg-sky-100 px-3 py-1.5 text-xs font-extrabold text-sky-800 dark:bg-sky-900 dark:text-sky-200"
              >
                { { uz: 'Yangi maqsad', ru: 'Новая цель', en: 'Next Target' }[lang] } →
              </button>
            </div>

            <div className="font-math rounded-2xl bg-sky-50 p-4 text-center dark:bg-sky-950/60">
              <div className="text-xs font-bold text-slate-600 dark:text-slate-300">
                { { uz: 'Maqsad hajm:', ru: 'Целевой объём:', en: 'Target volume:' }[lang] }
              </div>
              <div className="text-3xl font-extrabold text-sky-700 dark:text-sky-300">
                {targetVol} cm³
              </div>
              <div className="mt-1 text-sm font-bold">
                { { uz: 'Sizning kuboid:', ru: 'Ваша фигура:', en: 'Your cuboid:' }[lang] }{' '}
                <span
                  className={
                    currentBuilderVol === targetVol
                      ? 'text-emerald-600 dark:text-emerald-400'
                      : 'text-amber-600 dark:text-amber-300'
                  }
                >
                  {cbA} × {cbB} × {cbC} = {currentBuilderVol} cm³
                </span>
              </div>
            </div>

            <div className="space-y-2.5">
              <label className="block text-sm font-bold">
                a = {cbA} cm
                <input
                  type="range"
                  min={1}
                  max={10}
                  value={cbA}
                  onChange={(e) => setCbA(Number(e.target.value))}
                  className="w-full accent-sky-600"
                />
              </label>
              <label className="block text-sm font-bold">
                b = {cbB} cm
                <input
                  type="range"
                  min={1}
                  max={10}
                  value={cbB}
                  onChange={(e) => setCbB(Number(e.target.value))}
                  className="w-full accent-sky-600"
                />
              </label>
              <label className="block text-sm font-bold">
                c = {cbC} cm
                <input
                  type="range"
                  min={1}
                  max={10}
                  value={cbC}
                  onChange={(e) => setCbC(Number(e.target.value))}
                  className="w-full accent-sky-600"
                />
              </label>
            </div>

            <button
              type="button"
              onClick={submitBuilderCombo}
              className="min-h-12 w-full cursor-pointer rounded-xl bg-emerald-600 font-extrabold text-white hover:bg-emerald-500"
            >
              { { uz: 'Tasdiqlash', ru: 'Построить!', en: 'Lock Shape!' }[lang] }
            </button>

            {cbMsg && <MascotBubble lang={lang} mood="happy" message={cbMsg} />}

            {foundCombos.length > 0 && (
              <div className="text-xs font-bold text-slate-600 dark:text-slate-300">
                {foundCombos.join(' · ')}
              </div>
            )}
          </div>

          <div className="lg:col-span-7">
            <Box3DViewer
              a={cbA}
              b={cbB}
              c={cbC}
              unitLabel="cm"
              lang={lang}
              prefer2D={profile.prefer2D}
              darkMode={darkMode}
              onToggleMode={onToggle2D}
              height={340}
            />
          </div>
        </div>
      )}

      {/* GAME B: FILL THE AQUARIUM */}
      {activeGame === 'aquarium' && (
        <div className="grid gap-6 rounded-3xl border border-sky-200 bg-white p-6 shadow-sm dark:border-sky-800 dark:bg-slate-900 lg:grid-cols-12">
          <div className="space-y-4 lg:col-span-6">
            <h2 className="font-display text-2xl font-extrabold">
              🐠 { { uz: "Akvariumni to'ldiring", ru: 'Наполни аквариум', en: 'Fill the Aquarium' }[lang] }
            </h2>
            <p className="text-base font-bold text-slate-800 dark:text-slate-100">
              {
                {
                  uz: `Akvarium: ${aqLevel.a} cm × ${aqLevel.b} cm × ${aqLevel.c} cm. Idish hajmi: ${aqLevel.containerL} litr.`,
                  ru: `Аквариум: ${aqLevel.a} cm × ${aqLevel.b} cm × ${aqLevel.c} cm. Ведро/бутылка: ${aqLevel.containerL} л.`,
                  en: `Aquarium: ${aqLevel.a} cm × ${aqLevel.b} cm × ${aqLevel.c} cm. Pourer size: ${aqLevel.containerL} l.`,
                }[lang]
              }
            </p>

            {!aqLocked ? (
              <div className="space-y-3 rounded-2xl bg-sky-50 p-4 dark:bg-slate-800">
                <label className="block text-sm font-bold">
                  {
                    {
                      uz: `Avval taxmin qiling: nechta ${aqLevel.containerL} litrli idish kerak?`,
                      ru: `Сначала предскажите: сколько ёмкостей по ${aqLevel.containerL} л понадобится?`,
                      en: `Predict first: how many ${aqLevel.containerL}-litre pours are needed?`,
                    }[lang]
                  }
                </label>
                <div className="flex gap-2">
                  <input
                    type="number"
                    min={1}
                    value={aqPredict}
                    onChange={(e) => setAqPredict(e.target.value)}
                    className="font-math h-12 w-28 rounded-xl border-2 border-sky-300 bg-white px-3 text-lg font-bold dark:border-sky-700 dark:bg-slate-900"
                    placeholder="?"
                  />
                  <button
                    type="button"
                    disabled={!aqPredict}
                    onClick={() => setAqLocked(true)}
                    className="min-h-12 cursor-pointer rounded-xl bg-sky-600 px-5 font-extrabold text-white disabled:opacity-50"
                  >
                    { { uz: 'Boshlash!', ru: 'Начать!', en: 'Lock Guess!' }[lang] }
                  </button>
                </div>
              </div>
            ) : (
              <div className="space-y-4">
                <div className="flex items-center justify-between rounded-2xl bg-sky-50 p-4 dark:bg-slate-800">
                  <div>
                    <div className="text-xs font-bold text-slate-500">
                      { { uz: 'Quyildi:', ru: 'Налито:', en: 'Poured:' }[lang] }
                    </div>
                    <div className="font-math text-2xl font-extrabold text-sky-700 dark:text-sky-300">
                      {aqPoured} × {aqLevel.containerL} l = {aqLitresNow} l
                    </div>
                  </div>
                  <div className="font-math text-xl font-extrabold text-cyan-600">
                    {aqPercent}%
                  </div>
                </div>

                {aqPoured < aqNeeded ? (
                  <button
                    type="button"
                    onClick={pourOneContainer}
                    className="inline-flex min-h-14 w-full cursor-pointer items-center justify-center gap-2 rounded-2xl bg-sky-600 text-lg font-extrabold text-white shadow-md hover:bg-sky-500 active:scale-99"
                  >
                    <Droplets className="h-5 w-5" />
                    { { uz: `Quyish (+${aqLevel.containerL} l)`, ru: `Налить (+${aqLevel.containerL} л)`, en: `Pour (+${aqLevel.containerL} l)` }[lang] }
                  </button>
                ) : (
                  <button
                    type="button"
                    onClick={() => {
                      setAqIdx((i) => (i + 1) % AQUA_LEVELS.length);
                      setAqPredict('');
                      setAqLocked(false);
                      setAqPoured(0);
                      setAqMsg('');
                    }}
                    className="min-h-12 w-full cursor-pointer rounded-xl bg-emerald-600 font-extrabold text-white"
                  >
                    { { uz: 'Keyingi akvarium →', ru: 'Следующий аквариум →', en: 'Next Aquarium →' }[lang] }
                  </button>
                )}

                {aqMsg && <MascotBubble lang={lang} mood="cheering" message={aqMsg} />}
              </div>
            )}
          </div>

          {/* Animated Aquarium Tank with Swimming Fish when Full */}
          <div className="flex flex-col items-center justify-center lg:col-span-6">
            <div className="relative h-72 w-full max-w-md overflow-hidden rounded-3xl border-4 border-sky-400 bg-sky-50/40 dark:border-sky-500 dark:bg-slate-950">
              {/* Rising water */}
              <div
                className="absolute right-0 bottom-0 left-0 bg-gradient-to-t from-sky-600/85 via-sky-500/75 to-cyan-400/75 transition-all duration-300"
                style={{ height: `${aqPercent}%` }}
              />
              {/* Fish appear when full */}
              {aqPoured >= aqNeeded && (
                <div className="relative z-10 flex h-full items-center justify-around text-5xl">
                  <span className="animate-float-slow">🐠</span>
                  <span className="animate-float-slow">🐟</span>
                  <span className="animate-float-slow">🐡</span>
                </div>
              )}
              <div className="font-math absolute top-3 right-3 rounded-lg bg-slate-900/75 px-2.5 py-1 text-xs font-bold text-white">
                {aqLevel.a} × {aqLevel.b} × {aqLevel.c} cm
              </div>
            </div>
          </div>
        </div>
      )}

      {/* GAME C: UNIT CONVERTER RACE */}
      {activeGame === 'race' && (
        <div className="mx-auto max-w-xl space-y-5 rounded-3xl border border-sky-200 bg-white p-6 text-center shadow-sm dark:border-sky-800 dark:bg-slate-900 sm:p-8">
          <h2 className="font-display text-2xl font-extrabold">
            🏁 { { uz: 'Birliklar poygasi (60 s)', ru: 'Гонка единиц (60 с)', en: 'Unit Converter Race (60s)' }[lang] }
          </h2>

          {!raceActive && !raceFinished && (
            <div className="space-y-4">
              <p className="text-slate-600 dark:text-slate-300">
                {
                  {
                    uz: "60 soniya ichida iloji boricha ko'proq hajm birliklarini aylantiring!",
                    ru: 'Переведите как можно больше единиц за 60 секунд!',
                    en: 'Convert as many volume & capacity units as you can in 60 seconds!',
                  }[lang]
                }
              </p>
              <button
                type="button"
                onClick={() => {
                  setRaceTime(60);
                  setRaceScore(0);
                  setRaceFinished(false);
                  setRaceQ(makeRaceQ());
                  setRaceActive(true);
                }}
                className="min-h-14 cursor-pointer rounded-2xl bg-sky-600 px-8 text-lg font-extrabold text-white hover:bg-sky-500"
              >
                { { uz: 'Poygani boshlash!', ru: 'Старт!', en: 'Start Race!' }[lang] }
              </button>
            </div>
          )}

          {raceActive && (
            <form onSubmit={submitRace} className="space-y-5">
              <div className="flex items-center justify-between rounded-2xl bg-sky-50 px-5 py-3 dark:bg-slate-800">
                <span className="font-math flex items-center gap-1.5 text-xl font-extrabold text-sky-700 dark:text-sky-300">
                  <Timer className="h-5 w-5" /> {raceTime}s
                </span>
                <span className="font-math text-xl font-extrabold text-emerald-600 dark:text-emerald-400">
                  ⭐ {raceScore}
                </span>
              </div>

              <div className="font-math py-4 text-4xl font-extrabold text-slate-900 dark:text-white">
                {raceQ.prompt}
              </div>

              <div className="flex items-center justify-center gap-2">
                <input
                  type="text"
                  inputMode="decimal"
                  autoFocus
                  value={raceInput}
                  onChange={(e) => setRaceInput(e.target.value)}
                  className="font-math h-14 w-40 rounded-xl border-2 border-sky-300 bg-white px-4 text-center text-2xl font-bold dark:border-sky-700 dark:bg-slate-800"
                  placeholder="?"
                />
                <span className="font-math text-xl font-extrabold text-sky-700 dark:text-sky-300">
                  {raceQ.unit}
                </span>
              </div>

              <button
                type="submit"
                className="min-h-12 cursor-pointer rounded-xl bg-emerald-600 px-8 font-extrabold text-white"
              >
                OK
              </button>
            </form>
          )}

          {raceFinished && (
            <div className="space-y-4">
              <Trophy className="mx-auto h-14 w-14 text-amber-500" />
              <div className="font-display text-3xl font-extrabold">
                {raceScore} { { uz: "to'g'ri javob!", ru: 'верных ответов!', en: 'correct!' }[lang] }
              </div>
              <button
                type="button"
                onClick={() => {
                  setRaceTime(60);
                  setRaceScore(0);
                  setRaceFinished(false);
                  setRaceQ(makeRaceQ());
                  setRaceActive(true);
                }}
                className="inline-flex min-h-12 cursor-pointer items-center gap-2 rounded-xl bg-sky-600 px-6 font-extrabold text-white"
              >
                <RotateCcw className="h-4 w-4" />
                { { uz: 'Qayta urinish', ru: 'Ещё раз', en: 'Play Again' }[lang] }
              </button>
            </div>
          )}
        </div>
      )}

      {/* GAME D: WHICH HOLDS MORE? */}
      {activeGame === 'compare' && (
        <div className="mx-auto max-w-3xl space-y-5 rounded-3xl border border-sky-200 bg-white p-6 shadow-sm dark:border-sky-800 dark:bg-slate-900 sm:p-8">
          <h2 className="font-display text-center text-2xl font-extrabold">
            ⚖️ { { uz: "Qaysi biriga ko'proq sig'adi?", ru: 'Что вместит больше?', en: 'Which Holds More?' }[lang] }
          </h2>

          <div className="grid items-center gap-4 sm:grid-cols-3">
            <button
              type="button"
              disabled={cmpPick !== null}
              onClick={() => {
                setCmpPick('left');
                if (cmpWinner === 'left') {
                  sound.playSplash();
                  onGameReward('compare', 2);
                } else sound.playBloop();
              }}
              className={`min-h-36 cursor-pointer rounded-2xl border-2 p-5 text-center transition-all ${
                cmpPick !== null && cmpWinner === 'left'
                  ? 'border-emerald-500 bg-emerald-50 dark:bg-emerald-950/50'
                  : 'border-sky-200 bg-sky-50/70 hover:border-sky-500 dark:border-sky-800 dark:bg-slate-800'
              }`}
            >
              <div className="text-3xl">📦</div>
              <div className="font-math mt-2 text-lg font-extrabold">{cmpPair.leftLabel}</div>
            </button>

            <button
              type="button"
              disabled={cmpPick !== null}
              onClick={() => {
                setCmpPick('equal');
                if (cmpWinner === 'equal') {
                  sound.playSplash();
                  onGameReward('compare', 2);
                } else sound.playBloop();
              }}
              className={`min-h-20 cursor-pointer rounded-2xl border-2 p-4 text-center font-extrabold ${
                cmpPick !== null && cmpWinner === 'equal'
                  ? 'border-emerald-500 bg-emerald-50 dark:bg-emerald-950/50'
                  : 'border-amber-200 bg-amber-50/70 hover:border-amber-400 dark:border-amber-900 dark:bg-slate-800'
              }`}
            >
              = { { uz: 'Teng', ru: 'Равны', en: 'Equal' }[lang] }
            </button>

            <button
              type="button"
              disabled={cmpPick !== null}
              onClick={() => {
                setCmpPick('right');
                if (cmpWinner === 'right') {
                  sound.playSplash();
                  onGameReward('compare', 2);
                } else sound.playBloop();
              }}
              className={`min-h-36 cursor-pointer rounded-2xl border-2 p-5 text-center transition-all ${
                cmpPick !== null && cmpWinner === 'right'
                  ? 'border-emerald-500 bg-emerald-50 dark:bg-emerald-950/50'
                  : 'border-sky-200 bg-sky-50/70 hover:border-sky-500 dark:border-sky-800 dark:bg-slate-800'
              }`}
            >
              <div className="text-3xl">🧴</div>
              <div className="font-math mt-2 text-lg font-extrabold">{cmpPair.rightLabel}</div>
            </button>
          </div>

          {cmpPick !== null && (
            <div className="space-y-4">
              <MascotBubble
                lang={lang}
                mood={cmpPick === cmpWinner ? 'cheering' : 'oops'}
                message={cmpPair.explain[lang]}
              />
              <button
                type="button"
                onClick={() => {
                  setCmpIdx((i) => (i + 1) % COMPARE_PAIRS.length);
                  setCmpPick(null);
                }}
                className="min-h-12 cursor-pointer rounded-xl bg-sky-600 px-6 font-extrabold text-white"
              >
                { { uz: 'Keyingi juftlik →', ru: 'Следующая пара →', en: 'Next Pair →' }[lang] }
              </button>
            </div>
          )}
        </div>
      )}

      {/* GAME E: VOLUME DETECTIVE */}
      {activeGame === 'detective' && (
        <div className="mx-auto max-w-2xl space-y-5 rounded-3xl border border-sky-200 bg-white p-6 shadow-sm dark:border-sky-800 dark:bg-slate-900 sm:p-8">
          <div className="flex items-center justify-between">
            <h2 className="font-display text-2xl font-extrabold">
              🔍 { { uz: 'Hajm izquvari', ru: 'Детектив объёма', en: 'Volume Detective' }[lang] }
            </h2>
            <span className="font-math text-sm font-bold text-sky-700 dark:text-sky-300">
              {detSolvedCount}/3
            </span>
          </div>

          <p className="text-lg font-bold text-slate-900 dark:text-white">
            {DETECTIVE_CASES[detIdx].problem[lang]}
          </p>

          <div className="text-sm font-bold text-slate-500">
            {
              {
                uz: 'Xato qilingan qatorni bosing:',
                ru: 'Нажмите на строку с ошибкой:',
                en: 'Tap the step that has a mistake:',
              }[lang]
            }
          </div>

          <div className="space-y-2.5">
            {DETECTIVE_CASES[detIdx].steps.map((st, idx) => {
              const picked = detPickedStep === idx;
              return (
                <button
                  key={idx}
                  type="button"
                  disabled={detDone}
                  onClick={() => {
                    if (st.buggy) {
                      sound.playSplash();
                      setDetPickedStep(idx);
                    } else {
                      sound.playBloop();
                    }
                  }}
                  className={`font-math flex min-h-12 w-full cursor-pointer items-center justify-between rounded-xl border px-4 py-3 text-left text-base font-bold transition-colors ${
                    picked
                      ? 'border-amber-500 bg-amber-100 text-amber-950 dark:bg-amber-950/60 dark:text-amber-100'
                      : 'border-slate-200 bg-slate-50 hover:bg-sky-50 dark:border-slate-700 dark:bg-slate-800'
                  }`}
                >
                  <span>{st.text}</span>
                  {picked && <CheckCircle2 className="h-5 w-5 text-amber-600" />}
                </button>
              );
            })}
          </div>

          {detPickedStep !== null && !detDone && (
            <div className="space-y-2.5 rounded-2xl border border-emerald-200 bg-emerald-50/60 p-4 dark:border-emerald-900 dark:bg-emerald-950/30">
              <div className="text-sm font-extrabold text-emerald-900 dark:text-emerald-200">
                {
                  {
                    uz: "Endi to'g'ri tuzatishni tanlang:",
                    ru: 'Теперь выберите верное исправление:',
                    en: 'Now choose the correct fix:',
                  }[lang]
                }
              </div>
              {DETECTIVE_CASES[detIdx].fixes[lang].map((fx, fIdx) => (
                <button
                  key={fx}
                  type="button"
                  onClick={() => {
                    if (fIdx === DETECTIVE_CASES[detIdx].correctFix) {
                      sound.playSplash();
                      const nextCount = detSolvedCount + 1;
                      setDetSolvedCount(nextCount);
                      setDetDone(true);
                      onGameReward(
                        'detective',
                        3,
                        nextCount >= 3 ? 'volume_detective' : undefined,
                      );
                    } else {
                      sound.playBloop();
                    }
                  }}
                  className="font-math block min-h-11 w-full cursor-pointer rounded-xl border border-emerald-300 bg-white px-4 py-2 text-left text-sm font-bold hover:bg-emerald-100 dark:border-emerald-800 dark:bg-slate-900"
                >
                  {fx}
                </button>
              ))}
            </div>
          )}

          {detDone && (
            <div className="space-y-3">
              <MascotBubble
                lang={lang}
                mood="cheering"
                message={`${UI_TEXT.correctShout[lang]}, ${profile.name}! +3 ⭐`}
              />
              <button
                type="button"
                onClick={() => {
                  setDetIdx((i) => (i + 1) % DETECTIVE_CASES.length);
                  setDetPickedStep(null);
                  setDetDone(false);
                }}
                className="min-h-12 cursor-pointer rounded-xl bg-sky-600 px-6 font-extrabold text-white"
              >
                { { uz: 'Keyingi ish →', ru: 'Следующее дело →', en: 'Next Case →' }[lang] }
              </button>
            </div>
          )}
        </div>
      )}
    </div>
  );
};
