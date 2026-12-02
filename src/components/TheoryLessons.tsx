import React, { useState } from 'react';
import {
  AlertTriangle,
  ArrowDown,
  ArrowRight,
  ArrowUp,
  CheckCircle2,
  ChevronLeft,
  ChevronRight,
  Droplets,
} from 'lucide-react';
import { Language, StudentProfile } from '../types';
import { Box3DViewer } from './Box3DViewer';
import { MascotBubble } from './Mascot';
import { UnitInput } from './UnitInput';
import { checkVolumeAnswer, formatNumber, parseStudentNumber } from '../math/units';
import { sound } from '../utils/sound';
import { UI_TEXT } from '../i18n/translations';

interface TheoryLessonsProps {
  profile: StudentProfile;
  onCompleteLesson: (lessonNum: number) => void;
  onToggle2D: () => void;
}

interface LessonMeta {
  num: number;
  emoji: string;
  title: Record<Language, string>;
  summary: Record<Language, string>;
}

const LESSONS: LessonMeta[] = [
  {
    num: 1,
    emoji: '🧊',
    title: {
      uz: '1-dars: Hajm nima? Kuboid hajmi',
      ru: 'Урок 1: Что такое объём? Объём параллелепипеда',
      en: 'Lesson 1: What is volume? Cuboid volume',
    },
    summary: {
      uz: 'V = a × b × c (qavatma-qavat sanash)',
      ru: 'V = a × b × c (считаем по слоям)',
      en: 'V = a × b × c (counting layer by layer)',
    },
  },
  {
    num: 2,
    emoji: '🎲',
    title: {
      uz: '2-dars: Kub hajmi V = a³',
      ru: 'Урок 2: Объём куба V = a³',
      en: 'Lesson 2: Cube volume V = a³',
    },
    summary: {
      uz: '2 cm, 3 cm va 10 cm kublarni taqqoslash',
      ru: 'Сравнение кубов 2 cm, 3 cm и 10 cm',
      en: 'Comparing 2 cm, 3 cm & 10 cm cubes',
    },
  },
  {
    num: 3,
    emoji: '🪜',
    title: {
      uz: '3-dars: Hajm birliklari zinapoyasi',
      ru: 'Урок 3: Лестница единиц объёма',
      en: 'Lesson 3: Units of volume staircase',
    },
    summary: {
      uz: 'mm³, cm³, dm³, m³ (×1000 / ÷1000)',
      ru: 'mm³, cm³, dm³, m³ (×1000 / ÷1000)',
      en: 'mm³, cm³, dm³, m³ (×1000 / ÷1000)',
    },
  },
  {
    num: 4,
    emoji: '💧',
    title: {
      uz: "4-dars: Sig'im — litr va millilitr",
      ru: 'Урок 4: Вместимость — литр и миллилитр',
      en: 'Lesson 4: Capacity — litre and millilitre',
    },
    summary: {
      uz: '1 l = 1 dm³ = 1000 cm³ (10 cm kub)',
      ru: '1 l = 1 dm³ = 1000 cm³ (куб 10 cm)',
      en: '1 l = 1 dm³ = 1000 cm³ (10 cm cube)',
    },
  },
  {
    num: 5,
    emoji: '🏊',
    title: {
      uz: '5-dars: Suv quyish masalalari (4 qadam)',
      ru: 'Урок 5: Задачи на наполнение водой (4 шага)',
      en: 'Lesson 5: Water-filling problems (4-step plan)',
    },
    summary: {
      uz: 'Suv sathi, chelaklar, vaqt va noma’lum qirra',
      ru: 'Уровень воды, вёдра, время и неизвестная сторона',
      en: 'Water level, buckets, time & missing edge',
    },
  },
];

export const TheoryLessons: React.FC<TheoryLessonsProps> = ({
  profile,
  onCompleteLesson,
  onToggle2D,
}) => {
  const lang = profile.language;
  const darkMode = profile.theme === 'dark';

  const [activeLesson, setActiveLesson] = useState(1);
  const [slideIdx, setSlideIdx] = useState(0); // 0: Concept, 1: Interactive Explorer, 2: Worked Example, 3: Try Yourself + Common Mistakes

  // Lesson 1 interactive box sliders
  const [l1A, setL1A] = useState(4);
  const [l1B, setL1B] = useState(3);
  const [l1C, setL1C] = useState(3);
  const [l1Layers, setL1Layers] = useState(3);

  // Lesson 2 cube selector
  const [l2Edge, setL2Edge] = useState<2 | 3 | 10>(3);

  // Lesson 3 staircase value (stored in cm3 or step index)
  const [stairStep, setStairStep] = useState<0 | 1 | 2 | 3>(2); // 0: m3, 1: dm3, 2: cm3, 3: mm3
  const [stairBaseValue, setStairBaseValue] = useState(2);

  // Lesson 4 pour animation state (0..100%)
  const [pouredPercent, setPouredPercent] = useState(0);

  // Lesson 5 scenario tab
  const [l5Tab, setL5Tab] = useState<'partial' | 'buckets' | 'time' | 'missing'>('partial');

  // Worked example step reveal
  const [revealedSteps, setRevealedSteps] = useState(1);

  // Try it yourself check
  const [tryVal, setTryVal] = useState('');
  const [tryUnit, setTryUnit] = useState('cm³');
  const [tryStatus, setTryStatus] = useState<'idle' | 'correct' | 'wrong'>('idle');

  const selectLesson = (num: number) => {
    setActiveLesson(num);
    setSlideIdx(0);
    setRevealedSteps(1);
    setTryVal('');
    setTryStatus('idle');
    setTryUnit(num === 4 || num === 5 ? 'l' : num === 3 ? 'cm³' : 'cm³');
  };

  const SLIDE_NAMES: Record<Language, string[]> = {
    uz: ['1. Tushuncha', '2. Tajriba', '3. Namuna', "4. Sinab ko'ring"],
    ru: ['1. Понятие', '2. Эксперимент', '3. Пример', '4. Попробуй сам'],
    en: ['1. Concept', '2. Explore', '3. Worked Example', '4. Try It Yourself'],
  };

  // Lesson-specific worked examples
  const WORKED_EXAMPLES: Record<
    number,
    { title: Record<Language, string>; steps: Record<Language, string[]> }
  > = {
    1: {
      title: {
        uz: 'Misol: 5 cm × 3 cm × 4 cm qutining hajmini toping.',
        ru: 'Пример: Найдите объём коробки 5 cm × 3 cm × 4 cm.',
        en: 'Example: Find the volume of a 5 cm × 3 cm × 4 cm box.',
      },
      steps: {
        uz: [
          '1-qadam: O‘lchamlarni yozamiz: uzunligi a = 5 cm, eni b = 3 cm, balandligi c = 4 cm.',
          '2-qadam: Pastki 1-qavatdagi 1 cm³ kubiklarni sanaymiz: 5 × 3 = 15 ta kubik.',
          '3-qadam: Jami 4 ta shunday qavat bor: 15 × 4 = 60 ta kubik.',
          'Javob: V = 5 × 3 × 4 = 60 cm³.',
        ],
        ru: [
          'Шаг 1: Запишем размеры: длина a = 5 cm, ширина b = 3 cm, высота c = 4 cm.',
          'Шаг 2: Считаем кубики в 1 нижнем слое: 5 × 3 = 15 кубиков.',
          'Шаг 3: Всего таких слоёв 4: 15 × 4 = 60 кубиков.',
          'Ответ: V = 5 × 3 × 4 = 60 cm³.',
        ],
        en: [
          'Step 1: List dimensions: length a = 5 cm, width b = 3 cm, height c = 4 cm.',
          'Step 2: Count unit cubes in the bottom layer: 5 × 3 = 15 cubes.',
          'Step 3: Multiply by 4 layers: 15 × 4 = 60 cubes.',
          'Answer: V = 5 × 3 × 4 = 60 cm³.',
        ],
      },
    },
    2: {
      title: {
        uz: 'Misol: Qirrasi 4 cm bo‘lgan kubning hajmini toping.',
        ru: 'Пример: Найдите объём куба с ребром 4 cm.',
        en: 'Example: Find the volume of a cube with edge 4 cm.',
      },
      steps: {
        uz: [
          '1-qadam: Kubda hamma qirralar teng: a = 4 cm.',
          '2-qadam: Formula V = a × a × a = a³.',
          '3-qadam: 4 × 4 = 16, so‘ng 16 × 4 = 64.',
          'Javob: V = 64 cm³.',
        ],
        ru: [
          'Шаг 1: У куба все рёбра равны: a = 4 cm.',
          'Шаг 2: Формула V = a × a × a = a³.',
          'Шаг 3: 4 × 4 = 16, затем 16 × 4 = 64.',
          'Ответ: V = 64 cm³.',
        ],
        en: [
          'Step 1: All edges of a cube are equal: a = 4 cm.',
          'Step 2: Formula V = a × a × a = a³.',
          'Step 3: 4 × 4 = 16, then 16 × 4 = 64.',
          'Answer: V = 64 cm³.',
        ],
      },
    },
    3: {
      title: {
        uz: 'Misol: 4 dm³ va 500 cm³ ni cm³ ga aylantirib qo‘shing.',
        ru: 'Пример: Переведите 4 dm³ и 500 cm³ в cm³ и сложите.',
        en: 'Example: Convert 4 dm³ + 500 cm³ into cm³.',
      },
      steps: {
        uz: [
          '1-qadam: 1 dm³ = 10 × 10 × 10 = 1000 cm³.',
          '2-qadam: 4 dm³ = 4 × 1000 = 4000 cm³.',
          '3-qadam: Endi birliklar bir xil: 4000 + 500 = 4500 cm³.',
          'Javob: 4500 cm³.',
        ],
        ru: [
          'Шаг 1: 1 dm³ = 10 × 10 × 10 = 1000 cm³.',
          'Шаг 2: 4 dm³ = 4 × 1000 = 4000 cm³.',
          'Шаг 3: Теперь единицы одинаковые: 4000 + 500 = 4500 cm³.',
          'Ответ: 4500 cm³.',
        ],
        en: [
          'Step 1: 1 dm³ = 10 × 10 × 10 = 1000 cm³.',
          'Step 2: 4 dm³ = 4 × 1000 = 4000 cm³.',
          'Step 3: Add in the same unit: 4000 + 500 = 4500 cm³.',
          'Answer: 4500 cm³.',
        ],
      },
    },
    4: {
      title: {
        uz: "Misol: 20 cm × 15 cm × 10 cm idishning sig'imi necha litr?",
        ru: 'Пример: Сколько литров поместится в сосуд 20 cm × 15 cm × 10 cm?',
        en: 'Example: What is the capacity in litres of a 20 cm × 15 cm × 10 cm container?',
      },
      steps: {
        uz: [
          '1-qadam: Avval cm³ da hajmni topamiz: 20 × 15 × 10 = 3000 cm³.',
          '2-qadam: Esingizda bo‘lsin: 1 litr = 1 dm³ = 1000 cm³ (1 cm³ emas!).',
          '3-qadam: 1000 ga bo‘lamiz: 3000 ÷ 1000 = 3 litr.',
          'Javob: 3 litr.',
        ],
        ru: [
          'Шаг 1: Сначала найдём объём в cm³: 20 × 15 × 10 = 3000 cm³.',
          'Шаг 2: Помните: 1 литр = 1 dm³ = 1000 cm³ (не 1 cm³!).',
          'Шаг 3: Делим на 1000: 3000 ÷ 1000 = 3 литра.',
          'Ответ: 3 литра.',
        ],
        en: [
          'Step 1: First find volume in cm³: 20 × 15 × 10 = 3000 cm³.',
          'Step 2: Remember: 1 litre = 1 dm³ = 1000 cm³ (NOT 1 cm³!).',
          'Step 3: Divide by 1000: 3000 ÷ 1000 = 3 litres.',
          'Answer: 3 litres.',
        ],
      },
    },
    5: {
      title: {
        uz: 'Misol: 40 cm × 25 cm × 30 cm akvariumga 20 cm suv quyildi. Necha litr suv bor?',
        ru: 'Пример: В аквариум 40 cm × 25 cm × 30 cm налили воду до высоты 20 cm. Сколько литров?',
        en: 'Example: A 40 cm × 25 cm × 30 cm tank has water 20 cm deep. How many litres?',
      },
      steps: {
        uz: [
          "1-qadam (O'qish): Suv balandligi 20 cm, idish balandligi esa 30 cm.",
          '2-qadam (O‘lchamlar): Uzunligi 40 cm, eni 25 cm, SUV balandligi 20 cm.',
          '3-qadam (Hajm): V = 40 × 25 × 20 = 20 000 cm³.',
          '4-qadam (Litrga o‘tish): 20 000 ÷ 1000 = 20 litr.',
        ],
        ru: [
          'Шаг 1 (Читаем): Высота воды 20 cm, хотя высота аквариума 30 cm.',
          'Шаг 2 (Размеры): Длина 40 cm, ширина 25 cm, высота ВОДЫ 20 cm.',
          'Шаг 3 (Объём): V = 40 × 25 × 20 = 20 000 cm³.',
          'Шаг 4 (Литры): 20 000 ÷ 1000 = 20 литров.',
        ],
        en: [
          'Step 1 (Read): Water depth is 20 cm, even though the tank is 30 cm tall.',
          'Step 2 (Dimensions): Length 40 cm, width 25 cm, WATER height 20 cm.',
          'Step 3 (Volume): V = 40 × 25 × 20 = 20,000 cm³.',
          'Step 4 (Convert to litres): 20,000 ÷ 1000 = 20 litres.',
        ],
      },
    },
  };

  // Try-yourself check questions per lesson
  const TRY_QUESTIONS: Record<
    number,
    {
      prompt: Record<Language, string>;
      expectedValue: number;
      expectedUnit: 'cm³' | 'dm³' | 'l';
      strictUnit: boolean;
      hint: Record<Language, string>;
    }
  > = {
    1: {
      prompt: {
        uz: 'O‘lchamlari 4 cm × 3 cm × 2 cm bo‘lgan kuboidning hajmini toping:',
        ru: 'Найдите объём прямоугольного параллелепипеда 4 cm × 3 cm × 2 cm:',
        en: 'Find the volume of a 4 cm × 3 cm × 2 cm cuboid:',
      },
      expectedValue: 24,
      expectedUnit: 'cm³',
      strictUnit: false,
      hint: {
        uz: '4 × 3 × 2 ni ko‘paytiring (qo‘shmang!).',
        ru: 'Умножьте 4 × 3 × 2 (не складывайте!).',
        en: 'Multiply 4 × 3 × 2 (do not add!).',
      },
    },
    2: {
      prompt: {
        uz: 'Qirrasi 5 cm bo‘lgan kubning hajmini toping:',
        ru: 'Найдите объём куба с ребром 5 cm:',
        en: 'Find the volume of a cube with a 5 cm edge:',
      },
      expectedValue: 125,
      expectedUnit: 'cm³',
      strictUnit: false,
      hint: {
        uz: '5 × 5 × 5 = 25 × 5 = ?',
        ru: '5 × 5 × 5 = 25 × 5 = ?',
        en: '5 × 5 × 5 = 25 × 5 = ?',
      },
    },
    3: {
      prompt: {
        uz: '6 dm³ necha cm³ ga teng?',
        ru: 'Сколько cm³ в 6 dm³?',
        en: 'Convert 6 dm³ to cm³:',
      },
      expectedValue: 6000,
      expectedUnit: 'cm³',
      strictUnit: true,
      hint: {
        uz: '1 dm³ = 1000 cm³, shuning uchun 6 × 1000.',
        ru: '1 dm³ = 1000 cm³, поэтому 6 × 1000.',
        en: '1 dm³ = 1000 cm³, so multiply 6 × 1000.',
      },
    },
    4: {
      prompt: {
        uz: '5000 cm³ suv necha litr bo‘ladi?',
        ru: 'Сколько литров составляют 5000 cm³ воды?',
        en: '5000 cm³ of water equals how many litres?',
      },
      expectedValue: 5,
      expectedUnit: 'l',
      strictUnit: true,
      hint: {
        uz: '1 litr = 1000 cm³. 5000 ÷ 1000 = ?',
        ru: '1 литр = 1000 cm³. 5000 ÷ 1000 = ?',
        en: '1 litre = 1000 cm³. 5000 ÷ 1000 = ?',
      },
    },
    5: {
      prompt: {
        uz: '30 cm × 20 cm × 25 cm akvariumga 10 cm balandlikda suv quyildi. Necha litr suv quyilgan?',
        ru: 'В аквариум 30 cm × 20 cm × 25 cm налили воду до высоты 10 cm. Сколько литров налили?',
        en: 'A 30 cm × 20 cm × 25 cm tank is filled to 10 cm water height. How many litres?',
      },
      expectedValue: 6,
      expectedUnit: 'l',
      strictUnit: true,
      hint: {
        uz: '30 × 20 × 10 = 6000 cm³ = ? litr',
        ru: '30 × 20 × 10 = 6000 cm³ = ? литров',
        en: '30 × 20 × 10 = 6000 cm³ = ? litres',
      },
    },
  };

  const COMMON_MISTAKES: Record<number, Record<Language, string[]>> = {
    1: {
      uz: [
        "O'lchamlarni ko'paytirish o'rniga qo'shib qo'yish (4 + 3 + 2 = 9 — XATO! To'g'risi: 4 × 3 × 2 = 24).",
        "Faqat bitta qavatni topib, balandlikka ko'paytirishni unutish.",
      ],
      ru: [
        'Складывать стороны вместо умножения (4 + 3 + 2 = 9 — ОШИБКА! Верно: 4 × 3 × 2 = 24).',
        'Найти только один слой и забыть умножить на высоту.',
      ],
      en: [
        'Adding edges instead of multiplying (4 + 3 + 2 = 9 is WRONG! Correct: 4 × 3 × 2 = 24).',
        'Finding only the bottom layer and forgetting to multiply by the height.',
      ],
    },
    2: {
      uz: [
        'a³ ni a × 3 deb o‘ylash! Masalan, 3³ = 3 × 3 = 9 emas, balki 3 × 3 × 3 = 27.',
        '10 cm kubning hajmini 100 cm³ deb o‘ylash — aslida 10 × 10 × 10 = 1000 cm³ = 1 dm³.',
      ],
      ru: [
        'Путать a³ и a × 3! Например, 3³ это не 3 × 3 = 9, а 3 × 3 × 3 = 27.',
        'Думать, что куб 10 cm равен 100 cm³ — на самом деле 10 × 10 × 10 = 1000 cm³ = 1 dm³.',
      ],
      en: [
        'Thinking a³ means a × 3! For example, 3³ is 3 × 3 × 3 = 27, not 9.',
        'Thinking a 10 cm cube is 100 cm³ — it is 10 × 10 × 10 = 1000 cm³ = 1 dm³.',
      ],
    },
    3: {
      uz: [
        '1 dm³ = 10 cm³ yoki 100 cm³ deb o‘ylash — XATO! To‘g‘risi: 1 dm³ = 1000 cm³.',
        'Bitta formulada cm va dm birliklarini aylantirmasdan aralashtirib ko‘paytirish.',
      ],
      ru: [
        'Думать, что 1 dm³ = 10 cm³ или 100 cm³ — ОШИБКА! Верно: 1 dm³ = 1000 cm³.',
        'Умножать cm и dm в одной формуле, не переведя их в одинаковые единицы.',
      ],
      en: [
        'Thinking 1 dm³ = 10 cm³ or 100 cm³ — WRONG! It is 1 dm³ = 1000 cm³.',
        'Mixing cm and dm in one multiplication without converting first.',
      ],
    },
    4: {
      uz: [
        '1 litr = 1 cm³ deb o‘ylash — KATTA XATO! 1 ml = 1 cm³, 1 litr esa 10 cm qirrali kub = 1000 cm³ = 1 dm³!',
        '1 m³ = 100 litr deyish — XATO! To‘g‘risi: 1 m³ = 1000 litr.',
      ],
      ru: [
        'Думать, что 1 литр = 1 cm³ — ГРУБАЯ ОШИБКА! 1 ml = 1 cm³, а 1 литр — это куб со стороной 10 cm = 1000 cm³ = 1 dm³!',
        'Думать, что 1 m³ = 100 литров — ОШИБКА! Верно: 1 m³ = 1000 литров.',
      ],
      en: [
        'Thinking 1 litre = 1 cm³ — BIG MISTAKE! 1 ml = 1 cm³, while 1 litre is a 10 cm cube = 1000 cm³ = 1 dm³!',
        'Thinking 1 m³ = 100 litres — WRONG! 1 m³ = 1000 litres.',
      ],
    },
    5: {
      uz: [
        'Idish chala to‘lgan bo‘lsa, suv balandligi o‘rniga idishning to‘liq balandligini ishlatib qo‘yish.',
        'Oxirida cm³ ni litrga (÷ 1000) aylantirishni unutish.',
      ],
      ru: [
        'Использовать высоту всего аквариума вместо высоты налитой воды.',
        'Забыть в конце перевести cm³ в литры (÷ 1000).',
      ],
      en: [
        'Using the container’s full height instead of the water’s height when partly filled.',
        'Forgetting to convert cm³ to litres (÷ 1000) at the end.',
      ],
    },
  };

  const handleCheckTry = () => {
    const num = parseStudentNumber(tryVal);
    if (num === null) return;
    const q = TRY_QUESTIONS[activeLesson];
    const res = checkVolumeAnswer({
      studentValue: num,
      studentUnit: tryUnit,
      expectedValue: q.expectedValue,
      expectedUnit: q.expectedUnit,
      strictUnit: q.strictUnit,
    });
    if (res.correct) {
      sound.playSplash();
      setTryStatus('correct');
      onCompleteLesson(activeLesson);
    } else {
      sound.playBloop();
      setTryStatus('wrong');
    }
  };

  const staircaseUnits = ['m³', 'dm³', 'cm³', 'mm³'] as const;
  const stairValue = (targetStep: number) => {
    const diff = targetStep - stairStep;
    const factor = Math.pow(1000, diff);
    return stairBaseValue * factor;
  };

  return (
    <div className="mx-auto max-w-6xl space-y-5 px-4 py-6">
      {/* Lesson Selector Pills/Tabs */}
      <div className="grid gap-2 sm:grid-cols-5">
        {LESSONS.map((ls) => {
          const isDone = profile.completedLessons.includes(ls.num);
          const isCurrent = activeLesson === ls.num;
          return (
            <button
              key={ls.num}
              type="button"
              onClick={() => selectLesson(ls.num)}
              className={`flex min-h-14 cursor-pointer items-center gap-2.5 rounded-2xl border p-3 text-left transition-all ${
                isCurrent
                  ? 'border-sky-600 bg-sky-600 text-white shadow-md'
                  : 'border-sky-200 bg-white text-slate-800 hover:bg-sky-50 dark:border-sky-800 dark:bg-slate-900 dark:text-slate-100 dark:hover:bg-slate-800'
              }`}
            >
              <span className="text-2xl" aria-hidden="true">
                {ls.emoji}
              </span>
              <div className="min-w-0 flex-1">
                <div className="truncate text-xs font-extrabold">
                  {ls.title[lang].split(':')[0]}
                </div>
                <div
                  className={`truncate text-xs ${
                    isCurrent ? 'text-sky-100' : 'text-slate-500 dark:text-slate-400'
                  }`}
                >
                  {ls.summary[lang]}
                </div>
              </div>
              {isDone ? (
                <CheckCircle2
                  className={`h-4 w-4 shrink-0 ${
                    isCurrent ? 'text-amber-300' : 'text-emerald-500'
                  }`}
                />
              ) : null}
            </button>
          );
        })}
      </div>

      {/* Main Lesson Card */}
      <div className="rounded-3xl border border-sky-200 bg-white p-5 shadow-sm dark:border-sky-800/80 dark:bg-slate-900 sm:p-7">
        <div className="flex flex-wrap items-center justify-between gap-3 border-b border-slate-100 pb-4 dark:border-slate-800">
          <div>
            <h1 className="font-display text-2xl font-extrabold text-slate-900 sm:text-3xl dark:text-white">
              {LESSONS[activeLesson - 1].title[lang]}
            </h1>
          </div>

          {/* Slide Navigation Tabs */}
          <div className="flex flex-wrap gap-1.5 rounded-xl bg-sky-50 p-1 dark:bg-slate-800">
            {SLIDE_NAMES[lang].map((label, idx) => (
              <button
                key={label}
                type="button"
                onClick={() => setSlideIdx(idx)}
                className={`min-h-9 cursor-pointer rounded-lg px-3 py-1.5 text-xs font-bold whitespace-nowrap transition-colors ${
                  slideIdx === idx
                    ? 'bg-sky-600 text-white shadow-xs'
                    : 'text-slate-700 hover:bg-sky-100 dark:text-slate-200 dark:hover:bg-slate-700'
                }`}
              >
                {label}
              </button>
            ))}
          </div>
        </div>

        {/* SLIDE 0: CONCEPT */}
        {slideIdx === 0 && (
          <div className="mt-6 grid items-center gap-6 lg:grid-cols-12">
            <div className="space-y-4 lg:col-span-6">
              {activeLesson === 1 && (
                <>
                  <h2 className="font-display text-xl font-bold text-sky-800 dark:text-sky-300">
                    {
                      {
                        uz: 'Hajm — jismning fazoda egallagan joyi',
                        ru: 'Объём — сколько места занимает фигура',
                        en: 'Volume — how much 3D space a shape takes up',
                      }[lang]
                    }
                  </h2>
                  <p className="leading-relaxed text-slate-700 dark:text-slate-200">
                    {
                      {
                        uz: "To'g'ri burchakli parallelepiped (kuboid)ni qirrasi 1 cm bo'lgan 1 kub santimetr (1 cm³) kubiklar bilan to'ldiramiz. Pastki 1-qavatda uzunligi (bo'yi) × eni = a × b ta kubik bor. Shunday qavatlardan balandligi (c) marta ustma-ust qo'ysak: V = a × b × c!",
                        ru: 'Заполним прямоугольный параллелепипед кубиками по 1 кубическому сантиметру (1 cm³). В 1 слое длина × ширина = a × b кубиков. Умножаем на число слоёв (высоту c): V = a × b × c!',
                        en: 'We fill a cuboid (rectangular prism) with 1 cubic centimetre (1 cm³) unit cubes. One bottom layer has length × width = a × b cubes. Multiply by height (c layers): V = a × b × c!',
                      }[lang]
                    }
                  </p>
                  <div className="font-math rounded-2xl border border-sky-200 bg-sky-50 p-4 text-center text-2xl font-extrabold text-sky-900 dark:border-sky-800 dark:bg-sky-950/60 dark:text-sky-200">
                    V = a × b × c
                  </div>
                </>
              )}

              {activeLesson === 2 && (
                <>
                  <h2 className="font-display text-xl font-bold text-sky-800 dark:text-sky-300">
                    {
                      {
                        uz: 'Kub — hamma qirralari teng maxsus kuboid',
                        ru: 'Куб — особый параллелепипед с равными рёбрами',
                        en: 'Cube — a special cuboid where all edges are equal',
                      }[lang]
                    }
                  </h2>
                  <p className="leading-relaxed text-slate-700 dark:text-slate-200">
                    {
                      {
                        uz: "Kubning uzunligi, eni va balandligi bir xil: hammasi a ga teng. Demak V = a × a × a = a³. Qirrasi 10 cm bo'lgan kubning hajmi 10 × 10 × 10 = 1000 cm³ = 1 dm³!",
                        ru: 'У куба длина, ширина и высота равны одному числу a. Поэтому V = a × a × a = a³. Куб с ребром 10 cm имеет объём 10 × 10 × 10 = 1000 cm³ = 1 dm³!',
                        en: 'A cube has equal length, width, and height (all = a). So V = a × a × a = a³. A cube with a 10 cm edge has volume 10 × 10 × 10 = 1000 cm³ = 1 dm³!',
                      }[lang]
                    }
                  </p>
                  <div className="font-math rounded-2xl border border-sky-200 bg-sky-50 p-4 text-center text-2xl font-extrabold text-sky-900 dark:border-sky-800 dark:bg-sky-950/60 dark:text-sky-200">
                    V = a × a × a = a³
                  </div>
                </>
              )}

              {activeLesson === 3 && (
                <>
                  <h2 className="font-display text-xl font-bold text-sky-800 dark:text-sky-300">
                    {
                      {
                        uz: 'Nega 1 dm³ = 1000 cm³ (10 yoki 100 emas)?',
                        ru: 'Почему 1 dm³ = 1000 cm³ (а не 10 или 100)?',
                        en: 'Why is 1 dm³ = 1000 cm³ (not 10 or 100)?',
                      }[lang]
                    }
                  </h2>
                  <p className="leading-relaxed text-slate-700 dark:text-slate-200">
                    {
                      {
                        uz: "1 dm = 10 cm. Demak, qirrasi 1 dm bo'lgan kubning uzunligiga 10 ta, eniga 10 ta va balandligiga 10 ta 1 cm kubik joylashadi: 10 × 10 × 10 = 1000 cm³! Xuddi shunday: 1 m³ = 1000 dm³ va 1 cm³ = 1000 mm³.",
                        ru: '1 dm = 10 cm. В куб с ребром 1 dm помещается 10 кубиков в длину, 10 в ширину и 10 в высоту: 10 × 10 × 10 = 1000 cm³! Так же 1 m³ = 1000 dm³ и 1 cm³ = 1000 mm³.',
                        en: '1 dm = 10 cm. A 1 dm cube holds 10 cm-cubes along length, 10 along width, and 10 along height: 10 × 10 × 10 = 1000 cm³! Similarly, 1 m³ = 1000 dm³ and 1 cm³ = 1000 mm³.',
                      }[lang]
                    }
                  </p>
                  <div className="font-math space-y-1 rounded-2xl border border-sky-200 bg-sky-50 p-4 text-sm font-bold text-sky-900 dark:border-sky-800 dark:bg-sky-950/60 dark:text-sky-200">
                    <div>1 cm³ = 1000 mm³</div>
                    <div>1 dm³ = 1000 cm³</div>
                    <div>1 m³ = 1000 dm³</div>
                  </div>
                </>
              )}

              {activeLesson === 4 && (
                <>
                  <h2 className="font-display text-xl font-bold text-sky-800 dark:text-sky-300">
                    {
                      {
                        uz: "Sig'im: 1 litr = 1 dm³ = 1000 cm³",
                        ru: 'Вместимость: 1 литр = 1 dm³ = 1000 cm³',
                        en: 'Capacity: 1 litre = 1 dm³ = 1000 cm³',
                      }[lang]
                    }
                  </h2>
                  <p className="leading-relaxed text-slate-700 dark:text-slate-200">
                    {
                      {
                        uz: "Muhim qoida: 1 litr 1 cm³ ga teng EMAS! 1 litr — bu qirrasi 10 cm (1 dm) bo'lgan kubning hajmi: 10 × 10 × 10 = 1000 cm³ = 1 dm³. Bitta kichkina 1 cm³ kubikka esa 1 millilitr (1 ml ≈ 20 tomchi) suv sig'adi.",
                        ru: 'Важное правило: 1 литр НЕ равен 1 cm³! 1 литр — это объём куба с ребром 10 cm (1 dm): 10 × 10 × 10 = 1000 cm³ = 1 dm³. А маленький кубик 1 cm³ вмещает 1 миллилитр (1 ml ≈ 20 капель).',
                        en: 'Important fact: 1 litre is NOT 1 cm³! 1 litre is the volume of a cube with 10 cm (1 dm) edges: 10 × 10 × 10 = 1000 cm³ = 1 dm³. One tiny 1 cm³ cube holds 1 millilitre (1 ml ≈ 20 drops).',
                      }[lang]
                    }
                  </p>
                  <div className="font-math space-y-1 rounded-2xl border border-cyan-200 bg-cyan-50 p-4 text-sm font-bold text-cyan-900 dark:border-cyan-800 dark:bg-cyan-950/60 dark:text-cyan-200">
                    <div>1 l = 1 dm³ = 1000 cm³ = 1000 ml</div>
                    <div>1 ml = 1 cm³ · 1 m³ = 1000 l</div>
                  </div>
                </>
              )}

              {activeLesson === 5 && (
                <>
                  <h2 className="font-display text-xl font-bold text-sky-800 dark:text-sky-300">
                    {
                      {
                        uz: 'Suv quyish masalalarini yechishning 4 qadamli rejasi',
                        ru: 'План из 4 шагов для задач о воде',
                        en: 'The 4-step plan for water-filling problems',
                      }[lang]
                    }
                  </h2>
                  <ol className="space-y-2 text-sm font-semibold text-slate-700 dark:text-slate-200">
                    <li className="rounded-xl bg-sky-50 p-3 dark:bg-slate-800">
                      1. { { uz: "Masala shartini diqqat bilan o'qing (to'la idishmi yoki chala to'lganmi?).", ru: 'Внимательно прочитайте условие (полный сосуд или налит частично?).', en: 'Read carefully (full tank or partly filled?).' }[lang] }
                    </li>
                    <li className="rounded-xl bg-sky-50 p-3 dark:bg-slate-800">
                      2. { { uz: "O'lchamlarni aniqlang va birliklarni birxillashtiring (cm, dm, m).", ru: 'Найдите размеры и приведите к одной единице (cm, dm, m).', en: 'Find dimensions and match units (cm, dm, m).' }[lang] }
                    </li>
                    <li className="rounded-xl bg-sky-50 p-3 dark:bg-slate-800">
                      3. { { uz: 'Hajmni hisoblang: V = a × b × c (suv balandligi bilan!).', ru: 'Вычислите объём: V = a × b × c (используя высоту воды!).', en: 'Calculate volume: V = a × b × c (using water height!).' }[lang] }
                    </li>
                    <li className="rounded-xl bg-sky-50 p-3 dark:bg-slate-800">
                      4. { { uz: "Litrga aylantiring (1 l = 1000 cm³, 1 m³ = 1000 l) va savolga javob bering.", ru: 'Переведите в литры (1 l = 1000 cm³, 1 m³ = 1000 l) и ответьте на вопрос.', en: 'Convert to litres (1 l = 1000 cm³, 1 m³ = 1000 l) and answer.' }[lang] }
                    </li>
                  </ol>
                </>
              )}
            </div>

            <div className="lg:col-span-6">
              {activeLesson === 1 && (
                <Box3DViewer
                  a={4}
                  b={3}
                  c={3}
                  unitLabel="cm"
                  lang={lang}
                  prefer2D={profile.prefer2D}
                  darkMode={darkMode}
                  onToggleMode={onToggle2D}
                />
              )}
              {activeLesson === 2 && (
                <Box3DViewer
                  a={10}
                  b={10}
                  c={10}
                  unitLabel="cm"
                  labelA="10 cm = 1 dm"
                  labelB="10 cm = 1 dm"
                  labelC="10 cm = 1 dm"
                  lang={lang}
                  prefer2D={profile.prefer2D}
                  darkMode={darkMode}
                  onToggleMode={onToggle2D}
                />
              )}
              {activeLesson === 3 && (
                <Box3DViewer
                  a={10}
                  b={10}
                  c={10}
                  unitLabel="cm"
                  labelA="10 cm (1 dm)"
                  labelB="10 cm (1 dm)"
                  labelC="10 cm (1 dm)"
                  lang={lang}
                  prefer2D={profile.prefer2D}
                  darkMode={darkMode}
                  onToggleMode={onToggle2D}
                />
              )}
              {activeLesson === 4 && (
                <Box3DViewer
                  a={10}
                  b={10}
                  c={10}
                  waterHeight={10}
                  showUnitCubes={false}
                  unitLabel="cm"
                  labelA="10 cm"
                  labelB="10 cm"
                  labelC="10 cm (1 l)"
                  lang={lang}
                  prefer2D={profile.prefer2D}
                  darkMode={darkMode}
                  onToggleMode={onToggle2D}
                />
              )}
              {activeLesson === 5 && (
                <Box3DViewer
                  a={5}
                  b={3}
                  c={4}
                  waterHeight={2.5}
                  showUnitCubes={false}
                  unitLabel="dm"
                  labelA="5 dm"
                  labelB="3 dm"
                  labelC="4 dm"
                  lang={lang}
                  prefer2D={profile.prefer2D}
                  darkMode={darkMode}
                  onToggleMode={onToggle2D}
                />
              )}
            </div>
          </div>
        )}

        {/* SLIDE 1: INTERACTIVE EXPLORER */}
        {slideIdx === 1 && (
          <div className="mt-6 space-y-6">
            {activeLesson === 1 && (
              <div className="grid gap-6 lg:grid-cols-12">
                <div className="space-y-4 rounded-2xl border border-sky-100 bg-sky-50/70 p-4 dark:border-sky-900 dark:bg-slate-800/70 lg:col-span-5">
                  <div className="space-y-3">
                    <label className="block text-sm font-bold">
                      {UI_TEXT.edgeLabels.length[lang]} (a): <span className="font-math text-sky-700 dark:text-sky-300">{l1A} cm</span>
                      <input
                        type="range"
                        min={1}
                        max={6}
                        value={l1A}
                        onChange={(e) => setL1A(Number(e.target.value))}
                        className="mt-1 w-full accent-sky-600"
                      />
                    </label>
                    <label className="block text-sm font-bold">
                      {UI_TEXT.edgeLabels.width[lang]} (b): <span className="font-math text-sky-700 dark:text-sky-300">{l1B} cm</span>
                      <input
                        type="range"
                        min={1}
                        max={6}
                        value={l1B}
                        onChange={(e) => setL1B(Number(e.target.value))}
                        className="mt-1 w-full accent-sky-600"
                      />
                    </label>
                    <label className="block text-sm font-bold">
                      {UI_TEXT.edgeLabels.height[lang]} (c): <span className="font-math text-sky-700 dark:text-sky-300">{l1C} cm</span>
                      <input
                        type="range"
                        min={1}
                        max={6}
                        value={l1C}
                        onChange={(e) => {
                          const v = Number(e.target.value);
                          setL1C(v);
                          setL1Layers(v);
                        }}
                        className="mt-1 w-full accent-sky-600"
                      />
                    </label>
                    <label className="block text-sm font-bold">
                      {
                        {
                          uz: "Qavatma-qavat ko'rish:",
                          ru: 'Показать слои:',
                          en: 'Show layers:',
                        }[lang]
                      }{' '}
                      <span className="font-math text-amber-600 dark:text-amber-300">
                        {l1Layers}/{l1C}
                      </span>
                      <input
                        type="range"
                        min={1}
                        max={l1C}
                        value={Math.min(l1Layers, l1C)}
                        onChange={(e) => setL1Layers(Number(e.target.value))}
                        className="mt-1 w-full accent-amber-500"
                      />
                    </label>
                  </div>

                  <div className="font-math space-y-1 rounded-xl bg-white p-3.5 text-sm font-bold shadow-xs dark:bg-slate-900">
                    <div>
                      1 { { uz: 'qavat', ru: 'слой', en: 'layer' }[lang] }: {l1A} × {l1B} = {l1A * l1B} cm³
                    </div>
                    <div className="text-sky-700 dark:text-sky-300">
                      {Math.min(l1Layers, l1C)} { { uz: 'qavat', ru: 'сл.', en: 'layers' }[lang] }: {l1A * l1B} × {Math.min(l1Layers, l1C)} = {l1A * l1B * Math.min(l1Layers, l1C)} cm³
                    </div>
                    <div className="text-base text-emerald-700 dark:text-emerald-300">
                      V = {l1A} × {l1B} × {l1C} = {l1A * l1B * l1C} cm³
                    </div>
                  </div>
                </div>
                <div className="lg:col-span-7">
                  <Box3DViewer
                    a={l1A}
                    b={l1B}
                    c={l1C}
                    visibleLayers={Math.min(l1Layers, l1C)}
                    unitLabel="cm"
                    lang={lang}
                    prefer2D={profile.prefer2D}
                    darkMode={darkMode}
                    onToggleMode={onToggle2D}
                  />
                </div>
              </div>
            )}

            {activeLesson === 2 && (
              <div className="grid gap-6 lg:grid-cols-12">
                <div className="space-y-4 lg:col-span-5">
                  <div className="flex gap-2">
                    {([2, 3, 10] as const).map((edge) => (
                      <button
                        key={edge}
                        type="button"
                        onClick={() => setL2Edge(edge)}
                        className={`min-h-12 flex-1 cursor-pointer rounded-xl border font-bold transition-colors ${
                          l2Edge === edge
                            ? 'border-sky-600 bg-sky-600 text-white'
                            : 'border-sky-200 bg-sky-50 text-slate-800 dark:border-sky-800 dark:bg-slate-800 dark:text-slate-100'
                        }`}
                      >
                        {edge} cm
                      </button>
                    ))}
                  </div>
                  <div className="font-math space-y-2 rounded-2xl border border-sky-200 bg-sky-50 p-4 text-base font-bold dark:border-sky-800 dark:bg-slate-800">
                    <div>a = {l2Edge} cm</div>
                    <div>
                      V = {l2Edge} × {l2Edge} × {l2Edge} = {l2Edge ** 3} cm³
                    </div>
                    {l2Edge === 10 && (
                      <div className="text-emerald-700 dark:text-emerald-300">
                        1000 cm³ = 1 dm³ = 1 litr!
                      </div>
                    )}
                  </div>
                </div>
                <div className="lg:col-span-7">
                  <Box3DViewer
                    a={l2Edge}
                    b={l2Edge}
                    c={l2Edge}
                    unitLabel="cm"
                    lang={lang}
                    prefer2D={profile.prefer2D}
                    darkMode={darkMode}
                    onToggleMode={onToggle2D}
                  />
                </div>
              </div>
            )}

            {activeLesson === 3 && (
              <div className="space-y-4">
                <div className="flex flex-wrap items-center gap-3">
                  <label className="text-sm font-bold">
                    {
                      {
                        uz: "Boshlang'ich son:",
                        ru: 'Начальное число:',
                        en: 'Starting number:',
                      }[lang]
                    }
                  </label>
                  {[1, 2, 5, 12].map((v) => (
                    <button
                      key={v}
                      type="button"
                      onClick={() => setStairBaseValue(v)}
                      className={`min-h-10 cursor-pointer rounded-xl border px-3.5 font-bold ${
                        stairBaseValue === v
                          ? 'border-sky-600 bg-sky-600 text-white'
                          : 'border-sky-200 bg-sky-50 dark:border-sky-800 dark:bg-slate-800'
                      }`}
                    >
                      {v}
                    </button>
                  ))}
                  <button
                    type="button"
                    onClick={() => setStairStep((s) => (s > 0 ? ((s - 1) as 0 | 1 | 2 | 3) : 0))}
                    className="inline-flex min-h-10 cursor-pointer items-center gap-1 rounded-xl bg-amber-500 px-3 text-xs font-extrabold text-white"
                  >
                    <ArrowUp className="h-4 w-4" /> ÷ 1000
                  </button>
                  <button
                    type="button"
                    onClick={() => setStairStep((s) => (s < 3 ? ((s + 1) as 0 | 1 | 2 | 3) : 3))}
                    className="inline-flex min-h-10 cursor-pointer items-center gap-1 rounded-xl bg-emerald-600 px-3 text-xs font-extrabold text-white"
                  >
                    <ArrowDown className="h-4 w-4" /> × 1000
                  </button>
                </div>

                {/* Staircase visual */}
                <div className="grid gap-3 sm:grid-cols-4">
                  {staircaseUnits.map((unit, idx) => {
                    const active = idx === stairStep;
                    return (
                      <button
                        key={unit}
                        type="button"
                        onClick={() => setStairStep(idx as 0 | 1 | 2 | 3)}
                        className={`cursor-pointer rounded-2xl border p-4 text-left transition-all ${
                          active
                            ? 'border-sky-600 bg-sky-600 text-white shadow-md'
                            : 'border-sky-200 bg-sky-50/70 text-slate-900 dark:border-sky-800 dark:bg-slate-800 dark:text-white'
                        }`}
                        style={{ marginTop: `${idx * 10}px` }}
                      >
                        <div className="font-math text-lg font-extrabold">{unit}</div>
                        <div className="font-math mt-1 text-xl font-bold">
                          {formatNumber(stairValue(idx))}
                        </div>
                      </button>
                    );
                  })}
                </div>
              </div>
            )}

            {activeLesson === 4 && (
              <div className="grid items-center gap-6 lg:grid-cols-12">
                <div className="space-y-4 lg:col-span-6">
                  <div className="rounded-2xl border border-cyan-200 bg-cyan-50/80 p-5 dark:border-cyan-800 dark:bg-cyan-950/40">
                    <div className="flex items-center justify-between">
                      <span className="font-display text-lg font-bold">
                        {
                          {
                            uz: '1 litr shishani 10×10×10 cm kubga quyamiz!',
                            ru: 'Наливаем бутылку 1 л в куб 10×10×10 cm!',
                            en: 'Pour a 1-litre bottle into a 10×10×10 cm cube!',
                          }[lang]
                        }
                      </span>
                      <span className="font-math text-lg font-extrabold text-sky-700 dark:text-sky-300">
                        {pouredPercent * 10} ml
                      </span>
                    </div>

                    <div className="mt-4 flex flex-wrap gap-2">
                      {[0, 25, 50, 75, 100].map((pct) => (
                        <button
                          key={pct}
                          type="button"
                          onClick={() => {
                            sound.playPour();
                            setPouredPercent(pct);
                          }}
                          className={`min-h-11 cursor-pointer rounded-xl border px-3.5 text-sm font-bold ${
                            pouredPercent === pct
                              ? 'border-sky-600 bg-sky-600 text-white'
                              : 'border-sky-200 bg-white text-slate-800 dark:border-sky-700 dark:bg-slate-900 dark:text-slate-100'
                          }`}
                        >
                          <Droplets className="mr-1 inline h-4 w-4" />
                          {pct === 0
                            ? { uz: "Bo'sh", ru: 'Пусто', en: 'Empty' }[lang]
                            : `${pct * 10} ml`}
                        </button>
                      ))}
                    </div>

                    {pouredPercent === 100 && (
                      <p className="mt-3 text-sm font-extrabold text-emerald-700 dark:text-emerald-300">
                        ✓{' '}
                        {
                          {
                            uz: "To'liq to'ldi! 1 litr = 1000 ml = 1000 cm³ = 1 dm³!",
                            ru: 'Заполнен ровно до краёв! 1 л = 1000 ml = 1000 cm³ = 1 dm³!',
                            en: 'Filled to the exact brim! 1 l = 1000 ml = 1000 cm³ = 1 dm³!',
                          }[lang]
                        }
                      </p>
                    )}
                  </div>

                  {/* Everyday references */}
                  <div className="grid grid-cols-2 gap-2 sm:grid-cols-3">
                    {[
                      { icon: '🥄', val: '≈ 5 ml', name: { uz: 'Choy qoshiq', ru: 'Чайная ложка', en: 'Teaspoon' } },
                      { icon: '🥛', val: '≈ 250 ml', name: { uz: 'Stakan', ru: 'Стакан', en: 'Glass' } },
                      { icon: '🧴', val: '1 l', name: { uz: 'Shisha', ru: 'Бутылка', en: 'Bottle' } },
                      { icon: '🪣', val: '≈ 10 l', name: { uz: 'Chelak', ru: 'Ведро', en: 'Bucket' } },
                      { icon: '🛁', val: '≈ 180 l', name: { uz: 'Vanna', ru: 'Ванна', en: 'Bathtub' } },
                    ].map((ref) => (
                      <div
                        key={ref.val}
                        className="rounded-xl border border-sky-100 bg-sky-50/70 p-2.5 text-center dark:border-sky-900 dark:bg-slate-800"
                      >
                        <div className="text-2xl">{ref.icon}</div>
                        <div className="font-math text-sm font-extrabold text-sky-800 dark:text-sky-200">
                          {ref.val}
                        </div>
                        <div className="text-xs font-semibold text-slate-600 dark:text-slate-300">
                          {ref.name[lang]}
                        </div>
                      </div>
                    ))}
                  </div>
                </div>

                <div className="lg:col-span-6">
                  <Box3DViewer
                    a={10}
                    b={10}
                    c={10}
                    waterHeight={pouredPercent / 10}
                    showUnitCubes={false}
                    unitLabel="cm"
                    labelA="10 cm"
                    labelB="10 cm"
                    labelC="10 cm"
                    lang={lang}
                    prefer2D={profile.prefer2D}
                    darkMode={darkMode}
                    onToggleMode={onToggle2D}
                  />
                </div>
              </div>
            )}

            {activeLesson === 5 && (
              <div className="space-y-4">
                <div className="flex flex-wrap gap-2">
                  {(
                    [
                      { id: 'partial', label: { uz: 'Chala to‘lgan idish', ru: 'Неполный аквариум', en: 'Partly filled' } },
                      { id: 'buckets', label: { uz: 'Chelaklar soni', ru: 'Число вёдер', en: 'Buckets count' } },
                      { id: 'time', label: { uz: "To'ldirish vaqti", ru: 'Время наполнения', en: 'Filling time' } },
                      { id: 'missing', label: { uz: "Noma'lum balandlik", ru: 'Неизвестная высота', en: 'Missing edge' } },
                    ] as const
                  ).map((t) => (
                    <button
                      key={t.id}
                      type="button"
                      onClick={() => setL5Tab(t.id)}
                      className={`min-h-10 cursor-pointer rounded-xl border px-3.5 text-sm font-bold ${
                        l5Tab === t.id
                          ? 'border-sky-600 bg-sky-600 text-white'
                          : 'border-sky-200 bg-sky-50 text-slate-800 dark:border-sky-800 dark:bg-slate-800 dark:text-slate-100'
                      }`}
                    >
                      {t.label[lang]}
                    </button>
                  ))}
                </div>

                <div className="rounded-2xl border border-sky-200 bg-sky-50/80 p-5 font-semibold text-slate-800 dark:border-sky-800 dark:bg-slate-800 dark:text-slate-100">
                  {l5Tab === 'partial' && (
                    <p>
                      {
                        {
                          uz: 'Idish 50 × 20 × 40 cm, lekin suv faqat 30 cm balandlikda: idish balandligini (40) emas, suv balandligini (30) olamiz → 50 × 20 × 30 = 30 000 cm³ = 30 litr.',
                          ru: 'Аквариум 50 × 20 × 40 cm, но вода налита на 30 cm: берём высоту воды (30), а не 40 → 50 × 20 × 30 = 30 000 cm³ = 30 литров.',
                          en: 'Tank is 50 × 20 × 40 cm, water is 30 cm deep: use water height (30), not 40 → 50 × 20 × 30 = 30,000 cm³ = 30 litres.',
                        }[lang]
                      }
                    </p>
                  )}
                  {l5Tab === 'buckets' && (
                    <p>
                      {
                        {
                          uz: 'Chelaklar soni = Jami litr ÷ 1 chelak sig‘imi. Masalan: 30 litrli akvariumni 5 litrli chelak bilan to‘ldirish uchun 30 ÷ 5 = 6 ta chelak kerak.',
                          ru: 'Число вёдер = Всего литров ÷ объём 1 ведра. Например: для 30 л при ведре 5 л нужно 30 ÷ 5 = 6 вёдер.',
                          en: 'Buckets = Total litres ÷ bucket size. Example: for 30 l with a 5-litre bucket, 30 ÷ 5 = 6 buckets.',
                        }[lang]
                      }
                    </p>
                  )}
                  {l5Tab === 'time' && (
                    <p>
                      {
                        {
                          uz: 'Vaqt = Suv hajmi (litr) ÷ nasos tezligi (l/min). Masalan: 2000 litrni 250 l/min nasos 2000 ÷ 250 = 8 daqiqada to‘ldiradi.',
                          ru: 'Время = Объём воды (л) ÷ скорость насоса (л/мин). Например: 2000 л при скорости 250 л/мин наберутся за 2000 ÷ 250 = 8 минут.',
                          en: 'Time = Volume (l) ÷ flow rate (l/min). Example: 2000 l at 250 l/min takes 2000 ÷ 250 = 8 minutes.',
                        }[lang]
                      }
                    </p>
                  )}
                  {l5Tab === 'missing' && (
                    <p>
                      {
                        {
                          uz: 'Noma’lum balandlik h = Hajm ÷ (uzunlik × eni). Masalan: 15 l = 15 000 cm³, asos = 50 × 20 = 1000 cm² → h = 15 000 ÷ 1000 = 15 cm.',
                          ru: 'Неизвестная высота h = Объём ÷ (длина × ширина). Например: 15 л = 15 000 cm³, основание 50 × 20 = 1000 cm² → h = 15 000 ÷ 1000 = 15 cm.',
                          en: 'Missing height h = Volume ÷ (length × width). Example: 15 l = 15,000 cm³, base = 50 × 20 = 1000 cm² → h = 15,000 ÷ 1000 = 15 cm.',
                        }[lang]
                      }
                    </p>
                  )}
                </div>
              </div>
            )}
          </div>
        )}

        {/* SLIDE 2: STEP-BY-STEP WORKED EXAMPLE */}
        {slideIdx === 2 && (
          <div className="mt-6 space-y-4">
            <h2 className="font-display text-xl font-bold text-slate-900 dark:text-white">
              {WORKED_EXAMPLES[activeLesson].title[lang]}
            </h2>
            <div className="space-y-2.5">
              {WORKED_EXAMPLES[activeLesson].steps[lang]
                .slice(0, revealedSteps)
                .map((step, i) => (
                  <div
                    key={i}
                    className="rounded-2xl border border-sky-200 bg-sky-50/80 p-4 font-semibold text-slate-800 dark:border-sky-800 dark:bg-sky-950/50 dark:text-slate-100"
                  >
                    {step}
                  </div>
                ))}
            </div>
            {revealedSteps < WORKED_EXAMPLES[activeLesson].steps[lang].length ? (
              <button
                type="button"
                onClick={() => setRevealedSteps((s) => s + 1)}
                className="inline-flex min-h-11 cursor-pointer items-center gap-2 rounded-xl bg-sky-600 px-5 py-2.5 text-sm font-bold text-white hover:bg-sky-500"
              >
                <span>
                  {
                    {
                      uz: 'Keyingi qadamni ko‘rsatish',
                      ru: 'Показать следующий шаг',
                      en: 'Reveal next step',
                    }[lang]
                  }
                </span>
                <ArrowRight className="h-4 w-4" />
              </button>
            ) : null}
          </div>
        )}

        {/* SLIDE 3: TRY IT YOURSELF + COMMON MISTAKES */}
        {slideIdx === 3 && (
          <div className="mt-6 grid gap-6 lg:grid-cols-12">
            <div className="space-y-4 rounded-2xl border border-sky-200 bg-sky-50/70 p-5 dark:border-sky-800 dark:bg-slate-800/70 lg:col-span-7">
              <h2 className="font-display text-xl font-extrabold text-sky-900 dark:text-sky-200">
                ✏️{' '}
                {
                  {
                    uz: "O'zingiz sinab ko'ring!",
                    ru: 'Попробуйте сами!',
                    en: 'Try it yourself!',
                  }[lang]
                }
              </h2>
              <p className="text-base font-bold text-slate-900 dark:text-white">
                {TRY_QUESTIONS[activeLesson].prompt[lang]}
              </p>

              <div className="flex flex-wrap items-center gap-3">
                <UnitInput
                  value={tryVal}
                  onChangeValue={(v) => {
                    setTryVal(v);
                    setTryStatus('idle');
                  }}
                  unit={tryUnit}
                  onChangeUnit={(u) => {
                    setTryUnit(u);
                    setTryStatus('idle');
                  }}
                  allowUnitSelector={true}
                  onEnter={handleCheckTry}
                />
                <button
                  type="button"
                  onClick={handleCheckTry}
                  className="min-h-12 cursor-pointer rounded-xl bg-emerald-600 px-5 py-2.5 text-sm font-extrabold text-white hover:bg-emerald-500"
                >
                  {UI_TEXT.checkAnswer[lang]}
                </button>
              </div>

              {tryStatus === 'correct' && (
                <MascotBubble
                  lang={lang}
                  mood="cheering"
                  message={`${UI_TEXT.correctShout[lang]}, ${profile.name}! +3 ⭐`}
                />
              )}
              {tryStatus === 'wrong' && (
                <MascotBubble
                  lang={lang}
                  mood="oops"
                  message={TRY_QUESTIONS[activeLesson].hint[lang]}
                />
              )}
            </div>

            {/* Common Mistakes Box */}
            <div className="rounded-2xl border border-amber-300 bg-amber-50/80 p-5 dark:border-amber-800 dark:bg-amber-950/40 lg:col-span-5">
              <div className="flex items-center gap-2 font-display text-lg font-extrabold text-amber-900 dark:text-amber-200">
                <AlertTriangle className="h-5 w-5 text-amber-600" />
                {
                  {
                    uz: 'Keng tarqalgan xatolar',
                    ru: 'Частые ошибки',
                    en: 'Common mistakes',
                  }[lang]
                }
              </div>
              <ul className="mt-3 space-y-2.5 text-sm font-semibold text-amber-950 dark:text-amber-100">
                {COMMON_MISTAKES[activeLesson][lang].map((m, idx) => (
                  <li key={idx} className="rounded-xl bg-white/80 p-3 dark:bg-slate-900/70">
                    • {m}
                  </li>
                ))}
              </ul>
            </div>
          </div>
        )}

        {/* Footer slide arrows */}
        <div className="mt-6 flex items-center justify-between border-t border-slate-100 pt-4 dark:border-slate-800">
          <button
            type="button"
            disabled={slideIdx === 0}
            onClick={() => setSlideIdx((s) => Math.max(0, s - 1))}
            className="inline-flex min-h-11 cursor-pointer items-center gap-1 rounded-xl border border-slate-200 px-4 py-2 text-sm font-bold text-slate-700 disabled:opacity-40 dark:border-slate-700 dark:text-slate-200"
          >
            <ChevronLeft className="h-4 w-4" />
            { { uz: 'Oldingi', ru: 'Назад', en: 'Previous' }[lang] }
          </button>

          {slideIdx < 3 ? (
            <button
              type="button"
              onClick={() => setSlideIdx((s) => Math.min(3, s + 1))}
              className="inline-flex min-h-11 cursor-pointer items-center gap-1 rounded-xl bg-sky-600 px-5 py-2 text-sm font-bold text-white hover:bg-sky-500"
            >
              { { uz: 'Keyingi', ru: 'Далее', en: 'Next' }[lang] }
              <ChevronRight className="h-4 w-4" />
            </button>
          ) : activeLesson < 5 ? (
            <button
              type="button"
              onClick={() => selectLesson(activeLesson + 1)}
              className="inline-flex min-h-11 cursor-pointer items-center gap-1 rounded-xl bg-emerald-600 px-5 py-2 text-sm font-bold text-white hover:bg-emerald-500"
            >
              { { uz: 'Keyingi dars', ru: 'Следующий урок', en: 'Next Lesson' }[lang] }
              <ChevronRight className="h-4 w-4" />
            </button>
          ) : null}
        </div>
      </div>
    </div>
  );
};
