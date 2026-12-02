import { TestQuestion, TopicId } from '../types';

// 64 carefully verified trilingual questions (16 per topic)
export const TEST_BANK: TestQuestion[] = [
  // ================= TOPIC 1: CUBE & CUBOID VOLUME (16) =================
  {
    id: 'cc1',
    topic: 'cube_cuboid',
    type: 'mcq',
    prompt: {
      uz: 'Qirrasi 4 cm bo‘lgan kubning hajmini toping.',
      ru: 'Найдите объём куба с ребром 4 cm.',
      en: 'Find the volume of a cube with an edge of 4 cm.',
    },
    options: {
      uz: ['12 cm³', '16 cm³', '64 cm³', '48 cm³'],
      ru: ['12 cm³', '16 cm³', '64 cm³', '48 cm³'],
      en: ['12 cm³', '16 cm³', '64 cm³', '48 cm³'],
    },
    correctOptionIndex: 2,
    explanation: {
      uz: ['Kub hajmi V = a × a × a = 4 × 4 × 4 = 64 cm³.'],
      ru: ['Объём куба V = a × a × a = 4 × 4 × 4 = 64 cm³.'],
      en: ['Cube volume V = a × a × a = 4 × 4 × 4 = 64 cm³.'],
    },
  },
  {
    id: 'cc2',
    topic: 'cube_cuboid',
    type: 'number_unit',
    prompt: {
      uz: 'O‘lchamlari 5 cm, 3 cm va 2 cm bo‘lgan kuboidning hajmini toping.',
      ru: 'Найдите объём прямоугольного параллелепипеда со сторонами 5 cm, 3 cm и 2 cm.',
      en: 'Find the volume of a cuboid with dimensions 5 cm, 3 cm, and 2 cm.',
    },
    expectedValue: 30,
    expectedUnit: 'cm³',
    strictUnit: false,
    explanation: {
      uz: ['V = a × b × c = 5 × 3 × 2 = 30 cm³.'],
      ru: ['V = a × b × c = 5 × 3 × 2 = 30 cm³.'],
      en: ['V = a × b × c = 5 × 3 × 2 = 30 cm³.'],
    },
  },
  {
    id: 'cc3',
    topic: 'cube_cuboid',
    type: 'true_false',
    prompt: {
      uz: 'To‘g‘rimi? Qirrasi 3 cm bo‘lgan kubning hajmi 9 cm³ ga teng.',
      ru: 'Верно ли? Объём куба с ребром 3 cm равен 9 cm³.',
      en: 'True or False? The volume of a cube with edge 3 cm is 9 cm³.',
    },
    options: {
      uz: ["To'g'ri", "Noto'g'ri"],
      ru: ['Верно', 'Неверно'],
      en: ['True', 'False'],
    },
    correctOptionIndex: 1,
    explanation: {
      uz: ["Noto'g'ri! 3 × 3 × 3 = 27 cm³ (3 × 3 = 9 faqat yuzasi)."],
      ru: ['Неверно! 3 × 3 × 3 = 27 cm³ (3 × 3 = 9 — это площадь одной грани).'],
      en: ['False! 3 × 3 × 3 = 27 cm³ (3 × 3 = 9 is only one face area).'],
    },
  },
  {
    id: 'cc4',
    topic: 'cube_cuboid',
    type: 'mcq',
    prompt: {
      uz: 'Qirrasi 10 cm bo‘lgan kubning hajmi nimaga teng?',
      ru: 'Чему равен объём куба с ребром 10 cm?',
      en: 'What is the volume of a cube with a 10 cm edge?',
    },
    options: {
      uz: ['100 cm³', '30 cm³', '1000 cm³', '10 000 cm³'],
      ru: ['100 cm³', '30 cm³', '1000 cm³', '10 000 cm³'],
      en: ['100 cm³', '30 cm³', '1000 cm³', '10 000 cm³'],
    },
    correctOptionIndex: 2,
    explanation: {
      uz: ['V = 10 × 10 × 10 = 1000 cm³ = 1 dm³ = 1 litr.'],
      ru: ['V = 10 × 10 × 10 = 1000 cm³ = 1 dm³ = 1 литр.'],
      en: ['V = 10 × 10 × 10 = 1000 cm³ = 1 dm³ = 1 litre.'],
    },
  },
  {
    id: 'cc5',
    topic: 'cube_cuboid',
    type: 'number_unit',
    prompt: {
      uz: 'Qutining uzunligi 6 cm, eni 4 cm, balandligi 5 cm. Uning ichiga 1 cm³ lik nechta kubik sig‘adi?',
      ru: 'Длина коробки 6 cm, ширина 4 cm, высота 5 cm. Сколько кубиков по 1 cm³ поместится внутри?',
      en: 'A box is 6 cm long, 4 cm wide, and 5 cm high. How many 1 cm³ cubes fit inside?',
    },
    expectedValue: 120,
    expectedUnit: 'cm³',
    strictUnit: false,
    explanation: {
      uz: ['1-qavatda 6 × 4 = 24 kubik, 5 ta qavatda: 24 × 5 = 120 cm³.'],
      ru: ['В 1 слое 6 × 4 = 24 кубика, в 5 слоях: 24 × 5 = 120 cm³.'],
      en: ['Layer 1 has 6 × 4 = 24 cubes, 5 layers give 24 × 5 = 120 cm³.'],
    },
  },
  {
    id: 'cc6',
    topic: 'cube_cuboid',
    type: 'mcq',
    prompt: {
      uz: 'Kubning hajmi 125 cm³ bo‘lsa, uning qirrasi necha cm?',
      ru: 'Если объём куба равен 125 cm³, чему равно его ребро?',
      en: 'If a cube has a volume of 125 cm³, what is its edge length?',
    },
    options: {
      uz: ['4 cm', '5 cm', '25 cm', '15 cm'],
      ru: ['4 cm', '5 cm', '25 cm', '15 cm'],
      en: ['4 cm', '5 cm', '25 cm', '15 cm'],
    },
    correctOptionIndex: 1,
    explanation: {
      uz: ['5 × 5 × 5 = 125, demak qirrasi 5 cm.'],
      ru: ['5 × 5 × 5 = 125, значит ребро равно 5 cm.'],
      en: ['5 × 5 × 5 = 125, so the edge is 5 cm.'],
    },
  },
  {
    id: 'cc7',
    topic: 'cube_cuboid',
    type: 'matching',
    prompt: {
      uz: 'Har bir shakl bilan uning hajmini moslashtiring:',
      ru: 'Сопоставьте каждую фигуру с её объёмом:',
      en: 'Match each shape to its volume:',
    },
    matchPairs: [
      {
        left: { uz: 'Kub: a = 2 cm', ru: 'Куб: a = 2 cm', en: 'Cube: a = 2 cm' },
        right: { uz: '8 cm³', ru: '8 cm³', en: '8 cm³' },
      },
      {
        left: { uz: 'Kuboid: 3×2×2 cm', ru: 'Параллелепипед: 3×2×2 cm', en: 'Cuboid: 3×2×2 cm' },
        right: { uz: '12 cm³', ru: '12 cm³', en: '12 cm³' },
      },
      {
        left: { uz: 'Kub: a = 3 cm', ru: 'Куб: a = 3 cm', en: 'Cube: a = 3 cm' },
        right: { uz: '27 cm³', ru: '27 cm³', en: '27 cm³' },
      },
    ],
    explanation: {
      uz: ['2³ = 8 cm³; 3 × 2 × 2 = 12 cm³; 3³ = 27 cm³.'],
      ru: ['2³ = 8 cm³; 3 × 2 × 2 = 12 cm³; 3³ = 27 cm³.'],
      en: ['2³ = 8 cm³; 3 × 2 × 2 = 12 cm³; 3³ = 27 cm³.'],
    },
  },
  {
    id: 'cc8',
    topic: 'cube_cuboid',
    type: 'mcq',
    prompt: {
      uz: 'Kuboidning asosi yuzasi 20 cm², balandligi 6 cm. Hajmi nechaga teng?',
      ru: 'Площадь основания параллелепипеда 20 cm², высота 6 cm. Найдите объём.',
      en: 'A cuboid has a base area of 20 cm² and height 6 cm. What is its volume?',
    },
    options: {
      uz: ['26 cm³', '120 cm³', '60 cm³', '240 cm³'],
      ru: ['26 cm³', '120 cm³', '60 cm³', '240 cm³'],
      en: ['26 cm³', '120 cm³', '60 cm³', '240 cm³'],
    },
    correctOptionIndex: 1,
    explanation: {
      uz: ['V = S_asos × h = 20 × 6 = 120 cm³.'],
      ru: ['V = S_осн × h = 20 × 6 = 120 cm³.'],
      en: ['V = base area × height = 20 × 6 = 120 cm³.'],
    },
  },
  {
    id: 'cc9',
    topic: 'cube_cuboid',
    type: 'true_false',
    prompt: {
      uz: 'To‘g‘rimi? Agar kubning qirrasini 2 marta oshirsak, hajmi 8 marta ortadi.',
      ru: 'Верно ли? Если ребро куба увеличить в 2 раза, его объём увеличится в 8 раз.',
      en: 'True or False? If you double a cube’s edge, its volume becomes 8 times larger.',
    },
    options: {
      uz: ["To'g'ri", "Noto'g'ri"],
      ru: ['Верно', 'Неверно'],
      en: ['True', 'False'],
    },
    correctOptionIndex: 0,
    explanation: {
      uz: ["To'g'ri! 2 × 2 × 2 = 8 marta ortadi."],
      ru: ['Верно! 2 × 2 × 2 = 8 раз.'],
      en: ['True! 2 × 2 × 2 = 8 times larger.'],
    },
  },
  {
    id: 'cc10',
    topic: 'cube_cuboid',
    type: 'number_unit',
    prompt: {
      uz: 'Kuboidning hajmi 72 cm³, uzunligi 6 cm, eni 4 cm. Balandligini toping (cm da).',
      ru: 'Объём параллелепипеда 72 cm³, длина 6 cm, ширина 4 cm. Найдите высоту (в cm).',
      en: 'A cuboid has volume 72 cm³, length 6 cm, and width 4 cm. Find its height in cm.',
    },
    expectedValue: 3,
    expectedUnit: 'cm',
    strictUnit: true,
    explanation: {
      uz: ['6 × 4 = 24; balandlik = 72 ÷ 24 = 3 cm.'],
      ru: ['6 × 4 = 24; высота = 72 ÷ 24 = 3 cm.'],
      en: ['6 × 4 = 24; height = 72 ÷ 24 = 3 cm.'],
    },
  },
  {
    id: 'cc11',
    topic: 'cube_cuboid',
    type: 'mcq',
    prompt: {
      uz: '1 ta qavatda 12 ta 1 cm³ kubik bor, shunday qavatdan 4 ta ustma-ust qo‘yildi. Jami hajm qancha?',
      ru: 'В одном слое 12 кубиков по 1 cm³, всего 4 таких слоя. Каков общий объём?',
      en: 'One layer has 12 unit cubes (1 cm³ each), and there are 4 layers. What is the total volume?',
    },
    options: {
      uz: ['16 cm³', '48 cm³', '36 cm³', '24 cm³'],
      ru: ['16 cm³', '48 cm³', '36 cm³', '24 cm³'],
      en: ['16 cm³', '48 cm³', '36 cm³', '24 cm³'],
    },
    correctOptionIndex: 1,
    explanation: {
      uz: ['12 × 4 = 48 cm³.'],
      ru: ['12 × 4 = 48 cm³.'],
      en: ['12 × 4 = 48 cm³.'],
    },
  },
  {
    id: 'cc12',
    topic: 'cube_cuboid',
    type: 'mcq',
    prompt: {
      uz: 'Qirrasi 6 cm bo‘lgan kubning hajmini hisoblang.',
      ru: 'Вычислите объём куба с ребром 6 cm.',
      en: 'Calculate the volume of a cube with edge 6 cm.',
    },
    options: {
      uz: ['36 cm³', '18 cm³', '216 cm³', '108 cm³'],
      ru: ['36 cm³', '18 cm³', '216 cm³', '108 cm³'],
      en: ['36 cm³', '18 cm³', '216 cm³', '108 cm³'],
    },
    correctOptionIndex: 2,
    explanation: {
      uz: ['6 × 6 × 6 = 36 × 6 = 216 cm³.'],
      ru: ['6 × 6 × 6 = 36 × 6 = 216 cm³.'],
      en: ['6 × 6 × 6 = 36 × 6 = 216 cm³.'],
    },
  },
  {
    id: 'cc13',
    topic: 'cube_cuboid',
    type: 'word_problem',
    prompt: {
      uz: 'Sardor 1 cm³ li kubiklardan 4 cm × 3 cm × 3 cm o‘lchamli quti yasadi. U nechta kubik ishlatdi?',
      ru: 'Сардор сложил из кубиков по 1 cm³ коробку размером 4 cm × 3 cm × 3 cm. Сколько кубиков он использовал?',
      en: 'Sardor built a 4 cm × 3 cm × 3 cm block using 1 cm³ cubes. How many cubes did he use?',
    },
    options: {
      uz: ['10', '24', '36', '48'],
      ru: ['10', '24', '36', '48'],
      en: ['10', '24', '36', '48'],
    },
    correctOptionIndex: 2,
    explanation: {
      uz: ['4 × 3 × 3 = 36 ta kubik.'],
      ru: ['4 × 3 × 3 = 36 кубиков.'],
      en: ['4 × 3 × 3 = 36 cubes.'],
    },
  },
  {
    id: 'cc14',
    topic: 'cube_cuboid',
    type: 'number_unit',
    prompt: {
      uz: 'O‘lchamlari 8 m, 5 m va 2 m bo‘lgan xonaning hajmi necha m³?',
      ru: 'Чему равен объём комнаты размерами 8 m, 5 m и 2 m (в m³)?',
      en: 'What is the volume of a room measuring 8 m by 5 m by 2 m (in m³)?',
    },
    expectedValue: 80,
    expectedUnit: 'm³',
    strictUnit: true,
    explanation: {
      uz: ['8 × 5 × 2 = 80 m³.'],
      ru: ['8 × 5 × 2 = 80 m³.'],
      en: ['8 × 5 × 2 = 80 m³.'],
    },
  },
  {
    id: 'cc15',
    topic: 'cube_cuboid',
    type: 'mcq',
    prompt: {
      uz: 'Qaysi kuboidning hajmi 24 cm³ ga TENG EMAS?',
      ru: 'У какого параллелепипеда объём НЕ равен 24 cm³?',
      en: 'Which cuboid does NOT have a volume of 24 cm³?',
    },
    options: {
      uz: ['4 × 3 × 2 cm', '6 × 2 × 2 cm', '8 × 3 × 1 cm', '5 × 4 × 2 cm'],
      ru: ['4 × 3 × 2 cm', '6 × 2 × 2 cm', '8 × 3 × 1 cm', '5 × 4 × 2 cm'],
      en: ['4 × 3 × 2 cm', '6 × 2 × 2 cm', '8 × 3 × 1 cm', '5 × 4 × 2 cm'],
    },
    correctOptionIndex: 3,
    explanation: {
      uz: ['5 × 4 × 2 = 40 cm³, qolgan barchasi 24 cm³.'],
      ru: ['5 × 4 × 2 = 40 cm³, все остальные равны 24 cm³.'],
      en: ['5 × 4 × 2 = 40 cm³, all others equal 24 cm³.'],
    },
  },
  {
    id: 'cc16',
    topic: 'cube_cuboid',
    type: 'true_false',
    prompt: {
      uz: 'To‘g‘rimi? Kuboidning hajmini topishda uzunlik, eni va balandligini qo‘shish kerak.',
      ru: 'Верно ли? Чтобы найти объём параллелепипеда, нужно сложить длину, ширину и высоту.',
      en: 'True or False? To find a cuboid’s volume, you add its length, width, and height.',
    },
    options: {
      uz: ["To'g'ri", "Noto'g'ri"],
      ru: ['Верно', 'Неверно'],
      en: ['True', 'False'],
    },
    correctOptionIndex: 1,
    explanation: {
      uz: ["Noto'g'ri! Qo'shish emas, ko'paytirish kerak: V = a × b × c."],
      ru: ['Неверно! Нужно умножать, а не складывать: V = a × b × c.'],
      en: ['False! You must multiply, not add: V = a × b × c.'],
    },
  },

  // ================= TOPIC 2: UNITS OF VOLUME (16) =================
  {
    id: 'un1',
    topic: 'units',
    type: 'mcq',
    prompt: {
      uz: '1 dm³ necha cm³ ga teng?',
      ru: 'Сколько cm³ в 1 dm³?',
      en: 'How many cm³ are in 1 dm³?',
    },
    options: {
      uz: ['10 cm³', '100 cm³', '1000 cm³', '10 000 cm³'],
      ru: ['10 cm³', '100 cm³', '1000 cm³', '10 000 cm³'],
      en: ['10 cm³', '100 cm³', '1000 cm³', '10 000 cm³'],
    },
    correctOptionIndex: 2,
    explanation: {
      uz: ['1 dm = 10 cm, shuning uchun 1 dm³ = 10 × 10 × 10 = 1000 cm³.'],
      ru: ['1 dm = 10 cm, поэтому 1 dm³ = 10 × 10 × 10 = 1000 cm³.'],
      en: ['1 dm = 10 cm, so 1 dm³ = 10 × 10 × 10 = 1000 cm³.'],
    },
  },
  {
    id: 'un2',
    topic: 'units',
    type: 'number_unit',
    prompt: {
      uz: '5 dm³ ni cm³ ga aylantiring.',
      ru: 'Переведите 5 dm³ в cm³.',
      en: 'Convert 5 dm³ to cm³.',
    },
    expectedValue: 5000,
    expectedUnit: 'cm³',
    strictUnit: true,
    explanation: {
      uz: ['5 × 1000 = 5000 cm³.'],
      ru: ['5 × 1000 = 5000 cm³.'],
      en: ['5 × 1000 = 5000 cm³.'],
    },
  },
  {
    id: 'un3',
    topic: 'units',
    type: 'number_unit',
    prompt: {
      uz: '3 m³ necha dm³ ga teng?',
      ru: 'Сколько dm³ в 3 m³?',
      en: 'How many dm³ are in 3 m³?',
    },
    expectedValue: 3000,
    expectedUnit: 'dm³',
    strictUnit: true,
    explanation: {
      uz: ['1 m³ = 1000 dm³, demak 3 m³ = 3000 dm³.'],
      ru: ['1 m³ = 1000 dm³, значит 3 m³ = 3000 dm³.'],
      en: ['1 m³ = 1000 dm³, so 3 m³ = 3000 dm³.'],
    },
  },
  {
    id: 'un4',
    topic: 'units',
    type: 'mcq',
    prompt: {
      uz: '7000 cm³ necha dm³ ga teng?',
      ru: 'Сколько dm³ в 7000 cm³?',
      en: '7000 cm³ equals how many dm³?',
    },
    options: {
      uz: ['700 dm³', '70 dm³', '7 dm³', '0.7 dm³'],
      ru: ['700 dm³', '70 dm³', '7 dm³', '0.7 dm³'],
      en: ['700 dm³', '70 dm³', '7 dm³', '0.7 dm³'],
    },
    correctOptionIndex: 2,
    explanation: {
      uz: ['7000 ÷ 1000 = 7 dm³.'],
      ru: ['7000 ÷ 1000 = 7 dm³.'],
      en: ['7000 ÷ 1000 = 7 dm³.'],
    },
  },
  {
    id: 'un5',
    topic: 'units',
    type: 'true_false',
    prompt: {
      uz: 'To‘g‘rimi? 1 m³ = 100 dm³.',
      ru: 'Верно ли? 1 m³ = 100 dm³.',
      en: 'True or False? 1 m³ = 100 dm³.',
    },
    options: {
      uz: ["To'g'ri", "Noto'g'ri"],
      ru: ['Верно', 'Неверно'],
      en: ['True', 'False'],
    },
    correctOptionIndex: 1,
    explanation: {
      uz: ["Noto'g'ri! 1 m = 10 dm, shuning uchun 1 m³ = 10 × 10 × 10 = 1000 dm³."],
      ru: ['Неверно! 1 m = 10 dm, поэтому 1 m³ = 10 × 10 × 10 = 1000 dm³.'],
      en: ['False! 1 m = 10 dm, so 1 m³ = 10 × 10 × 10 = 1000 dm³.'],
    },
  },
  {
    id: 'un6',
    topic: 'units',
    type: 'number_unit',
    prompt: {
      uz: '4 cm³ necha mm³ ga teng?',
      ru: 'Сколько mm³ в 4 cm³?',
      en: 'How many mm³ are in 4 cm³?',
    },
    expectedValue: 4000,
    expectedUnit: 'mm³',
    strictUnit: true,
    explanation: {
      uz: ['1 cm³ = 1000 mm³, demak 4 × 1000 = 4000 mm³.'],
      ru: ['1 cm³ = 1000 mm³, значит 4 × 1000 = 4000 mm³.'],
      en: ['1 cm³ = 1000 mm³, so 4 × 1000 = 4000 mm³.'],
    },
  },
  {
    id: 'un7',
    topic: 'units',
    type: 'matching',
    prompt: {
      uz: 'Teng hajm birliklarini moslashtiring:',
      ru: 'Сопоставьте равные объёмы:',
      en: 'Match the equal volumes:',
    },
    matchPairs: [
      {
        left: { uz: '2 m³', ru: '2 m³', en: '2 m³' },
        right: { uz: '2000 dm³', ru: '2000 dm³', en: '2000 dm³' },
      },
      {
        left: { uz: '2 dm³', ru: '2 dm³', en: '2 dm³' },
        right: { uz: '2000 cm³', ru: '2000 cm³', en: '2000 cm³' },
      },
      {
        left: { uz: '2 cm³', ru: '2 cm³', en: '2 cm³' },
        right: { uz: '2000 mm³', ru: '2000 mm³', en: '2000 mm³' },
      },
    ],
    explanation: {
      uz: ['Har bir pog‘onada 1000 ga ko‘paytiriladi.'],
      ru: ['На каждой ступеньке умножаем на 1000.'],
      en: ['Each step multiplies by 1000.'],
    },
  },
  {
    id: 'un8',
    topic: 'units',
    type: 'mcq',
    prompt: {
      uz: 'Qaysi hajm eng katta?',
      ru: 'Какой объём самый большой?',
      en: 'Which volume is the largest?',
    },
    options: {
      uz: ['900 cm³', '2 dm³', '1500 mm³', '1200 cm³'],
      ru: ['900 cm³', '2 dm³', '1500 mm³', '1200 cm³'],
      en: ['900 cm³', '2 dm³', '1500 mm³', '1200 cm³'],
    },
    correctOptionIndex: 1,
    explanation: {
      uz: ['2 dm³ = 2000 cm³, bu 1200 cm³ va 900 cm³ dan katta.'],
      ru: ['2 dm³ = 2000 cm³, это больше 1200 cm³ и 900 cm³.'],
      en: ['2 dm³ = 2000 cm³, which is greater than 1200 cm³ and 900 cm³.'],
    },
  },
  {
    id: 'un9',
    topic: 'units',
    type: 'number_unit',
    prompt: {
      uz: '12 000 dm³ necha m³ ga teng?',
      ru: 'Сколько m³ в 12 000 dm³?',
      en: '12,000 dm³ equals how many m³?',
    },
    expectedValue: 12,
    expectedUnit: 'm³',
    strictUnit: true,
    explanation: {
      uz: ['12 000 ÷ 1000 = 12 m³.'],
      ru: ['12 000 ÷ 1000 = 12 m³.'],
      en: ['12,000 ÷ 1000 = 12 m³.'],
    },
  },
  {
    id: 'un10',
    topic: 'units',
    type: 'mcq',
    prompt: {
      uz: '2 dm³ + 500 cm³ necha cm³ ga teng?',
      ru: 'Сколько cm³ получится: 2 dm³ + 500 cm³?',
      en: 'How many cm³ is 2 dm³ + 500 cm³?',
    },
    options: {
      uz: ['502 cm³', '520 cm³', '2500 cm³', '700 cm³'],
      ru: ['502 cm³', '520 cm³', '2500 cm³', '700 cm³'],
      en: ['502 cm³', '520 cm³', '2500 cm³', '700 cm³'],
    },
    correctOptionIndex: 2,
    explanation: {
      uz: ['2 dm³ = 2000 cm³. 2000 + 500 = 2500 cm³.'],
      ru: ['2 dm³ = 2000 cm³. 2000 + 500 = 2500 cm³.'],
      en: ['2 dm³ = 2000 cm³. 2000 + 500 = 2500 cm³.'],
    },
  },
  {
    id: 'un11',
    topic: 'units',
    type: 'word_problem',
    prompt: {
      uz: 'Qutining uzunligi 2 dm, eni 10 cm, balandligi 5 cm. Uning hajmi necha cm³?',
      ru: 'Длина коробки 2 dm, ширина 10 cm, высота 5 cm. Найдите объём в cm³.',
      en: 'A box is 2 dm long, 10 cm wide, and 5 cm high. Find its volume in cm³.',
    },
    options: {
      uz: ['100 cm³', '1000 cm³', '10 000 cm³', '250 cm³'],
      ru: ['100 cm³', '1000 cm³', '10 000 cm³', '250 cm³'],
      en: ['100 cm³', '1000 cm³', '10 000 cm³', '250 cm³'],
    },
    correctOptionIndex: 1,
    explanation: {
      uz: ['2 dm = 20 cm. V = 20 × 10 × 5 = 1000 cm³.'],
      ru: ['2 dm = 20 cm. V = 20 × 10 × 5 = 1000 cm³.'],
      en: ['2 dm = 20 cm. V = 20 × 10 × 5 = 1000 cm³.'],
    },
  },
  {
    id: 'un12',
    topic: 'units',
    type: 'true_false',
    prompt: {
      uz: 'To‘g‘rimi? 1 m³ = 1 000 000 cm³.',
      ru: 'Верно ли? 1 m³ = 1 000 000 cm³.',
      en: 'True or False? 1 m³ = 1,000,000 cm³.',
    },
    options: {
      uz: ["To'g'ri", "Noto'g'ri"],
      ru: ['Верно', 'Неверно'],
      en: ['True', 'False'],
    },
    correctOptionIndex: 0,
    explanation: {
      uz: ["To'g'ri! 1 m = 100 cm, shuning uchun 100 × 100 × 100 = 1 000 000 cm³."],
      ru: ['Верно! 1 m = 100 cm, поэтому 100 × 100 × 100 = 1 000 000 cm³.'],
      en: ['True! 1 m = 100 cm, so 100 × 100 × 100 = 1,000,000 cm³.'],
    },
  },
  {
    id: 'un13',
    topic: 'units',
    type: 'number_unit',
    prompt: {
      uz: '9000 mm³ necha cm³ ga teng?',
      ru: 'Сколько cm³ в 9000 mm³?',
      en: '9000 mm³ equals how many cm³?',
    },
    expectedValue: 9,
    expectedUnit: 'cm³',
    strictUnit: true,
    explanation: {
      uz: ['9000 ÷ 1000 = 9 cm³.'],
      ru: ['9000 ÷ 1000 = 9 cm³.'],
      en: ['9000 ÷ 1000 = 9 cm³.'],
    },
  },
  {
    id: 'un14',
    topic: 'units',
    type: 'mcq',
    prompt: {
      uz: '1 dm³ kubning ichiga necha dona 1 cm³ li kubik joylashadi?',
      ru: 'Сколько кубиков по 1 cm³ поместится в кубе объёмом 1 dm³?',
      en: 'How many 1 cm³ cubes fit inside a 1 dm³ cube?',
    },
    options: {
      uz: ['10', '100', '1000', '10 000'],
      ru: ['10', '100', '1000', '10 000'],
      en: ['10', '100', '1000', '10 000'],
    },
    correctOptionIndex: 2,
    explanation: {
      uz: ['10 × 10 × 10 = 1000 ta kubik.'],
      ru: ['10 × 10 × 10 = 1000 кубиков.'],
      en: ['10 × 10 × 10 = 1000 cubes.'],
    },
  },
  {
    id: 'un15',
    topic: 'units',
    type: 'mcq',
    prompt: {
      uz: 'Qirrasi 1 m bo‘lgan kubning hajmi qaysi javobda to‘g‘ri ko‘rsatilgan?',
      ru: 'Какой ответ показывает объём куба с ребром 1 m?',
      en: 'Which answer shows the volume of a cube with a 1 m edge?',
    },
    options: {
      uz: ['100 dm³', '1000 dm³', '10 dm³', '1000 cm³'],
      ru: ['100 dm³', '1000 dm³', '10 dm³', '1000 cm³'],
      en: ['100 dm³', '1000 dm³', '10 dm³', '1000 cm³'],
    },
    correctOptionIndex: 1,
    explanation: {
      uz: ['1 m³ = 1000 dm³.'],
      ru: ['1 m³ = 1000 dm³.'],
      en: ['1 m³ = 1000 dm³.'],
    },
  },
  {
    id: 'un16',
    topic: 'units',
    type: 'number_unit',
    prompt: {
      uz: '3 m³ + 400 dm³ necha dm³ bo‘ladi?',
      ru: 'Сколько dm³ получится: 3 m³ + 400 dm³?',
      en: 'How many dm³ is 3 m³ + 400 dm³?',
    },
    expectedValue: 3400,
    expectedUnit: 'dm³',
    strictUnit: true,
    explanation: {
      uz: ['3 m³ = 3000 dm³. 3000 + 400 = 3400 dm³.'],
      ru: ['3 m³ = 3000 dm³. 3000 + 400 = 3400 dm³.'],
      en: ['3 m³ = 3000 dm³. 3000 + 400 = 3400 dm³.'],
    },
  },

  // ================= TOPIC 3: CAPACITY (LITRE & MILLILITRE) (16) =================
  {
    id: 'ca1',
    topic: 'capacity',
    type: 'mcq',
    prompt: {
      uz: '1 litr qaysi kubning hajmiga teng?',
      ru: 'Объёму какого куба равен 1 литр?',
      en: '1 litre is equal to the volume of which cube?',
    },
    options: {
      uz: ['Qirrasi 1 cm kub', 'Qirrasi 10 cm kub', 'Qirrasi 1 m kub', 'Qirrasi 5 cm kub'],
      ru: ['Куб с ребром 1 cm', 'Куб с ребром 10 cm', 'Куб с ребром 1 m', 'Куб с ребром 5 cm'],
      en: ['A 1 cm cube', 'A 10 cm cube', 'A 1 m cube', 'A 5 cm cube'],
    },
    correctOptionIndex: 1,
    explanation: {
      uz: ['1 litr = 1 dm³ = 10 cm × 10 cm × 10 cm = 1000 cm³.'],
      ru: ['1 литр = 1 dm³ = 10 cm × 10 cm × 10 cm = 1000 cm³.'],
      en: ['1 litre = 1 dm³ = 10 cm × 10 cm × 10 cm = 1000 cm³.'],
    },
  },
  {
    id: 'ca2',
    topic: 'capacity',
    type: 'true_false',
    prompt: {
      uz: 'To‘g‘rimi? 1 litr = 1 cm³.',
      ru: 'Верно ли? 1 литр = 1 cm³.',
      en: 'True or False? 1 litre = 1 cm³.',
    },
    options: {
      uz: ["To'g'ri", "Noto'g'ri"],
      ru: ['Верно', 'Неверно'],
      en: ['True', 'False'],
    },
    correctOptionIndex: 1,
    explanation: {
      uz: ["Noto'g'ri! 1 ml = 1 cm³, lekin 1 litr = 1000 cm³ (1 dm³)!"],
      ru: ['Неверно! 1 ml = 1 cm³, а 1 литр = 1000 cm³ (1 dm³)!'],
      en: ['False! 1 ml = 1 cm³, while 1 litre = 1000 cm³ (1 dm³)!'],
    },
  },
  {
    id: 'ca3',
    topic: 'capacity',
    type: 'number_unit',
    prompt: {
      uz: '4 litr necha millilitr (ml) ga teng?',
      ru: 'Сколько миллилитров (ml) в 4 литрах?',
      en: 'How many millilitres (ml) are in 4 litres?',
    },
    expectedValue: 4000,
    expectedUnit: 'ml',
    strictUnit: true,
    explanation: {
      uz: ['1 l = 1000 ml, demak 4 × 1000 = 4000 ml.'],
      ru: ['1 l = 1000 ml, значит 4 × 1000 = 4000 ml.'],
      en: ['1 l = 1000 ml, so 4 × 1000 = 4000 ml.'],
    },
  },
  {
    id: 'ca4',
    topic: 'capacity',
    type: 'number_unit',
    prompt: {
      uz: '3500 ml necha litr bo‘ladi? (O‘nli kasr bilan yozing)',
      ru: 'Сколько литров в 3500 ml? (Запишите десятичной дробью)',
      en: '3500 ml equals how many litres?',
    },
    expectedValue: 3.5,
    expectedUnit: 'l',
    strictUnit: false,
    explanation: {
      uz: ['3500 ÷ 1000 = 3.5 litr.'],
      ru: ['3500 ÷ 1000 = 3.5 литра.'],
      en: ['3500 ÷ 1000 = 3.5 litres.'],
    },
  },
  {
    id: 'ca5',
    topic: 'capacity',
    type: 'mcq',
    prompt: {
      uz: '1 m³ suv necha litr bo‘ladi?',
      ru: 'Сколько литров воды в 1 m³?',
      en: 'How many litres of water are in 1 m³?',
    },
    options: {
      uz: ['10 l', '100 l', '1000 l', '10 000 l'],
      ru: ['10 l', '100 l', '1000 l', '10 000 l'],
      en: ['10 l', '100 l', '1000 l', '10 000 l'],
    },
    correctOptionIndex: 2,
    explanation: {
      uz: ['1 m³ = 1000 dm³ = 1000 litr.'],
      ru: ['1 m³ = 1000 dm³ = 1000 литров.'],
      en: ['1 m³ = 1000 dm³ = 1000 litres.'],
    },
  },
  {
    id: 'ca6',
    topic: 'capacity',
    type: 'matching',
    prompt: {
      uz: 'Kundalik narsalarni taxminiy sig‘imi bilan moslashtiring:',
      ru: 'Сопоставьте предметы с их примерной вместимостью:',
      en: 'Match everyday items with their approximate capacity:',
    },
    matchPairs: [
      {
        left: { uz: 'Choy qoshiq', ru: 'Чайная ложка', en: 'Teaspoon' },
        right: { uz: '≈ 5 ml', ru: '≈ 5 ml', en: '≈ 5 ml' },
      },
      {
        left: { uz: 'Bir stakan suv', ru: 'Стакан воды', en: 'Glass of water' },
        right: { uz: '≈ 250 ml', ru: '≈ 250 ml', en: '≈ 250 ml' },
      },
      {
        left: { uz: 'Chelak', ru: 'Ведро', en: 'Bucket' },
        right: { uz: '≈ 10 l', ru: '≈ 10 l', en: '≈ 10 l' },
      },
    ],
    explanation: {
      uz: ['Choy qoshiq ~5 ml, stakan ~200–250 ml, chelak ~10 l.'],
      ru: ['Чайная ложка ~5 ml, стакан ~200–250 ml, ведро ~10 l.'],
      en: ['Teaspoon ~5 ml, glass ~200–250 ml, bucket ~10 l.'],
    },
  },
  {
    id: 'ca7',
    topic: 'capacity',
    type: 'mcq',
    prompt: {
      uz: '250 ml li stakan bilan 2 litrli ko‘zani to‘ldirish uchun necha stakan suv kerak?',
      ru: 'Сколько стаканов по 250 ml нужно, чтобы наполнить кувшин объёмом 2 литра?',
      en: 'How many 250 ml glasses are needed to fill a 2-litre jug?',
    },
    options: {
      uz: ['4', '6', '8', '10'],
      ru: ['4', '6', '8', '10'],
      en: ['4', '6', '8', '10'],
    },
    correctOptionIndex: 2,
    explanation: {
      uz: ['2 l = 2000 ml. 2000 ÷ 250 = 8 stakan.'],
      ru: ['2 l = 2000 ml. 2000 ÷ 250 = 8 стаканов.'],
      en: ['2 l = 2000 ml. 2000 ÷ 250 = 8 glasses.'],
    },
  },
  {
    id: 'ca8',
    topic: 'capacity',
    type: 'number_unit',
    prompt: {
      uz: '6 dm³ sig‘imli idishga necha litr sut sig‘adi?',
      ru: 'Сколько литров молока поместится в бидон объёмом 6 dm³?',
      en: 'How many litres of milk fit in a 6 dm³ container?',
    },
    expectedValue: 6,
    expectedUnit: 'l',
    strictUnit: true,
    explanation: {
      uz: ['1 dm³ = 1 l, demak 6 dm³ = 6 litr.'],
      ru: ['1 dm³ = 1 l, значит 6 dm³ = 6 литров.'],
      en: ['1 dm³ = 1 l, so 6 dm³ = 6 litres.'],
    },
  },
  {
    id: 'ca9',
    topic: 'capacity',
    type: 'true_false',
    prompt: {
      uz: 'To‘g‘rimi? 500 ml = 500 cm³.',
      ru: 'Верно ли? 500 ml = 500 cm³.',
      en: 'True or False? 500 ml = 500 cm³.',
    },
    options: {
      uz: ["To'g'ri", "Noto'g'ri"],
      ru: ['Верно', 'Неверно'],
      en: ['True', 'False'],
    },
    correctOptionIndex: 0,
    explanation: {
      uz: ["To'g'ri! Chunki 1 ml = 1 cm³."],
      ru: ['Верно! Так как 1 ml = 1 cm³.'],
      en: ['True! Because 1 ml = 1 cm³.'],
    },
  },
  {
    id: 'ca10',
    topic: 'capacity',
    type: 'mcq',
    prompt: {
      uz: 'O‘lchamlari 20 cm × 10 cm × 10 cm bo‘lgan idishning sig‘imi necha litr?',
      ru: 'Какова вместимость сосуда размерами 20 cm × 10 cm × 10 cm в литрах?',
      en: 'What is the capacity in litres of a 20 cm × 10 cm × 10 cm container?',
    },
    options: {
      uz: ['2000 l', '20 l', '2 l', '0.2 l'],
      ru: ['2000 l', '20 l', '2 l', '0.2 l'],
      en: ['2000 l', '20 l', '2 l', '0.2 l'],
    },
    correctOptionIndex: 2,
    explanation: {
      uz: ['20 × 10 × 10 = 2000 cm³ = 2000 ÷ 1000 = 2 l.'],
      ru: ['20 × 10 × 10 = 2000 cm³ = 2000 ÷ 1000 = 2 l.'],
      en: ['20 × 10 × 10 = 2000 cm³ = 2000 ÷ 1000 = 2 l.'],
    },
  },
  {
    id: 'ca11',
    topic: 'capacity',
    type: 'number_unit',
    prompt: {
      uz: '2.5 m³ necha litrga teng?',
      ru: 'Сколько литров в 2.5 m³?',
      en: 'How many litres are in 2.5 m³?',
    },
    expectedValue: 2500,
    expectedUnit: 'l',
    strictUnit: true,
    explanation: {
      uz: ['1 m³ = 1000 l. 2.5 × 1000 = 2500 litr.'],
      ru: ['1 m³ = 1000 l. 2.5 × 1000 = 2500 литров.'],
      en: ['1 m³ = 1000 l. 2.5 × 1000 = 2500 litres.'],
    },
  },
  {
    id: 'ca12',
    topic: 'capacity',
    type: 'word_problem',
    prompt: {
      uz: 'Shishada 1.5 l sharbat bor. Aziz 300 ml ichdi. Shishada necha ml sharbat qoldi?',
      ru: 'В бутылке 1.5 l сока. Азиз выпил 300 ml. Сколько ml сока осталось?',
      en: 'A bottle has 1.5 l of juice. Aziz drank 300 ml. How many ml of juice are left?',
    },
    options: {
      uz: ['1200 ml', '120 ml', '1800 ml', '700 ml'],
      ru: ['1200 ml', '120 ml', '1800 ml', '700 ml'],
      en: ['1200 ml', '120 ml', '1800 ml', '700 ml'],
    },
    correctOptionIndex: 0,
    explanation: {
      uz: ['1.5 l = 1500 ml. 1500 − 300 = 1200 ml.'],
      ru: ['1.5 l = 1500 ml. 1500 − 300 = 1200 ml.'],
      en: ['1.5 l = 1500 ml. 1500 − 300 = 1200 ml.'],
    },
  },
  {
    id: 'ca13',
    topic: 'capacity',
    type: 'mcq',
    prompt: {
      uz: '1 l qutidagi sharbatni 200 ml li stakanlarga quysak, nechta stakan to‘ladi?',
      ru: 'Сколько стаканов по 200 ml можно наполнить из пакета сока 1 литр?',
      en: 'How many 200 ml glasses can be filled from a 1-litre juice carton?',
    },
    options: {
      uz: ['4', '5', '10', '20'],
      ru: ['4', '5', '10', '20'],
      en: ['4', '5', '10', '20'],
    },
    correctOptionIndex: 1,
    explanation: {
      uz: ['1000 ml ÷ 200 ml = 5 stakan.'],
      ru: ['1000 ml ÷ 200 ml = 5 стаканов.'],
      en: ['1000 ml ÷ 200 ml = 5 glasses.'],
    },
  },
  {
    id: 'ca14',
    topic: 'capacity',
    type: 'mcq',
    prompt: {
      uz: 'Qaysi tenglik NOTO‘G‘RI?',
      ru: 'Какое равенство НЕВЕРНО?',
      en: 'Which equality is INCORRECT?',
    },
    options: {
      uz: ['1 l = 1 dm³', '1 ml = 1 cm³', '1 m³ = 1000 l', '1 l = 100 ml'],
      ru: ['1 l = 1 dm³', '1 ml = 1 cm³', '1 m³ = 1000 l', '1 l = 100 ml'],
      en: ['1 l = 1 dm³', '1 ml = 1 cm³', '1 m³ = 1000 l', '1 l = 100 ml'],
    },
    correctOptionIndex: 3,
    explanation: {
      uz: ["1 l = 100 ml noto'g'ri! To'g'risi: 1 l = 1000 ml."],
      ru: ['1 l = 100 ml неверно! Правильно: 1 l = 1000 ml.'],
      en: ['1 l = 100 ml is wrong! 1 l = 1000 ml.'],
    },
  },
  {
    id: 'ca15',
    topic: 'capacity',
    type: 'number_unit',
    prompt: {
      uz: '30 cm × 20 cm × 10 cm o‘lchamli quti necha litr sig‘imga ega?',
      ru: 'Какова вместимость коробки 30 cm × 20 cm × 10 cm в литрах?',
      en: 'What is the capacity in litres of a 30 cm × 20 cm × 10 cm box?',
    },
    expectedValue: 6,
    expectedUnit: 'l',
    strictUnit: false,
    explanation: {
      uz: ['30 × 20 × 10 = 6000 cm³ = 6 litr.'],
      ru: ['30 × 20 × 10 = 6000 cm³ = 6 литров.'],
      en: ['30 × 20 × 10 = 6000 cm³ = 6 litres.'],
    },
  },
  {
    id: 'ca16',
    topic: 'capacity',
    type: 'word_problem',
    prompt: {
      uz: 'Vanna o‘rtacha 180 l suv oladi. 10 litrli chelak bilan to‘ldirish uchun necha chelak kerak?',
      ru: 'Ванна вмещает 180 l воды. Сколько вёдер по 10 л нужно, чтобы её наполнить?',
      en: 'A bathtub holds 180 l of water. How many 10-litre buckets are needed to fill it?',
    },
    options: {
      uz: ['18', '180', '8', '10'],
      ru: ['18', '180', '8', '10'],
      en: ['18', '180', '8', '10'],
    },
    correctOptionIndex: 0,
    explanation: {
      uz: ['180 ÷ 10 = 18 chelak.'],
      ru: ['180 ÷ 10 = 18 вёдер.'],
      en: ['180 ÷ 10 = 18 buckets.'],
    },
  },

  // ================= TOPIC 4: WATER-FILLING WORD PROBLEMS (16) =================
  {
    id: 'wp1',
    topic: 'water_problems',
    type: 'word_problem',
    prompt: {
      uz: 'Akvarium 50 cm × 20 cm × 40 cm. Unga 30 cm balandlikkacha suv quyildi. Necha litr suv quyilgan?',
      ru: 'Аквариум 50 cm × 20 cm × 40 cm. Воду налили до высоты 30 cm. Сколько литров воды налили?',
      en: 'An aquarium is 50 cm × 20 cm × 40 cm. Water is filled up to 30 cm. How many litres of water are in it?',
    },
    options: {
      uz: ['40 l', '30 l', '300 l', '20 l'],
      ru: ['40 l', '30 l', '300 l', '20 l'],
      en: ['40 l', '30 l', '300 l', '20 l'],
    },
    correctOptionIndex: 1,
    explanation: {
      uz: ['Suv balandligi 30 cm: 50 × 20 × 30 = 30 000 cm³ = 30 litr.'],
      ru: ['Высота воды 30 cm: 50 × 20 × 30 = 30 000 cm³ = 30 литров.'],
      en: ['Water height is 30 cm: 50 × 20 × 30 = 30,000 cm³ = 30 litres.'],
    },
  },
  {
    id: 'wp2',
    topic: 'water_problems',
    type: 'number_unit',
    prompt: {
      uz: 'Hovuz 4 m × 3 m × 2 m. Uni to‘ldirish uchun necha litr suv kerak?',
      ru: 'Бассейн 4 m × 3 m × 2 m. Сколько литров воды нужно, чтобы его наполнить?',
      en: 'A pool is 4 m × 3 m × 2 m. How many litres of water fill it?',
    },
    expectedValue: 24000,
    expectedUnit: 'l',
    strictUnit: false,
    explanation: {
      uz: ['V = 4 × 3 × 2 = 24 m³ = 24 000 litr.'],
      ru: ['V = 4 × 3 × 2 = 24 m³ = 24 000 литров.'],
      en: ['V = 4 × 3 × 2 = 24 m³ = 24,000 litres.'],
    },
  },
  {
    id: 'wp3',
    topic: 'water_problems',
    type: 'mcq',
    prompt: {
      uz: '12 000 litrli suv idishini nasos daqiqasiga 400 litr tezlikda to‘ldiradi. Idish necha daqiqada to‘ladi?',
      ru: 'Насос подаёт 400 литров в минуту. За сколько минут он наполнит бак объёмом 12 000 литров?',
      en: 'A pump fills at 400 l/min. How many minutes to fill a 12,000-litre tank?',
    },
    options: {
      uz: ['20 daqiqa', '30 daqiqa', '40 daqiqa', '300 daqiqa'],
      ru: ['20 минут', '30 минут', '40 минут', '300 минут'],
      en: ['20 minutes', '30 minutes', '40 minutes', '300 minutes'],
    },
    correctOptionIndex: 1,
    explanation: {
      uz: ['Vaqt = 12 000 ÷ 400 = 30 daqiqa.'],
      ru: ['Время = 12 000 ÷ 400 = 30 минут.'],
      en: ['Time = 12,000 ÷ 400 = 30 minutes.'],
    },
  },
  {
    id: 'wp4',
    topic: 'water_problems',
    type: 'number_unit',
    prompt: {
      uz: 'Uzunligi 40 cm, eni 25 cm bo‘lgan akvariumga 15 litr suv quyildi. Suv sathi necha cm ga ko‘tariladi?',
      ru: 'В аквариум длиной 40 cm и шириной 25 cm налили 15 литров воды. На сколько cm поднимется вода?',
      en: '15 litres of water are poured into an aquarium 40 cm long and 25 cm wide. How high is the water in cm?',
    },
    expectedValue: 15,
    expectedUnit: 'cm',
    strictUnit: true,
    explanation: {
      uz: ['15 l = 15 000 cm³. Asos = 40 × 25 = 1000 cm². Balandlik = 15 000 ÷ 1000 = 15 cm.'],
      ru: ['15 l = 15 000 cm³. Основание = 40 × 25 = 1000 cm². Высота = 15 000 ÷ 1000 = 15 cm.'],
      en: ['15 l = 15,000 cm³. Base = 40 × 25 = 1000 cm². Height = 15,000 ÷ 1000 = 15 cm.'],
    },
  },
  {
    id: 'wp5',
    topic: 'water_problems',
    type: 'word_problem',
    prompt: {
      uz: '60 litrli akvariumni 5 litrli chelaklar bilan to‘ldirish uchun nechta chelak kerak?',
      ru: 'Сколько вёдер по 5 литров нужно, чтобы наполнить аквариум на 60 литров?',
      en: 'How many 5-litre buckets are needed to fill a 60-litre aquarium?',
    },
    options: {
      uz: ['10', '12', '15', '300'],
      ru: ['10', '12', '15', '300'],
      en: ['10', '12', '15', '300'],
    },
    correctOptionIndex: 1,
    explanation: {
      uz: ['60 ÷ 5 = 12 chelak.'],
      ru: ['60 ÷ 5 = 12 вёдер.'],
      en: ['60 ÷ 5 = 12 buckets.'],
    },
  },
  {
    id: 'wp6',
    topic: 'water_problems',
    type: 'true_false',
    prompt: {
      uz: 'To‘g‘rimi? Idish yarim to‘la bo‘lsa, suv hajmini topish uchun suv balandligidan foydalanish kerak.',
      ru: 'Верно ли? Если аквариум заполнен наполовину, для объёма воды берут высоту воды, а не высоту стекла.',
      en: 'True or False? If a tank is half full, use the water height rather than the tank height to find the water volume.',
    },
    options: {
      uz: ["To'g'ri", "Noto'g'ri"],
      ru: ['Верно', 'Неверно'],
      en: ['True', 'False'],
    },
    correctOptionIndex: 0,
    explanation: {
      uz: ["To'g'ri! Suv egallagan qismning balandligini ko'paytirish kerak."],
      ru: ['Верно! Умножают на высоту столба воды.'],
      en: ['True! Multiply by the height of the water itself.'],
    },
  },
  {
    id: 'wp7',
    topic: 'water_problems',
    type: 'mcq',
    prompt: {
      uz: 'Bog‘dagi 1000 litrli bakdan oila kuniga 200 litr suv ishlatadi. Suv necha kunga yetadi?',
      ru: 'В садовом баке 1000 л воды. Семья тратит 200 л в день. На сколько дней хватит воды?',
      en: 'A 1000-litre garden tank supplies 200 litres per day. How many days will it last?',
    },
    options: {
      uz: ['4 kun', '5 kun', '6 kun', '10 kun'],
      ru: ['4 дня', '5 дней', '6 дней', '10 дней'],
      en: ['4 days', '5 days', '6 days', '10 days'],
    },
    correctOptionIndex: 1,
    explanation: {
      uz: ['1000 ÷ 200 = 5 kun.'],
      ru: ['1000 ÷ 200 = 5 дней.'],
      en: ['1000 ÷ 200 = 5 days.'],
    },
  },
  {
    id: 'wp8',
    topic: 'water_problems',
    type: 'number_unit',
    prompt: {
      uz: 'Qirrasi 20 cm bo‘lgan kub shaklidagi idish to‘la suv bilan to‘ldirildi. Unda necha litr suv bor?',
      ru: 'Кубический сосуд с ребром 20 cm полностью заполнили водой. Сколько в нём литров воды?',
      en: 'A cubic tank with 20 cm edges is completely filled with water. How many litres does it hold?',
    },
    expectedValue: 8,
    expectedUnit: 'l',
    strictUnit: false,
    explanation: {
      uz: ['20 × 20 × 20 = 8000 cm³ = 8 litr.'],
      ru: ['20 × 20 × 20 = 8000 cm³ = 8 литров.'],
      en: ['20 × 20 × 20 = 8000 cm³ = 8 litres.'],
    },
  },
  {
    id: 'wp9',
    topic: 'water_problems',
    type: 'word_problem',
    prompt: {
      uz: '5 m × 4 m × 2 m hovuzga suv faqat 1 m balandlikda quyilgan. Hovuzda necha m³ suv bor?',
      ru: 'В бассейн 5 m × 4 m × 2 m налили воду до уровня 1 m. Сколько m³ воды в бассейне?',
      en: 'A 5 m × 4 m × 2 m pool has water up to 1 m deep. How many m³ of water are in the pool?',
    },
    options: {
      uz: ['40 m³', '20 m³', '10 m³', '200 m³'],
      ru: ['40 m³', '20 m³', '10 m³', '200 m³'],
      en: ['40 m³', '20 m³', '10 m³', '200 m³'],
    },
    correctOptionIndex: 1,
    explanation: {
      uz: ['5 × 4 × 1 = 20 m³.'],
      ru: ['5 × 4 × 1 = 20 m³.'],
      en: ['5 × 4 × 1 = 20 m³.'],
    },
  },
  {
    id: 'wp10',
    topic: 'water_problems',
    type: 'matching',
    prompt: {
      uz: 'Masalalar va ularning yechimlarini moslashtiring:',
      ru: 'Сопоставьте задачи с их ответами:',
      en: 'Match each problem with its answer:',
    },
    matchPairs: [
      {
        left: { uz: '10×10×10 cm idish', ru: 'Сосуд 10×10×10 cm', en: '10×10×10 cm tank' },
        right: { uz: '1 litr', ru: '1 литр', en: '1 litre' },
      },
      {
        left: { uz: '100 l ÷ 5 l chelak', ru: '100 l ÷ ведро 5 l', en: '100 l ÷ 5 l bucket' },
        right: { uz: '20 chelak', ru: '20 вёдер', en: '20 buckets' },
      },
      {
        left: { uz: '600 l ÷ 60 l/min', ru: '600 l ÷ 60 l/мин', en: '600 l ÷ 60 l/min' },
        right: { uz: '10 daqiqa', ru: '10 минут', en: '10 minutes' },
      },
    ],
    explanation: {
      uz: ['1000 cm³ = 1 l; 100 ÷ 5 = 20; 600 ÷ 60 = 10 daqiqa.'],
      ru: ['1000 cm³ = 1 l; 100 ÷ 5 = 20; 600 ÷ 60 = 10 минут.'],
      en: ['1000 cm³ = 1 l; 100 ÷ 5 = 20; 600 ÷ 60 = 10 minutes.'],
    },
  },
  {
    id: 'wp11',
    topic: 'water_problems',
    type: 'number_unit',
    prompt: {
      uz: 'O‘lchamlari 10 dm × 5 dm × 4 dm bo‘lgan bakda necha litr suv bor?',
      ru: 'Сколько литров воды в баке размерами 10 dm × 5 dm × 4 dm?',
      en: 'How many litres of water fit in a 10 dm × 5 dm × 4 dm tank?',
    },
    expectedValue: 200,
    expectedUnit: 'l',
    strictUnit: false,
    explanation: {
      uz: ['10 × 5 × 4 = 200 dm³ = 200 litr.'],
      ru: ['10 × 5 × 4 = 200 dm³ = 200 литров.'],
      en: ['10 × 5 × 4 = 200 dm³ = 200 litres.'],
    },
  },
  {
    id: 'wp12',
    topic: 'water_problems',
    type: 'word_problem',
    prompt: {
      uz: '40 cm × 30 cm × 30 cm o‘lchamli qutiga tomoni 10 cm li nechta kubik quti sig‘adi?',
      ru: 'Сколько кубических коробок с ребром 10 cm поместится в ящик 40 cm × 30 cm × 30 cm?',
      en: 'How many 10 cm cube boxes fit inside a 40 cm × 30 cm × 30 cm carton?',
    },
    options: {
      uz: ['12', '36', '40', '360'],
      ru: ['12', '36', '40', '360'],
      en: ['12', '36', '40', '360'],
    },
    correctOptionIndex: 1,
    explanation: {
      uz: ['Bo‘yiga 4 ta, eniga 3 ta, balandligiga 3 ta: 4 × 3 × 3 = 36 ta.'],
      ru: ['В длину 4, в ширину 3, в высоту 3: 4 × 3 × 3 = 36 штук.'],
      en: ['4 along length × 3 along width × 3 high = 36 boxes.'],
    },
  },
  {
    id: 'wp13',
    topic: 'water_problems',
    type: 'mcq',
    prompt: {
      uz: '12 l suv bor akvariumga yana 8000 cm³ suv quyildi. Endi akvariumda necha litr suv bor?',
      ru: 'В аквариуме было 12 l воды. Долили ещё 8000 cm³ воды. Сколько литров воды стало?',
      en: 'An aquarium has 12 l of water, and 8000 cm³ more is poured in. How many litres are there now?',
    },
    options: {
      uz: ['20 l', '92 l', '8012 l', '12.8 l'],
      ru: ['20 l', '92 l', '8012 l', '12.8 l'],
      en: ['20 l', '92 l', '8012 l', '12.8 l'],
    },
    correctOptionIndex: 0,
    explanation: {
      uz: ['8000 cm³ = 8 l. 12 + 8 = 20 litr.'],
      ru: ['8000 cm³ = 8 l. 12 + 8 = 20 литров.'],
      en: ['8000 cm³ = 8 l. 12 + 8 = 20 litres.'],
    },
  },
  {
    id: 'wp14',
    topic: 'water_problems',
    type: 'number_unit',
    prompt: {
      uz: 'Kran daqiqasiga 15 litr suv beradi. 120 litrli bochka necha daqiqada to‘ladi?',
      ru: 'Из крана течёт 15 литров в минуту. За сколько минут наполнится бочка на 120 литров?',
      en: 'A tap flows at 15 litres per minute. How many minutes to fill a 120-litre barrel?',
    },
    expectedValue: 8,
    expectedUnit: 'min',
    strictUnit: false,
    explanation: {
      uz: ['120 ÷ 15 = 8 daqiqa.'],
      ru: ['120 ÷ 15 = 8 минут.'],
      en: ['120 ÷ 15 = 8 minutes.'],
    },
  },
  {
    id: 'wp15',
    topic: 'water_problems',
    type: 'true_false',
    prompt: {
      uz: 'To‘g‘rimi? 2 m × 1 m × 1 m hajmli idishga 2000 dona 1 litrli shisha suv ketadi.',
      ru: 'Верно ли? В резервуар 2 m × 1 m × 1 m поместится 2000 бутылок воды по 1 литру.',
      en: 'True or False? A 2 m × 1 m × 1 m tank holds 2000 one-litre bottles of water.',
    },
    options: {
      uz: ["To'g'ri", "Noto'g'ri"],
      ru: ['Верно', 'Неверно'],
      en: ['True', 'False'],
    },
    correctOptionIndex: 0,
    explanation: {
      uz: ["To'g'ri! 2 × 1 × 1 = 2 m³ = 2000 litr."],
      ru: ['Верно! 2 × 1 × 1 = 2 m³ = 2000 литров.'],
      en: ['True! 2 × 1 × 1 = 2 m³ = 2000 litres.'],
    },
  },
  {
    id: 'wp16',
    topic: 'water_problems',
    type: 'word_problem',
    prompt: {
      uz: 'Tomchilab turgan jo‘mrakdan soatiga 250 ml suv isrof bo‘ladi. 8 soatda necha litr suv bekorga ketadi?',
      ru: 'Из подтекающего крана вытекает 250 ml воды в час. Сколько литров воды потеряется за 8 часов?',
      en: 'A dripping tap wastes 250 ml of water per hour. How many litres are wasted in 8 hours?',
    },
    options: {
      uz: ['2 litr', '20 litr', '200 litr', '1 litr'],
      ru: ['2 литра', '20 литров', '200 литров', '1 литр'],
      en: ['2 litres', '20 litres', '200 litres', '1 litre'],
    },
    correctOptionIndex: 0,
    explanation: {
      uz: ['250 × 8 = 2000 ml = 2 litr! Shuning uchun jo‘mrakni mahkam yoping!'],
      ru: ['250 × 8 = 2000 ml = 2 литра! Поэтому закрывайте кран плотно!'],
      en: ['250 × 8 = 2000 ml = 2 litres! Always turn taps off tightly!'],
    },
  },
];

export function drawBalancedTestQuestions(): TestQuestion[] {
  const topics: TopicId[] = ['cube_cuboid', 'units', 'capacity', 'water_problems'];
  const selected: TestQuestion[] = [];
  for (const t of topics) {
    const pool = TEST_BANK.filter((q) => q.topic === t);
    const shuffled = [...pool].sort(() => Math.random() - 0.5);
    selected.push(...shuffled.slice(0, 5));
  }
  return selected.sort(() => Math.random() - 0.5);
}

export function getUzbekGrade(percent: number): 2 | 3 | 4 | 5 {
  if (percent >= 86) return 5;
  if (percent >= 71) return 4;
  if (percent >= 56) return 3;
  return 2;
}
