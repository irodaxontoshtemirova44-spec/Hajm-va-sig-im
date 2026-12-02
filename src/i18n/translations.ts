import { BadgeId, Language, TopicId } from '../types';

export interface DailyTeaser {
  id: string;
  question: Record<Language, string>;
  options: Record<Language, string[]>;
  correctIndex: number;
  explanation: Record<Language, string>;
}

export const DAILY_TEASERS: DailyTeaser[] = [
  {
    id: 'dt1',
    question: {
      uz: 'Qirrasi 1 dm bo‘lgan kubni yasash uchun nechta 1 cm³ kubik kerak?',
      ru: 'Сколько кубиков по 1 cm³ нужно, чтобы сложить куб с ребром 1 dm?',
      en: 'How many 1 cm cubes make a 1 dm cube?',
    },
    options: {
      uz: ['10 ta', '100 ta', '1000 ta'],
      ru: ['10 штук', '100 штук', '1000 штук'],
      en: ['10 cubes', '100 cubes', '1000 cubes'],
    },
    correctIndex: 2,
    explanation: {
      uz: '1 dm = 10 cm, shuning uchun 10 × 10 × 10 = 1000 ta kubik kerak!',
      ru: '1 dm = 10 cm, поэтому нужно 10 × 10 × 10 = 1000 кубиков!',
      en: '1 dm = 10 cm, so 10 × 10 × 10 = 1000 cubes!',
    },
  },
  {
    id: 'dt2',
    question: {
      uz: '1 litr suv qaysi idishni to‘ldiradi?',
      ru: 'Какой куб полностью заполнит 1 литр воды?',
      en: 'Which cube holds exactly 1 litre of water?',
    },
    options: {
      uz: ['1 cm × 1 cm × 1 cm', '10 cm × 10 cm × 10 cm', '1 m × 1 m × 1 m'],
      ru: ['1 cm × 1 cm × 1 cm', '10 cm × 10 cm × 10 cm', '1 m × 1 m × 1 m'],
      en: ['1 cm × 1 cm × 1 cm', '10 cm × 10 cm × 10 cm', '1 m × 1 m × 1 m'],
    },
    correctIndex: 1,
    explanation: {
      uz: '1 litr = 1 dm³ = 1000 cm³, ya’ni qirrasi 10 cm bo‘lgan kub!',
      ru: '1 литр = 1 dm³ = 1000 cm³, то есть куб со стороной 10 cm!',
      en: '1 litre = 1 dm³ = 1000 cm³, a cube with 10 cm edges!',
    },
  },
  {
    id: 'dt3',
    question: {
      uz: 'Agar kubning qirrasi 2 marta uzaysa, uning hajmi necha marta ortadi?',
      ru: 'Если ребро куба увеличить в 2 раза, во сколько раз вырастет его объём?',
      en: 'If a cube’s edge is doubled, how many times bigger is its volume?',
    },
    options: {
      uz: ['2 marta', '4 marta', '8 marta'],
      ru: ['в 2 раза', 'в 4 раза', 'в 8 раз'],
      en: ['2 times', '4 times', '8 times'],
    },
    correctIndex: 2,
    explanation: {
      uz: '2 × 2 × 2 = 8 marta! Uch o‘lcham ham 2 marta ortadi.',
      ru: '2 × 2 × 2 = 8 раз! Все три измерения растут вдвое.',
      en: '2 × 2 × 2 = 8 times! All three dimensions double.',
    },
  },
];

export const WATER_FACTS: Record<Language, string[]> = {
  uz: [
    "Tomchilab turgan jo‘mrak bir kunda 10–15 litr toza suvni isrof qilishi mumkin — uni mahkam yoping!",
    "Tish yuvayotganda jo‘mrakni yopib qo‘ysangiz, har safar taxminan 6 litr suv tejaysiz.",
    "1 kub metr (1 m³) suv — bu 1000 litr, ya’ni 100 ta katta chelak suv degani!",
    "Bitta 1 ml tomchi suv — bu 1 cm³ kubik hajmiga teng (~20 tomchi).",
  ],
  ru: [
    'Подтекающий кран может потерять 10–15 литров чистой воды в день — закрывайте его плотно!',
    'Если выключать кран во время чистки зубов, каждый раз экономится около 6 литров воды.',
    '1 кубический метр (1 m³) воды — это 1000 литров, или целых 100 вёдер воды!',
    'Один миллилитр (1 ml) равен объёму кубика 1 cm³ (примерно 20 капель).',
  ],
  en: [
    'A dripping tap can waste 10–15 litres of clean water every day — close taps tightly!',
    'Turning off the tap while brushing your teeth saves about 6 litres of water each time.',
    'One cubic metre (1 m³) equals 1000 litres — that is 100 full 10-litre buckets!',
    'One millilitre (1 ml) has the exact volume of a 1 cm³ cube (about 20 water drops).',
  ],
};

export const GROWTH_MESSAGES: Record<Language, string[]> = {
  uz: [
    "Xato qilish — o'rganishning bir qismi! Qayta urinib ko'ring!",
    "Ajoyib harakat! Har bir urinish miyangizni kuchaytiradi.",
    "Qadam-baqadam yechsak, hammasi osonlashadi!",
  ],
  ru: [
    'Ошибки помогают учиться! Попробуйте ещё раз — у вас получится!',
    'Отличное старание! Каждая попытка тренирует ваш ум.',
    'Если решать шаг за шагом, всё станет понятным!',
  ],
  en: [
    'Mistakes help our brains grow! Try again — you have got this!',
    'Great effort! Every step brings you closer to mastery.',
    'Break it down step by step and it becomes clear!',
  ],
};

export const BADGE_META: Record<
  BadgeId,
  { icon: string; title: Record<Language, string>; desc: Record<Language, string> }
> = {
  cube_master: {
    icon: '🧱',
    title: {
      uz: 'Kub ustasi',
      ru: 'Мастер кубов',
      en: 'Cube Master',
    },
    desc: {
      uz: '1–2-darslarni tugating yoki Kub ustasi o‘yinida 3 ta shakl yasang',
      ru: 'Пройдите уроки 1–2 или соберите 3 фигуры в игре «Строитель кубов»',
      en: 'Complete Lessons 1–2 or build 3 shapes in Cube Builder',
    },
  },
  aquarium_keeper: {
    icon: '🐠',
    title: {
      uz: 'Akvarium posboni',
      ru: 'Хранитель аквариума',
      en: 'Aquarium Keeper',
    },
    desc: {
      uz: 'Akvariumni to‘ldiring o‘yinini muvaffaqiyatli yakunlang',
      ru: 'Успешно завершите игру «Наполни аквариум»',
      en: 'Complete the Fill the Aquarium game',
    },
  },
  unit_wizard: {
    icon: '🪄',
    title: {
      uz: 'Birliklar sehrgari',
      ru: 'Волшебник единиц',
      en: 'Unit Wizard',
    },
    desc: {
      uz: 'Tezkor birliklar poygasida kamida 5 ball to‘plang',
      ru: 'Наберите 5+ очков в «Гонке единиц»',
      en: 'Score 5+ in Unit Converter Race',
    },
  },
  volume_detective: {
    icon: '🔍',
    title: {
      uz: 'Hajm izquvari',
      ru: 'Детектив объёма',
      en: 'Volume Detective',
    },
    desc: {
      uz: 'Hajm izquvari o‘yinida 3 ta xatoni toping',
      ru: 'Найдите 3 ошибки в игре «Детектив объёма»',
      en: 'Spot 3 bugs in Volume Detective',
    },
  },
  no_hints_hero: {
    icon: '🦸',
    title: {
      uz: 'Maslahatsiz qahramon',
      ru: 'Герой без подсказок',
      en: 'No Hints Hero',
    },
    desc: {
      uz: 'Mashq bo‘limida maslahatsiz 5 ta masala yeching',
      ru: 'Решите 5 задач на практике без подсказок',
      en: 'Solve 5 practice problems without using hints',
    },
  },
  case_explorer: {
    icon: '🧩',
    title: {
      uz: 'Hayotiy masala bilimdoni',
      ru: 'Знаток жизненных задач',
      en: 'Case Explorer',
    },
    desc: {
      uz: 'Kamida 2 ta hayotiy vaziyat (keys)ni yakunlang',
      ru: 'Пройдите не менее 2 реальных кейсов',
      en: 'Complete at least 2 real-life case studies',
    },
  },
  test_champion: {
    icon: '🏆',
    title: {
      uz: 'Test chempioni',
      ru: 'Чемпион теста',
      en: 'Test Champion',
    },
    desc: {
      uz: 'Yakuniy testdan «5 — A’lo» (86%+) oling',
      ru: 'Получите оценку «5» (86%+) в итоговом тесте',
      en: 'Score 86%+ (Grade 5) on the Final Test',
    },
  },
};

export const TOPIC_LABELS: Record<TopicId, Record<Language, string>> = {
  cube_cuboid: {
    uz: 'Kub va kuboid hajmi',
    ru: 'Объём куба и параллелепипеда',
    en: 'Cube & Cuboid Volume',
  },
  units: {
    uz: 'Hajm birliklari',
    ru: 'Единицы объёма',
    en: 'Units of Volume',
  },
  capacity: {
    uz: "Sig'im (litr va ml)",
    ru: 'Вместимость (л и мл)',
    en: 'Capacity (Litre & ml)',
  },
  water_problems: {
    uz: 'Suv quyish masalalari',
    ru: 'Задачи на наполнение водой',
    en: 'Water-Filling Problems',
  },
};

export const UI_TEXT = {
  appName: {
    uz: 'Tomchi Matematika',
    ru: 'Капелька Математика',
    en: 'Droppy Math',
  },
  appSubtitle: {
    uz: "5-sinf · Hajm va sig'im sarguzashti",
    ru: '5 класс · Путешествие в мир объёма и вместимости',
    en: 'Grade 5 · Volume & Capacity Adventure',
  },
  mascotName: {
    uz: 'Tomchi',
    ru: 'Капелька',
    en: 'Droppy',
  },
  startWelcome: {
    uz: "Salom! Men Tomchiman — suv dunyosining matematika do‘stiman!",
    ru: 'Привет! Я Капелька — твой водный друг по математике!',
    en: "Hi! I'm Droppy — your water-world math buddy!",
  },
  startDesc: {
    uz: "Kub, to'g'ri burchakli parallelepiped (kuboid) hajmi, kub santimetr, kub detsimetr, litr va millilitr sirlarini birga o'rganamiz!",
    ru: 'Вместе изучим объём куба и прямоугольного параллелепипеда, кубический сантиметр, кубический дециметр, литр и миллилитр!',
    en: 'Let us explore volume of a cube and cuboid (rectangular prism), cubic centimetre, cubic decimetre, litre, and millilitre together!',
  },
  firstNameLabel: {
    uz: 'Ismingiz (2–20 harf) *',
    ru: 'Ваше имя (2–20 букв) *',
    en: 'First name (2–20 letters) *',
  },
  firstNamePlaceholder: {
    uz: 'Masalan: Jasur',
    ru: 'Например: Тимур',
    en: 'e.g. Jasur',
  },
  classLabel: {
    uz: 'Sinfingiz (ixtiyoriy)',
    ru: 'Класс (необязательно)',
    en: 'Class (optional)',
  },
  classPlaceholder: {
    uz: 'Masalan: 5-B',
    ru: 'Например: 5-Б',
    en: 'e.g. 5-B',
  },
  nameError: {
    uz: 'Iltimos, kamida 2 ta harfdan iborat ismingizni kiriting (20 tagacha).',
    ru: 'Пожалуйста, введите имя длиной от 2 до 20 символов.',
    en: 'Please enter a name between 2 and 20 characters.',
  },
  startBtn: {
    uz: 'Boshlash',
    ru: 'Начать',
    en: 'Start',
  },
  continueAs: {
    uz: 'Davom etish:',
    ru: 'Продолжить как:',
    en: 'Continue as:',
  },
  newStudentBtn: {
    uz: "Yangi o'quvchi",
    ru: 'Новый ученик',
    en: 'New student',
  },
  backToMap: {
    uz: 'Xarita',
    ru: 'Карта',
    en: 'Map',
  },
  overallProgress: {
    uz: 'Umumiy natija',
    ru: 'Общий прогресс',
    en: 'Overall Progress',
  },
  starsLabel: {
    uz: 'Yulduzlar',
    ru: 'Звёзды',
    en: 'Stars',
  },
  badgesLabel: {
    uz: 'Nishonlar',
    ru: 'Значки',
    en: 'Badges',
  },
  dailyTeaserTitle: {
    uz: 'Kun boshqotirmasi',
    ru: 'Загадка дня',
    en: 'Daily Brain Teaser',
  },
  waterFactTitle: {
    uz: 'Suv haqida qiziqarli fakt',
    ru: 'Интересный факт о воде',
    en: 'Water Fact',
  },
  stationLocked: {
    uz: 'Oldingi bekatni bajaring',
    ru: 'Завершите предыдущую станцию',
    en: 'Complete previous station to unlock',
  },
  stations: {
    learn: {
      uz: "1. O'rganish (Nazariya)",
      ru: '1. Обучение (Теория)',
      en: '1. Learn (Theory)',
    },
    practice: {
      uz: '2. Mashqlar',
      ru: '2. Практика',
      en: '2. Practice',
    },
    games: {
      uz: "3. O'yinlar",
      ru: '3. Игры',
      en: '3. Games',
    },
    cases: {
      uz: '4. Hayotiy masalalar',
      ru: '4. Кейсы из жизни',
      en: '4. Case Studies',
    },
    test: {
      uz: '5. Yakuniy test',
      ru: '5. Итоговый тест',
      en: '5. Final Test',
    },
    results: {
      uz: '6. Natijalar va Sertifikat',
      ru: '6. Результаты и Сертификат',
      en: '6. Results & Certificate',
    },
  },
  stationDesc: {
    learn: {
      uz: '5 ta interaktiv dars, 3D kubiklar va suv quyish animatsiyasi',
      ru: '5 интерактивных уроков, 3D-кубики и анимация переливания',
      en: '5 visual lessons, 3D unit cubes & pouring animations',
    },
    practice: {
      uz: "Qadam-baqadam masalalar, aqlli maslahat va taxmin o'yini",
      ru: 'Пошаговые задачи, умные подсказки и тренировка прикидки',
      en: 'Guided adaptive problems, smart hints & estimation',
    },
    games: {
      uz: "5 ta qiziqarli o'yin + Sinf jamoalari musobaqasi",
      ru: '5 мини-игр + командный режим для класса',
      en: '5 mini-games + Classroom Team Mode',
    },
    cases: {
      uz: "O'zbekiston hayotidan 5 ta real ko'p bosqichli masala",
      ru: '5 реальных многошаговых задач из жизни в Узбекистане',
      en: '5 multi-step real-life Uzbekistan scenarios',
    },
    test: {
      uz: '20 ta tasodifiy savol va 5 ballik baho tizimi',
      ru: '20 случайных вопросов и оценка по 5-балльной шкале',
      en: '20 balanced questions with 5-point grading',
    },
    results: {
      uz: "Yutuqlar paneli va chop etiladigan rangli sertifikat",
      ru: 'Панель достижений и цветной сертификат для печати',
      en: 'Achievement dashboard & printable certificate',
    },
  },
  checkAnswer: {
    uz: 'Tekshirish',
    ru: 'Проверить',
    en: 'Check Answer',
  },
  nextQuestion: {
    uz: 'Keyingi masala',
    ru: 'Следующая задача',
    en: 'Next Problem',
  },
  hintBtn: {
    uz: 'Maslahat (-1 ⭐)',
    ru: 'Подсказка (-1 ⭐)',
    en: 'Hint (-1 ⭐)',
  },
  freeHintBtn: {
    uz: 'Maslahat',
    ru: 'Подсказка',
    en: 'Hint',
  },
  correctShout: {
    uz: 'Barakalla',
    ru: 'Молодец',
    en: 'Well done',
  },
  settingsTitle: {
    uz: "Sozlamalar va O'qituvchi rejimi",
    ru: 'Настройки и режим учителя',
    en: 'Settings & Teacher Mode',
  },
  fontSizeLabel: {
    uz: 'Shrift o‘lchami',
    ru: 'Размер шрифта',
    en: 'Font size',
  },
  fontNormal: {
    uz: 'Oddiy',
    ru: 'Обычный',
    en: 'Normal',
  },
  fontLarge: {
    uz: 'Katta',
    ru: 'Крупный',
    en: 'Large',
  },
  graphicsModeLabel: {
    uz: '3D grafika rejimi',
    ru: 'Режим 3D-графики',
    en: '3D Graphics Mode',
  },
  mode3D: {
    uz: '3D (Three.js)',
    ru: '3D (Three.js)',
    en: '3D (Three.js)',
  },
  mode2D: {
    uz: 'Tez 2D (eski kompyuterlar uchun)',
    ru: 'Быстрый 2D (для слабых ПК)',
    en: 'Fast 2D (older PCs)',
  },
  teacherSection: {
    uz: "O'qituvchi rejimi (PIN: 1234)",
    ru: 'Режим учителя (ПИН: 1234)',
    en: 'Teacher Mode (PIN: 1234)',
  },
  unlockAllStations: {
    uz: 'Barcha bekatlarni ochish',
    ru: 'Открыть все станции',
    en: 'Unlock all stations',
  },
  resetProgress: {
    uz: "O'quvchi natijalarini tozalash",
    ru: 'Сбросить прогресс ученика',
    en: 'Reset student progress',
  },
  openTeamMode: {
    uz: 'Sinf jamoalari musobaqasini boshlash',
    ru: 'Запустить командный режим для проектора',
    en: 'Launch Classroom Team Mode',
  },
  termsGlossary: {
    uz: "Asosiy atamalar: hajm, sig'im, kub, to'g'ri burchakli parallelepiped (kuboid), qirra, uzunligi (bo'yi), eni, balandligi, kub santimetr, kub detsimetr, litr, millilitr.",
    ru: 'Основные термины: объём, вместимость, куб, прямоугольный параллелепипед, ребро, длина, ширина, высота, кубический сантиметр, кубический дециметр, литр, миллилитр.',
    en: 'Key terms: volume, capacity, cube, cuboid (rectangular prism), edge, length, width, height, cubic centimetre, cubic decimetre, litre, millilitre.',
  },
  edgeLabels: {
    length: {
      uz: "uzunligi (bo'yi)",
      ru: 'длина',
      en: 'length',
    },
    width: {
      uz: 'eni',
      ru: 'ширина',
      en: 'width',
    },
    height: {
      uz: 'balandligi',
      ru: 'высота',
      en: 'height',
    },
  },
};
