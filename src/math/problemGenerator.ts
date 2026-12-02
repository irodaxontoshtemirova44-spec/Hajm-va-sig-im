import { Difficulty, Language, PracticeProblem } from '../types';
import { formatNumber } from './units';

function randInt(min: number, max: number): number {
  return Math.floor(Math.random() * (max - min + 1)) + min;
}

function pick<T>(arr: T[]): T {
  return arr[Math.floor(Math.random() * arr.length)];
}

let counter = 0;
function nextId(prefix: string): string {
  counter += 1;
  return `${prefix}_${Date.now()}_${counter}`;
}

function buildEstimateOptions(correctLitres: number): {
  options: string[];
  correctIndex: number;
} {
  // Choose closest anchor among 1, 10, 100, 1000, 10000
  const anchors = [1, 10, 100, 1000, 10000];
  let bestIdx = 0;
  let bestDist = Infinity;
  anchors.forEach((a, i) => {
    const dist = Math.abs(Math.log10(Math.max(correctLitres, 0.1)) - Math.log10(a));
    if (dist < bestDist) {
      bestDist = dist;
      bestIdx = i;
    }
  });
  const start = Math.max(0, Math.min(bestIdx - 1, anchors.length - 3));
  const slice = anchors.slice(start, start + 3);
  return {
    options: slice.map((v) => `${formatNumber(v)} l`),
    correctIndex: slice.indexOf(anchors[bestIdx]),
  };
}

export function generatePracticeProblem(difficulty: Difficulty): PracticeProblem {
  if (difficulty === 'easy') {
    const variant = randInt(1, 3);
    if (variant === 1) {
      // Cube volume
      const a = randInt(2, 9);
      const vol = a * a * a;
      return {
        id: nextId('easy_cube'),
        difficulty: 'easy',
        topic: 'cube_cuboid',
        title: {
          uz: 'Kub hajmini toping',
          ru: 'Найдите объём куба',
          en: 'Find the volume of the cube',
        },
        question: {
          uz: `Qirrasi ${a} cm bo'lgan kubning hajmi (V) necha cm³ ga teng?`,
          ru: `Чему равен объём куба с ребром ${a} cm?`,
          en: `What is the volume of a cube with edge ${a} cm?`,
        },
        visualBox: { a, b: a, c: a, dimUnit: 'cm' },
        expectedValue: vol,
        expectedUnit: 'cm³',
        strictUnit: false,
        allowUnitSelector: true,
        guidedSteps: [
          {
            id: 's1',
            prompt: {
              uz: `1-qavatdagi kubiklar soni (${a} × ${a}):`,
              ru: `Число кубиков в 1 слое (${a} × ${a}):`,
              en: `Unit cubes in 1 layer (${a} × ${a}):`,
            },
            expectedValue: a * a,
            expectedUnit: 'count',
            hint: {
              uz: `${a} ni ${a} ga ko'paytiring.`,
              ru: `Умножьте ${a} на ${a}.`,
              en: `Multiply ${a} by ${a}.`,
            },
          },
          {
            id: 's2',
            prompt: {
              uz: `Jami hajm (${a} × ${a} × ${a}):`,
              ru: `Общий объём (${a} × ${a} × ${a}):`,
              en: `Total volume (${a} × ${a} × ${a}):`,
            },
            expectedValue: vol,
            expectedUnit: 'cm³',
            hint: {
              uz: `${a * a} ni yana ${a} ga ko'paytiring.`,
              ru: `Умножьте ${a * a} ещё раз на ${a}.`,
              en: `Multiply ${a * a} by ${a} more.`,
            },
          },
        ],
        hint: {
          uz: `Kub hajmi V = a × a × a = ${a} × ${a} × ${a}. Qo'shmang, ko'paytiring!`,
          ru: `Объём куба V = a × a × a = ${a} × ${a} × ${a}. Не складывайте, а умножайте!`,
          en: `Cube volume V = a × a × a = ${a} × ${a} × ${a}. Multiply, do not add!`,
        },
        stepsExplanation: {
          uz: [
            `Kubning barcha qirralari teng: a = ${a} cm.`,
            `Formula: V = a × a × a = a³.`,
            `V = ${a} × ${a} × ${a} = ${vol} cm³.`,
          ],
          ru: [
            `Все рёбра куба равны: a = ${a} cm.`,
            `Формула: V = a × a × a = a³.`,
            `V = ${a} × ${a} × ${a} = ${vol} cm³.`,
          ],
          en: [
            `All edges of a cube are equal: a = ${a} cm.`,
            `Formula: V = a × a × a = a³.`,
            `V = ${a} × ${a} × ${a} = ${vol} cm³.`,
          ],
        },
        meta: { a, b: a, c: a, isCube: true },
      };
    }

    if (variant === 2) {
      // Cuboid volume
      const a = randInt(3, 10);
      const b = randInt(2, 8);
      const c = randInt(2, 6);
      const vol = a * b * c;
      return {
        id: nextId('easy_cuboid'),
        difficulty: 'easy',
        topic: 'cube_cuboid',
        title: {
          uz: 'Kuboid hajmini toping',
          ru: 'Найдите объём прямоугольного параллелепипеда',
          en: 'Find the volume of the cuboid',
        },
        question: {
          uz: `Uzunligi ${a} cm, eni ${b} cm va balandligi ${c} cm bo'lgan to'g'ri burchakli parallelepiped (kuboid)ning hajmi nechaga teng?`,
          ru: `Найдите объём прямоугольного параллелепипеда длиной ${a} cm, шириной ${b} cm и высотой ${c} cm.`,
          en: `Find the volume of a cuboid with length ${a} cm, width ${b} cm, and height ${c} cm.`,
        },
        visualBox: { a, b, c, dimUnit: 'cm' },
        expectedValue: vol,
        expectedUnit: 'cm³',
        strictUnit: false,
        allowUnitSelector: true,
        guidedSteps: [
          {
            id: 's1',
            prompt: {
              uz: `Asos yuzasi — 1 qavat (${a} × ${b}):`,
              ru: `Площадь основания — 1 слой (${a} × ${b}):`,
              en: `Base area — 1 layer (${a} × ${b}):`,
            },
            expectedValue: a * b,
            expectedUnit: 'count',
            hint: {
              uz: `Uzunlikni eniga ko'paytiring: ${a} × ${b}.`,
              ru: `Умножьте длину на ширину: ${a} × ${b}.`,
              en: `Multiply length by width: ${a} × ${b}.`,
            },
          },
          {
            id: 's2',
            prompt: {
              uz: `Hajm (${a * b} × ${c}):`,
              ru: `Объём (${a * b} × ${c}):`,
              en: `Volume (${a * b} × ${c}):`,
            },
            expectedValue: vol,
            expectedUnit: 'cm³',
            hint: {
              uz: `1 qavatdagi kubiklarni balandlikka (${c}) ko'paytiring.`,
              ru: `Умножьте число кубиков в 1 слое на высоту (${c}).`,
              en: `Multiply 1 layer by the height (${c}).`,
            },
          },
        ],
        hint: {
          uz: `Formula: V = a × b × c = ${a} × ${b} × ${c}.`,
          ru: `Формула: V = a × b × c = ${a} × ${b} × ${c}.`,
          en: `Formula: V = a × b × c = ${a} × ${b} × ${c}.`,
        },
        stepsExplanation: {
          uz: [
            `O'lchamlar: a = ${a} cm, b = ${b} cm, c = ${c} cm.`,
            `1-qavatda ${a} × ${b} = ${a * b} ta kubik bor.`,
            `Jami ${c} ta qavat: ${a * b} × ${c} = ${vol} cm³.`,
          ],
          ru: [
            `Размеры: a = ${a} cm, b = ${b} cm, c = ${c} cm.`,
            `В 1 слое ${a} × ${b} = ${a * b} кубиков.`,
            `Всего ${c} слоёв: ${a * b} × ${c} = ${vol} cm³.`,
          ],
          en: [
            `Dimensions: a = ${a} cm, b = ${b} cm, c = ${c} cm.`,
            `One layer has ${a} × ${b} = ${a * b} cubes.`,
            `With ${c} layers: ${a * b} × ${c} = ${vol} cm³.`,
          ],
        },
        meta: { a, b, c, isCube: false },
      };
    }

    // Variant 3: Simple unit conversion (×1000)
    const convType = pick(['dm3_to_cm3', 'm3_to_dm3', 'l_to_ml'] as const);
    const val = randInt(2, 12);
    const ans = val * 1000;
    const labels = {
      dm3_to_cm3: { from: 'dm³' as const, to: 'cm³' as const },
      m3_to_dm3: { from: 'm³' as const, to: 'dm³' as const },
      l_to_ml: { from: 'l' as const, to: 'ml' as const },
    }[convType];

    return {
      id: nextId('easy_conv'),
      difficulty: 'easy',
      topic: 'units',
      title: {
        uz: 'Birliklarni aylantiring',
        ru: 'Переведите единицы измерения',
        en: 'Convert the units',
      },
      question: {
        uz: `${val} ${labels.from} necha ${labels.to} ga teng?`,
        ru: `Сколько ${labels.to} в ${val} ${labels.from}?`,
        en: `How many ${labels.to} are in ${val} ${labels.from}?`,
      },
      expectedValue: ans,
      expectedUnit: labels.to,
      strictUnit: true,
      allowUnitSelector: true,
      guidedSteps: [
        {
          id: 's1',
          prompt: {
            uz: `1 ${labels.from} = ? ${labels.to}`,
            ru: `1 ${labels.from} = ? ${labels.to}`,
            en: `1 ${labels.from} = ? ${labels.to}`,
          },
          expectedValue: 1000,
          expectedUnit: labels.to,
          hint: {
            uz: `Hajm birliklari qadami 1000 ga teng!`,
            ru: `Шаг между единицами объёма равен 1000!`,
            en: `Each step in volume units is 1000!`,
          },
        },
        {
          id: 's2',
          prompt: {
            uz: `${val} × 1000 =`,
            ru: `${val} × 1000 =`,
            en: `${val} × 1000 =`,
          },
          expectedValue: ans,
          expectedUnit: labels.to,
          hint: {
            uz: `${val} ni 1000 ga ko'paytiring.`,
            ru: `Умножьте ${val} на 1000.`,
            en: `Multiply ${val} by 1000.`,
          },
        },
      ],
      hint: {
        uz: `Esingizda bo'lsin: 1 ${labels.from} = 1000 ${labels.to} (10 ga emas, 100 ga emas!).`,
        ru: `Помните: 1 ${labels.from} = 1000 ${labels.to} (не 10 и не 100!).`,
        en: `Remember: 1 ${labels.from} = 1000 ${labels.to} (not 10 and not 100!).`,
      },
      stepsExplanation: {
        uz: [
          `1 ${labels.from} = 1000 ${labels.to}.`,
          `${val} ${labels.from} = ${val} × 1000 = ${formatNumber(ans)} ${labels.to}.`,
        ],
        ru: [
          `1 ${labels.from} = 1000 ${labels.to}.`,
          `${val} ${labels.from} = ${val} × 1000 = ${formatNumber(ans)} ${labels.to}.`,
        ],
        en: [
          `1 ${labels.from} = 1000 ${labels.to}.`,
          `${val} ${labels.from} = ${val} × 1000 = ${formatNumber(ans)} ${labels.to}.`,
        ],
      },
      meta: { conversionFactor: 1000 },
    };
  }

  if (difficulty === 'medium') {
    const variant = randInt(1, 3);
    if (variant === 1) {
      // Cuboid in cm -> litres (exact whole litres!)
      const pairs: [number, number, number][] = [
        [20, 10, 15], // 3000 cm3 = 3 l
        [25, 20, 10], // 5000 = 5 l
        [40, 25, 10], // 10000 = 10 l
        [30, 20, 20], // 12000 = 12 l
        [50, 20, 15], // 15000 = 15 l
        [40, 25, 20], // 20000 = 20 l
        [50, 30, 20], // 30000 = 30 l
        [25, 10, 8], // 2000 = 2 l
      ];
      const [a, b, c] = pick(pairs);
      const cm3 = a * b * c;
      const litres = cm3 / 1000;
      const est = buildEstimateOptions(litres);

      return {
        id: nextId('med_litres'),
        difficulty: 'medium',
        topic: 'capacity',
        title: {
          uz: "Idish sig'imini litrda toping",
          ru: 'Найдите вместимость ёмкости в литрах',
          en: 'Find container capacity in litres',
        },
        question: {
          uz: `Shisha idishning o'lchamlari ${a} cm × ${b} cm × ${c} cm. Bu idishga necha litr suv sig'adi?`,
          ru: `Размеры стеклянной ёмкости ${a} cm × ${b} cm × ${c} cm. Сколько литров воды в неё поместится?`,
          en: `A glass container measures ${a} cm × ${b} cm × ${c} cm. How many litres of water can it hold?`,
        },
        visualBox: {
          a: Math.max(2, Math.round(a / 5)),
          b: Math.max(2, Math.round(b / 5)),
          c: Math.max(2, Math.round(c / 5)),
          dimUnit: 'cm',
        },
        estimateChallenge: {
          prompt: {
            uz: 'Avval taxmin qiling! Javob qaysi songa yaqinroq?',
            ru: 'Сначала прикиньте! К какому числу ближе ответ?',
            en: 'Estimate first! Which number is closest to the answer?',
          },
          options: est.options,
          correctIndex: est.correctIndex,
        },
        expectedValue: litres,
        expectedUnit: 'l',
        strictUnit: true,
        allowUnitSelector: true,
        guidedSteps: [
          {
            id: 's1',
            prompt: {
              uz: `1-qadam: Hajmni cm³ da toping (${a} × ${b} × ${c}):`,
              ru: `Шаг 1: Найдите объём в cm³ (${a} × ${b} × ${c}):`,
              en: `Step 1: Find volume in cm³ (${a} × ${b} × ${c}):`,
            },
            expectedValue: cm3,
            expectedUnit: 'cm³',
            hint: {
              uz: `${a} × ${b} × ${c} ni hisoblang.`,
              ru: `Вычислите ${a} × ${b} × ${c}.`,
              en: `Calculate ${a} × ${b} × ${c}.`,
            },
          },
          {
            id: 's2',
            prompt: {
              uz: `2-qadam: 1 l = 1000 cm³. Litrga aylantiring:`,
              ru: `Шаг 2: 1 l = 1000 cm³. Переведите в литры:`,
              en: `Step 2: 1 l = 1000 cm³. Convert to litres:`,
            },
            expectedValue: litres,
            expectedUnit: 'l',
            hint: {
              uz: `${formatNumber(cm3)} ni 1000 ga bo'ling!`,
              ru: `Разделите ${formatNumber(cm3)} на 1000!`,
              en: `Divide ${formatNumber(cm3)} by 1000!`,
            },
          },
        ],
        hint: {
          uz: `Avval cm³ da hajmni toping, so'ng 1000 ga bo'lib litrga o'tkazing (1 l = 1000 cm³).`,
          ru: `Сначала найдите объём в cm³, затем разделите на 1000, чтобы получить литры (1 l = 1000 cm³).`,
          en: `First find volume in cm³, then divide by 1000 to convert to litres (1 l = 1000 cm³).`,
        },
        stepsExplanation: {
          uz: [
            `Hajm: V = ${a} × ${b} × ${c} = ${formatNumber(cm3)} cm³.`,
            `1 litr = 1 dm³ = 1000 cm³ (10 cm × 10 cm × 10 cm kub).`,
            `Sig'im: ${formatNumber(cm3)} ÷ 1000 = ${litres} litr.`,
          ],
          ru: [
            `Объём: V = ${a} × ${b} × ${c} = ${formatNumber(cm3)} cm³.`,
            `1 литр = 1 dm³ = 1000 cm³ (куб 10 cm × 10 cm × 10 cm).`,
            `Вместимость: ${formatNumber(cm3)} ÷ 1000 = ${litres} л.`,
          ],
          en: [
            `Volume: V = ${a} × ${b} × ${c} = ${formatNumber(cm3)} cm³.`,
            `1 litre = 1 dm³ = 1000 cm³ (a 10 cm × 10 cm × 10 cm cube).`,
            `Capacity: ${formatNumber(cm3)} ÷ 1000 = ${litres} l.`,
          ],
        },
        meta: { a, b, c },
      };
    }

    if (variant === 2) {
      // Mixed units cuboid: e.g. 2 dm × 15 cm × 10 cm -> cm³ or l
      const aDm = randInt(2, 5);
      const bCm = pick([10, 20, 25]);
      const cCm = pick([10, 20]);
      const aCm = aDm * 10;
      const volCm3 = aCm * bCm * cCm;
      const litres = volCm3 / 1000;

      return {
        id: nextId('med_mixed'),
        difficulty: 'medium',
        topic: 'units',
        title: {
          uz: 'Turli birliklardagi o‘lchamlar',
          ru: 'Размеры в разных единицах',
          en: 'Dimensions in different units',
        },
        question: {
          uz: `Qutining uzunligi ${aDm} dm, eni ${bCm} cm va balandligi ${cCm} cm. Uning sig'imi necha litr?`,
          ru: `Длина коробки ${aDm} dm, ширина ${bCm} cm, высота ${cCm} cm. Какова её вместимость в литрах?`,
          en: `A box is ${aDm} dm long, ${bCm} cm wide, and ${cCm} cm high. What is its capacity in litres?`,
        },
        expectedValue: litres,
        expectedUnit: 'l',
        strictUnit: true,
        allowUnitSelector: true,
        guidedSteps: [
          {
            id: 's1',
            prompt: {
              uz: `1-qadam: ${aDm} dm ni cm ga aylantiring:`,
              ru: `Шаг 1: Переведите ${aDm} dm в cm:`,
              en: `Step 1: Convert ${aDm} dm to cm:`,
            },
            expectedValue: aCm,
            expectedUnit: 'cm',
            hint: {
              uz: `1 dm = 10 cm (uzunlik birligi!).`,
              ru: `1 dm = 10 cm (единица длины!).`,
              en: `1 dm = 10 cm (length unit!).`,
            },
          },
          {
            id: 's2',
            prompt: {
              uz: `2-qadam: Hajmni cm³ da toping (${aCm} × ${bCm} × ${cCm}):`,
              ru: `Шаг 2: Найдите объём в cm³ (${aCm} × ${bCm} × ${cCm}):`,
              en: `Step 2: Find volume in cm³ (${aCm} × ${bCm} × ${cCm}):`,
            },
            expectedValue: volCm3,
            expectedUnit: 'cm³',
            hint: {
              uz: `${aCm} × ${bCm} × ${cCm} ni hisoblang.`,
              ru: `Умножьте ${aCm} × ${bCm} × ${cCm}.`,
              en: `Multiply ${aCm} × ${bCm} × ${cCm}.`,
            },
          },
          {
            id: 's3',
            prompt: {
              uz: `3-qadam: Litrga aylantiring (÷ 1000):`,
              ru: `Шаг 3: Переведите в литры (÷ 1000):`,
              en: `Step 3: Convert to litres (÷ 1000):`,
            },
            expectedValue: litres,
            expectedUnit: 'l',
            hint: {
              uz: `1 l = 1000 cm³.`,
              ru: `1 l = 1000 cm³.`,
              en: `1 l = 1000 cm³.`,
            },
          },
        ],
        hint: {
          uz: `Avval hamma o'lchamlarni bir xil birlikka (cm ga) keltiring: ${aDm} dm = ${aCm} cm.`,
          ru: `Сначала приведите все размеры к одной единице (cm): ${aDm} dm = ${aCm} cm.`,
          en: `First convert all edges to the same unit (cm): ${aDm} dm = ${aCm} cm.`,
        },
        stepsExplanation: {
          uz: [
            `Birliklarni birxillashtiramiz: ${aDm} dm = ${aCm} cm.`,
            `V = ${aCm} × ${bCm} × ${cCm} = ${formatNumber(volCm3)} cm³.`,
            `Litrga o'tamiz: ${formatNumber(volCm3)} ÷ 1000 = ${litres} litr.`,
          ],
          ru: [
            `Приводим к одним единицам: ${aDm} dm = ${aCm} cm.`,
            `V = ${aCm} × ${bCm} × ${cCm} = ${formatNumber(volCm3)} cm³.`,
            `Переводим в литры: ${formatNumber(volCm3)} ÷ 1000 = ${litres} л.`,
          ],
          en: [
            `Convert to matching units: ${aDm} dm = ${aCm} cm.`,
            `V = ${aCm} × ${bCm} × ${cCm} = ${formatNumber(volCm3)} cm³.`,
            `Convert to litres: ${formatNumber(volCm3)} ÷ 1000 = ${litres} l.`,
          ],
        },
        meta: { a: aDm, b: bCm, c: cCm },
      };
    }

    // Variant 3: m³ to litres
    const a = randInt(2, 5);
    const b = randInt(2, 4);
    const c = randInt(1, 3);
    const m3 = a * b * c;
    const litres = m3 * 1000;
    const est = buildEstimateOptions(litres);

    return {
      id: nextId('med_m3_l'),
      difficulty: 'medium',
      topic: 'capacity',
      title: {
        uz: 'Hovuz sig‘imini litrda toping',
        ru: 'Найдите объём бассейна в литрах',
        en: 'Find tank capacity in litres',
      },
      question: {
        uz: `Bog'dagi hovuzning o'lchamlari ${a} m × ${b} m × ${c} m. Hovuz to'lganda necha litr suv ketadi?`,
        ru: `Размеры садового бассейна ${a} m × ${b} m × ${c} m. Сколько литров воды поместится в полный бассейн?`,
        en: `A garden pool measures ${a} m × ${b} m × ${c} m. How many litres of water fill it completely?`,
      },
      estimateChallenge: {
        prompt: {
          uz: 'Taxmin qiling! Javob qaysi songa yaqinroq?',
          ru: 'Прикиньте ответ! Какое число ближе?',
          en: 'Estimate first! Which number is closest?',
        },
        options: est.options,
        correctIndex: est.correctIndex,
      },
      expectedValue: litres,
      expectedUnit: 'l',
      strictUnit: true,
      allowUnitSelector: true,
      guidedSteps: [
        {
          id: 's1',
          prompt: {
            uz: `1-qadam: Hajmni m³ da toping (${a} × ${b} × ${c}):`,
            ru: `Шаг 1: Объём в m³ (${a} × ${b} × ${c}):`,
            en: `Step 1: Volume in m³ (${a} × ${b} × ${c}):`,
          },
          expectedValue: m3,
          expectedUnit: 'm³',
          hint: {
            uz: `${a} × ${b} × ${c} ni hisoblang.`,
            ru: `Умножьте ${a} × ${b} × ${c}.`,
            en: `Multiply ${a} × ${b} × ${c}.`,
          },
        },
        {
          id: 's2',
          prompt: {
            uz: `2-qadam: 1 m³ = 1000 l. Litrga aylantiring:`,
            ru: `Шаг 2: 1 m³ = 1000 l. Переведите в литры:`,
            en: `Step 2: 1 m³ = 1000 l. Convert to litres:`,
          },
          expectedValue: litres,
          expectedUnit: 'l',
          hint: {
            uz: `${m3} × 1000 = ?`,
            ru: `${m3} × 1000 = ?`,
            en: `${m3} × 1000 = ?`,
          },
        },
      ],
      hint: {
        uz: `1 m³ = 1000 dm³ = 1000 litr.`,
        ru: `1 m³ = 1000 dm³ = 1000 литров.`,
        en: `1 m³ = 1000 dm³ = 1000 litres.`,
      },
      stepsExplanation: {
        uz: [
          `V = ${a} × ${b} × ${c} = ${m3} m³.`,
          `1 m³ = 1000 l bo'lgani uchun: ${m3} × 1000 = ${formatNumber(litres)} l.`,
        ],
        ru: [
          `V = ${a} × ${b} × ${c} = ${m3} m³.`,
          `Так как 1 m³ = 1000 l: ${m3} × 1000 = ${formatNumber(litres)} l.`,
        ],
        en: [
          `V = ${a} × ${b} × ${c} = ${m3} m³.`,
          `Since 1 m³ = 1000 l: ${m3} × 1000 = ${formatNumber(litres)} l.`,
        ],
      },
      meta: { a, b, c },
    };
  }

  // HARD: Water-filling multi-step problems
  const variant = randInt(1, 3);

  if (variant === 1) {
    // Partly filled aquarium + number of 5-litre or 10-litre buckets
    const configs: [number, number, number, number, number][] = [
      // [a, b, containerH, waterH, bucketL] -> a*b*waterH/1000 divisible by bucketL
      [50, 20, 40, 30, 5], // 30 l -> 6 buckets of 5 l
      [50, 40, 40, 30, 10], // 60 l -> 6 buckets of 10 l
      [60, 25, 40, 20, 5], // 30 l -> 6 buckets of 5 l
      [40, 25, 35, 25, 5], // 25 l -> 5 buckets of 5 l
      [50, 40, 45, 25, 10], // 50 l -> 5 buckets of 10 l
    ];
    const [a, b, containerH, waterH, bucketL] = pick(configs);
    const volCm3 = a * b * waterH;
    const litres = volCm3 / 1000;
    const buckets = litres / bucketL;

    return {
      id: nextId('hard_buckets'),
      difficulty: 'hard',
      topic: 'water_problems',
      title: {
        uz: 'Akvariumni chelak bilan to‘ldirish',
        ru: 'Наполнение аквариума вёдрами',
        en: 'Filling an aquarium with buckets',
      },
      question: {
        uz: `Akvariumning o'lchamlari ${a} cm × ${b} cm × ${containerH} cm. Unga balandligi ${waterH} cm bo'lguncha suv quyildi. Buning uchun ${bucketL} litrli chelakdan nechta kerak bo'ladi?`,
        ru: `Размеры аквариума ${a} cm × ${b} cm × ${containerH} cm. В него налили воду до высоты ${waterH} cm. Сколько вёдер по ${bucketL} л для этого понадобилось?`,
        en: `An aquarium measures ${a} cm × ${b} cm × ${containerH} cm. Water is poured up to a height of ${waterH} cm. How many ${bucketL}-litre buckets are needed?`,
      },
      visualBox: {
        a: Math.round(a / 10),
        b: Math.round(b / 10),
        c: Math.round(containerH / 10),
        waterHeight: Math.round(waterH / 10),
        dimUnit: 'cm',
      },
      expectedValue: buckets,
      expectedUnit: 'count',
      strictUnit: false,
      allowUnitSelector: false,
      guidedSteps: [
        {
          id: 's1',
          prompt: {
            uz: `1-qadam: Suv hajmi (cm³) — e'tibor bering, suv balandligi ${waterH} cm!`,
            ru: `Шаг 1: Объём воды (cm³) — внимание, высота воды ${waterH} cm!`,
            en: `Step 1: Water volume (cm³) — watch out, water height is ${waterH} cm!`,
          },
          expectedValue: volCm3,
          expectedUnit: 'cm³',
          hint: {
            uz: `${containerH} cm ni emas, suv balandligi ${waterH} cm ni oling!`,
            ru: `Берите не ${containerH} cm, а высоту воды ${waterH} cm!`,
            en: `Use water height ${waterH} cm, not ${containerH} cm!`,
          },
        },
        {
          id: 's2',
          prompt: {
            uz: `2-qadam: Litrga aylantiring (÷ 1000):`,
            ru: `Шаг 2: Переведите в литры (÷ 1000):`,
            en: `Step 2: Convert to litres (÷ 1000):`,
          },
          expectedValue: litres,
          expectedUnit: 'l',
          hint: {
            uz: `1 l = 1000 cm³.`,
            ru: `1 l = 1000 cm³.`,
            en: `1 l = 1000 cm³.`,
          },
        },
        {
          id: 's3',
          prompt: {
            uz: `3-qadam: Chelaklar soni (${litres} ÷ ${bucketL}):`,
            ru: `Шаг 3: Число вёдер (${litres} ÷ ${bucketL}):`,
            en: `Step 3: Number of buckets (${litres} ÷ ${bucketL}):`,
          },
          expectedValue: buckets,
          expectedUnit: 'count',
          hint: {
            uz: `Jami litrni bitta chelak sig'imiga (${bucketL} l) bo'ling.`,
            ru: `Разделите общий объём в литрах на вместимость одного ведра (${bucketL} l).`,
            en: `Divide total litres by one bucket (${bucketL} l).`,
          },
        },
      ],
      hint: {
        uz: `Diqqat! Idish balandligi ${containerH} cm, lekin suv faqat ${waterH} cm balandlikda.`,
        ru: `Внимание! Высота аквариума ${containerH} cm, но вода налита только до ${waterH} cm.`,
        en: `Watch out! Container height is ${containerH} cm, but water is only ${waterH} cm high.`,
      },
      stepsExplanation: {
        uz: [
          `Suv balandligi ${waterH} cm dan foydalanamiz (${containerH} cm emas!).`,
          `V_suv = ${a} × ${b} × ${waterH} = ${formatNumber(volCm3)} cm³.`,
          `Litrda: ${formatNumber(volCm3)} ÷ 1000 = ${litres} l.`,
          `Chelaklar soni: ${litres} ÷ ${bucketL} = ${buckets} ta chelak.`,
        ],
        ru: [
          `Используем высоту воды ${waterH} cm (не ${containerH} cm!).`,
          `V_воды = ${a} × ${b} × ${waterH} = ${formatNumber(volCm3)} cm³.`,
          `В литрах: ${formatNumber(volCm3)} ÷ 1000 = ${litres} l.`,
          `Число вёдер: ${litres} ÷ ${bucketL} = ${buckets} вёдер.`,
        ],
        en: [
          `Use water height ${waterH} cm (not ${containerH} cm!).`,
          `V_water = ${a} × ${b} × ${waterH} = ${formatNumber(volCm3)} cm³.`,
          `In litres: ${formatNumber(volCm3)} ÷ 1000 = ${litres} l.`,
          `Buckets needed: ${litres} ÷ ${bucketL} = ${buckets}.`,
        ],
      },
      meta: { a, b, c: waterH, containerHeight: containerH, waterHeight: waterH },
    };
  }

  if (variant === 2) {
    // Missing dimension from volume in litres
    const configs: [number, number, number][] = [
      [50, 20, 30], // 30 l
      [40, 25, 25], // 25 l
      [50, 30, 20], // 30 l
      [60, 25, 20], // 30 l
      [40, 25, 30], // 30 l
      [50, 40, 20], // 40 l
    ];
    const [a, b, h] = pick(configs);
    const litres = (a * b * h) / 1000;
    const cm3 = a * b * h;

    return {
      id: nextId('hard_missing_h'),
      difficulty: 'hard',
      topic: 'water_problems',
      title: {
        uz: 'Noma’lum balandlikni toping',
        ru: 'Найдите неизвестную высоту',
        en: 'Find the missing water height',
      },
      question: {
        uz: `Uzunligi ${a} cm va eni ${b} cm bo'lgan akvariumga ${litres} litr suv quyildi. Suvning balandligi necha cm bo'ladi?`,
        ru: `В аквариум длиной ${a} cm и шириной ${b} cm налили ${litres} литров воды. Какой высоты достигнет вода (в cm)?`,
        en: `${litres} litres of water are poured into an aquarium ${a} cm long and ${b} cm wide. What is the water height in cm?`,
      },
      expectedValue: h,
      expectedUnit: 'cm',
      strictUnit: true,
      allowUnitSelector: false,
      guidedSteps: [
        {
          id: 's1',
          prompt: {
            uz: `1-qadam: ${litres} litrni cm³ ga aylantiring (× 1000):`,
            ru: `Шаг 1: Переведите ${litres} л в cm³ (× 1000):`,
            en: `Step 1: Convert ${litres} l to cm³ (× 1000):`,
          },
          expectedValue: cm3,
          expectedUnit: 'cm³',
          hint: {
            uz: `1 l = 1000 cm³.`,
            ru: `1 l = 1000 cm³.`,
            en: `1 l = 1000 cm³.`,
          },
        },
        {
          id: 's2',
          prompt: {
            uz: `2-qadam: Asos yuzasi (${a} × ${b}):`,
            ru: `Шаг 2: Площадь основания (${a} × ${b}):`,
            en: `Step 2: Base area (${a} × ${b}):`,
          },
          expectedValue: a * b,
          expectedUnit: 'count',
          hint: {
            uz: `${a} × ${b} ni hisoblang.`,
            ru: `Умножьте ${a} на ${b}.`,
            en: `Multiply ${a} by ${b}.`,
          },
        },
        {
          id: 's3',
          prompt: {
            uz: `3-qadam: Balandlik = V ÷ (${a} × ${b}):`,
            ru: `Шаг 3: Высота = V ÷ (${a} × ${b}):`,
            en: `Step 3: Height = V ÷ (${a} × ${b}):`,
          },
          expectedValue: h,
          expectedUnit: 'cm',
          hint: {
            uz: `${formatNumber(cm3)} ÷ ${a * b} = ?`,
            ru: `${formatNumber(cm3)} ÷ ${a * b} = ?`,
            en: `${formatNumber(cm3)} ÷ ${a * b} = ?`,
          },
        },
      ],
      hint: {
        uz: `Avval ${litres} l ni cm³ ga o'tkazing (${formatNumber(cm3)} cm³), keyin ${a} × ${b} ga bo'ling!`,
        ru: `Сначала переведите ${litres} л в cm³ (${formatNumber(cm3)} cm³), затем разделите на ${a} × ${b}!`,
        en: `First convert ${litres} l to cm³ (${formatNumber(cm3)} cm³), then divide by ${a} × ${b}!`,
      },
      stepsExplanation: {
        uz: [
          `${litres} litr = ${litres} × 1000 = ${formatNumber(cm3)} cm³.`,
          `Asos yuzasi = ${a} × ${b} = ${a * b} cm².`,
          `Balandlik = V ÷ (a × b) = ${formatNumber(cm3)} ÷ ${a * b} = ${h} cm.`,
        ],
        ru: [
          `${litres} л = ${litres} × 1000 = ${formatNumber(cm3)} cm³.`,
          `Площадь основания = ${a} × ${b} = ${a * b} cm².`,
          `Высота = V ÷ (a × b) = ${formatNumber(cm3)} ÷ ${a * b} = ${h} cm.`,
        ],
        en: [
          `${litres} l = ${litres} × 1000 = ${formatNumber(cm3)} cm³.`,
          `Base area = ${a} × ${b} = ${a * b} cm².`,
          `Height = V ÷ (a × b) = ${formatNumber(cm3)} ÷ ${a * b} = ${h} cm.`,
        ],
      },
      meta: { a, b, c: h },
    };
  }

  // Variant 3: Filling time from flow rate
  const a = randInt(2, 4);
  const b = randInt(2, 3);
  const c = randInt(1, 2);
  const m3 = a * b * c;
  const litres = m3 * 1000;
  const rate = pick([200, 250, 500]);
  const minutes = litres / rate;

  return {
    id: nextId('hard_time'),
    difficulty: 'hard',
    topic: 'water_problems',
    title: {
      uz: 'To‘ldirish vaqtini toping',
      ru: 'Найдите время наполнения',
      en: 'Find the filling time',
    },
    question: {
      uz: `O'lchamlari ${a} m × ${b} m × ${c} m bo'lgan suv idishiga nasos daqiqasiga ${rate} litr suv quyadi. Bo'sh idish necha daqiqada to'ladi?`,
      ru: `Резервуар размерами ${a} m × ${b} m × ${c} m наполняется насосом со скоростью ${rate} литров в минуту. За сколько минут он наполнится?`,
      en: `A tank measuring ${a} m × ${b} m × ${c} m is filled by a pump at ${rate} litres per minute. How many minutes does it take to fill?`,
    },
    expectedValue: minutes,
    expectedUnit: 'min',
    strictUnit: false,
    allowUnitSelector: false,
    guidedSteps: [
      {
        id: 's1',
        prompt: {
          uz: `1-qadam: Hajm m³ da (${a} × ${b} × ${c}):`,
          ru: `Шаг 1: Объём в m³ (${a} × ${b} × ${c}):`,
          en: `Step 1: Volume in m³ (${a} × ${b} × ${c}):`,
        },
        expectedValue: m3,
        expectedUnit: 'm³',
        hint: {
          uz: `${a} × ${b} × ${c} ni hisoblang.`,
          ru: `Умножьте ${a} × ${b} × ${c}.`,
          en: `Multiply ${a} × ${b} × ${c}.`,
        },
      },
      {
        id: 's2',
        prompt: {
          uz: `2-qadam: Litrga aylantiring (1 m³ = 1000 l):`,
          ru: `Шаг 2: Переведите в литры (1 m³ = 1000 l):`,
          en: `Step 2: Convert to litres (1 m³ = 1000 l):`,
        },
        expectedValue: litres,
        expectedUnit: 'l',
        hint: {
          uz: `${m3} × 1000.`,
          ru: `${m3} × 1000.`,
          en: `${m3} × 1000.`,
        },
      },
      {
        id: 's3',
        prompt: {
          uz: `3-qadam: Vaqt = Hajm ÷ tezlik (${formatNumber(litres)} ÷ ${rate}):`,
          ru: `Шаг 3: Время = Объём ÷ скорость (${formatNumber(litres)} ÷ ${rate}):`,
          en: `Step 3: Time = Volume ÷ flow rate (${formatNumber(litres)} ÷ ${rate}):`,
        },
        expectedValue: minutes,
        expectedUnit: 'min',
        hint: {
          uz: `Jami litrni ${rate} ga bo'ling.`,
          ru: `Разделите количество литров на ${rate}.`,
          en: `Divide total litres by ${rate}.`,
        },
      },
    ],
    hint: {
      uz: `1) m³ ni toping → 2) 1000 ga ko'paytirib litrga o'ting → 3) ${rate} ga bo'ling.`,
      ru: `1) Найдите m³ → 2) умножьте на 1000 для литров → 3) разделите на ${rate}.`,
      en: `1) Find m³ → 2) multiply by 1000 for litres → 3) divide by ${rate}.`,
    },
    stepsExplanation: {
      uz: [
        `V = ${a} × ${b} × ${c} = ${m3} m³.`,
        `Litrda: ${m3} × 1000 = ${formatNumber(litres)} l.`,
        `Vaqt = ${formatNumber(litres)} ÷ ${rate} = ${minutes} daqiqa.`,
      ],
      ru: [
        `V = ${a} × ${b} × ${c} = ${m3} m³.`,
        `В литрах: ${m3} × 1000 = ${formatNumber(litres)} l.`,
        `Время = ${formatNumber(litres)} ÷ ${rate} = ${minutes} минут.`,
      ],
      en: [
        `V = ${a} × ${b} × ${c} = ${m3} m³.`,
        `In litres: ${m3} × 1000 = ${formatNumber(litres)} l.`,
        `Time = ${formatNumber(litres)} ÷ ${rate} = ${minutes} minutes.`,
      ],
    },
    meta: { a, b, c },
  };
}

export function detectMistakeFeedback(
  problem: PracticeProblem,
  studentValue: number,
  studentUnit: string,
  lang: Language,
): string | null {
  const m = problem.meta;
  if (!m) return null;

  // 1. Added instead of multiplied
  if (m.a !== undefined && m.b !== undefined && m.c !== undefined) {
    const sum = m.a + m.b + m.c;
    if (Math.abs(studentValue - sum) < 0.001) {
      return {
        uz: `Voy! Siz o'lchamlarni qo'shib qo'ydingiz (${m.a} + ${m.b} + ${m.c} = ${sum}). Hajmni topish uchun qo'shish emas, KO'PAYTIRISH kerak: a × b × c!`,
        ru: `Ой! Вы сложили размеры (${m.a} + ${m.b} + ${m.c} = ${sum}). Чтобы найти объём, нужно не складывать, а УМНОЖАТЬ: a × b × c!`,
        en: `Oops! You added the edges (${m.a} + ${m.b} + ${m.c} = ${sum}). For volume, always MULTIPLY: a × b × c!`,
      }[lang];
    }
    if (m.isCube && Math.abs(studentValue - m.a * 3) < 0.001) {
      return {
        uz: `Diqqat! ${m.a}³ bu ${m.a} × 3 emas! Bu ${m.a} × ${m.a} × ${m.a} degani.`,
        ru: `Внимание! ${m.a}³ — это не ${m.a} × 3! Это ${m.a} × ${m.a} × ${m.a}.`,
        en: `Careful! ${m.a}³ is NOT ${m.a} × 3! It means ${m.a} × ${m.a} × ${m.a}.`,
      }[lang];
    }
  }

  // 2. Used container height instead of water height
  if (m.containerHeight && m.a && m.b) {
    const wrongLitres = (m.a * m.b * m.containerHeight) / 1000;
    if (
      Math.abs(studentValue - wrongLitres) < 0.01 ||
      Math.abs(studentValue - m.a * m.b * m.containerHeight) < 0.01
    ) {
      return {
        uz: `Siz idishning to'liq balandligidan (${m.containerHeight} cm) foydalandingiz! Lekin suv faqat ${m.waterHeight} cm balandlikkacha quyilgan.`,
        ru: `Вы использовали полную высоту аквариума (${m.containerHeight} cm)! Но вода налита только до высоты ${m.waterHeight} cm.`,
        en: `You used the full container height (${m.containerHeight} cm), but the water is only ${m.waterHeight} cm high!`,
      }[lang];
    }
  }

  // 3. Confused 10 or 100 instead of 1000 in conversion
  if (problem.topic === 'units' || problem.topic === 'capacity') {
    if (
      Math.abs(studentValue * 10 - problem.expectedValue) < 0.001 ||
      Math.abs(studentValue * 100 - problem.expectedValue) < 0.001 ||
      Math.abs(studentValue / 10 - problem.expectedValue) < 0.001 ||
      Math.abs(studentValue / 100 - problem.expectedValue) < 0.001
    ) {
      return {
        uz: `E'tibor bering: hajm birliklari orasidagi qadam 10 yoki 100 emas, balki 1000! (10 × 10 × 10 = 1000).`,
        ru: `Обратите внимание: шаг между единицами объёма не 10 и не 100, а 1000! (10 × 10 × 10 = 1000).`,
        en: `Remember: the step between volume units is 1000, not 10 or 100! (10 × 10 × 10 = 1000).`,
      }[lang];
    }
  }

  // 4. Confused 1 l = 1 cm³
  if (
    problem.expectedUnit === 'l' &&
    Math.abs(studentValue - problem.expectedValue * 1000) < 0.01 &&
    studentUnit === 'l'
  ) {
    return {
      uz: `1 litr 1 cm³ ga teng EMAS! 1 litr = 1000 cm³ (qirrasi 10 cm bo'lgan kub). Shuning uchun 1000 ga bo'lishni unutmang.`,
      ru: `1 литр НЕ равен 1 cm³! 1 литр = 1000 cm³ (куб с ребром 10 cm). Не забудьте разделить на 1000.`,
      en: `1 litre is NOT 1 cm³! 1 litre = 1000 cm³ (a 10 cm cube). Remember to divide by 1000.`,
    }[lang];
  }

  return null;
}
