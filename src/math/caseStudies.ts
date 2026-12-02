import { Language, VolumeUnit } from '../types';

export interface CaseStepQuestion {
  id: string;
  prompt: Record<Language, string>;
  expectedValue: number;
  expectedUnit: VolumeUnit | 'count' | 'min' | 'days';
  strictUnit: boolean;
  allowUnitSelector: boolean;
  hint: Record<Language, string>;
  explanation: Record<Language, string>;
}

export interface CaseStudy {
  id: string;
  icon: string;
  title: Record<Language, string>;
  location: Record<Language, string>;
  story: Record<Language, string>;
  visual?: {
    a: number;
    b: number;
    c: number;
    waterHeight?: number;
    labelA: string;
    labelB: string;
    labelC: string;
  };
  steps: CaseStepQuestion[];
  reflectionPrompt: Record<Language, string>;
}

export const CASE_STUDIES: CaseStudy[] = [
  {
    id: 'school_pool',
    icon: '🏊',
    title: {
      uz: 'Maktab suzish havzasi',
      ru: 'Школьный бассейн',
      en: 'School Swimming Pool',
    },
    location: {
      uz: 'Toshkent · Sport majmuasi',
      ru: 'Ташкент · Спорткомплекс',
      en: 'Tashkent · Sports Complex',
    },
    story: {
      uz: "Maktabimizdagi suzish havzasining uzunligi 25 m, eni 10 m va chuqurligi 2 m. Yozgi mashg'ulotlardan oldin havzaga suv to'ldirilmoqda.",
      ru: 'В нашей школе есть бассейн длиной 25 m, шириной 10 m и глубиной 2 m. Перед летними тренировками его наполняют водой.',
      en: 'Our school swimming pool is 25 m long, 10 m wide, and 2 m deep. Before summer practice, the pool is being filled with water.',
    },
    visual: {
      a: 10,
      b: 4,
      c: 2,
      waterHeight: 1.5,
      labelA: '25 m',
      labelB: '10 m',
      labelC: '2 m',
    },
    steps: [
      {
        id: 'pool_1',
        prompt: {
          uz: "1. Havza to'liq to'lganda necha m³ suv sig'adi?",
          ru: '1. Сколько m³ воды вмещает полный бассейн?',
          en: '1. How many m³ of water does the full pool hold?',
        },
        expectedValue: 500,
        expectedUnit: 'm³',
        strictUnit: true,
        allowUnitSelector: true,
        hint: {
          uz: '25 × 10 × 2 ni hisoblang.',
          ru: 'Умножьте 25 × 10 × 2.',
          en: 'Multiply 25 × 10 × 2.',
        },
        explanation: {
          uz: '25 × 10 × 2 = 500 m³.',
          ru: '25 × 10 × 2 = 500 m³.',
          en: '25 × 10 × 2 = 500 m³.',
        },
      },
      {
        id: 'pool_2',
        prompt: {
          uz: '2. Bu necha litr suvga teng? (1 m³ = 1000 l)',
          ru: '2. Сколько это литров воды? (1 m³ = 1000 l)',
          en: '2. How many litres is that? (1 m³ = 1000 l)',
        },
        expectedValue: 500000,
        expectedUnit: 'l',
        strictUnit: true,
        allowUnitSelector: true,
        hint: {
          uz: '500 × 1000 = ?',
          ru: '500 × 1000 = ?',
          en: '500 × 1000 = ?',
        },
        explanation: {
          uz: '500 m³ × 1000 = 500 000 litr.',
          ru: '500 m³ × 1000 = 500 000 литров.',
          en: '500 m³ × 1000 = 500,000 litres.',
        },
      },
      {
        id: 'pool_3',
        prompt: {
          uz: '3. Bolalar xavfsizligi uchun suv faqat 1.5 m balandlikkacha quyildi. Bu necha m³ suv?',
          ru: '3. Для безопасности воду налили только до высоты 1.5 m. Сколько это m³?',
          en: '3. For safety, water is filled only to 1.5 m deep. How many m³ is that?',
        },
        expectedValue: 375,
        expectedUnit: 'm³',
        strictUnit: false,
        allowUnitSelector: true,
        hint: {
          uz: '25 × 10 × 1.5 ni hisoblang.',
          ru: 'Умножьте 25 × 10 × 1.5.',
          en: 'Multiply 25 × 10 × 1.5.',
        },
        explanation: {
          uz: '25 × 10 × 1.5 = 250 × 1.5 = 375 m³ (= 375 000 litr).',
          ru: '25 × 10 × 1.5 = 250 × 1.5 = 375 m³ (= 375 000 литров).',
          en: '25 × 10 × 1.5 = 250 × 1.5 = 375 m³ (= 375,000 litres).',
        },
      },
      {
        id: 'pool_4',
        prompt: {
          uz: '4. Nasos daqiqasiga 500 litr suv quyadi. 375 000 litr suv necha daqiqada quyiladi?',
          ru: '4. Насос подаёт 500 литров в минуту. За сколько минут наберётся 375 000 литров?',
          en: '4. A pump gives 500 litres per minute. How many minutes to pour 375,000 litres?',
        },
        expectedValue: 750,
        expectedUnit: 'min',
        strictUnit: false,
        allowUnitSelector: false,
        hint: {
          uz: '375 000 ÷ 500 ni hisoblang.',
          ru: 'Разделите 375 000 ÷ 500.',
          en: 'Divide 375,000 ÷ 500.',
        },
        explanation: {
          uz: '375 000 ÷ 500 = 750 daqiqa (12 soat 30 daqiqa).',
          ru: '375 000 ÷ 500 = 750 минут (12 часов 30 минут).',
          en: '375,000 ÷ 500 = 750 minutes (12 hours 30 minutes).',
        },
      },
    ],
    reflectionPrompt: {
      uz: "Hovuzdagi suvni toza saqlash va isrof qilmaslik uchun nimalar qilish mumkin?",
      ru: 'Что можно делать, чтобы вода в бассейне оставалась чистой и не тратилась зря?',
      en: 'What can we do to keep pool water clean and avoid wasting it?',
    },
  },
  {
    id: 'malika_aquarium',
    icon: '🐠',
    title: {
      uz: 'Malikaning akvariumi',
      ru: 'Аквариум Малики',
      en: "Malika's Aquarium",
    },
    location: {
      uz: 'Samarqand · Uy burchagi',
      ru: 'Самарканд · Домашний уголок',
      en: 'Samarkand · Home Corner',
    },
    story: {
      uz: "Malika 60 cm × 30 cm × 40 cm o'lchamli akvarium oldi. Baliqlar sakrab chiqmasligi uchun u suvni 35 cm balandlikkacha quydi.",
      ru: 'Малика купила аквариум размером 60 cm × 30 cm × 40 cm. Чтобы рыбки не выпрыгивали, она налила воду до уровня 35 cm.',
      en: 'Malika bought a 60 cm × 30 cm × 40 cm aquarium. So the fish do not jump out, she filled it up to 35 cm high.',
    },
    visual: {
      a: 6,
      b: 3,
      c: 4,
      waterHeight: 3.5,
      labelA: '60 cm',
      labelB: '30 cm',
      labelC: '40 cm',
    },
    steps: [
      {
        id: 'aq_1',
        prompt: {
          uz: '1. Akvariumdagi suv hajmi necha litr? (Suv balandligi 35 cm!)',
          ru: '1. Сколько литров воды в аквариуме? (Высота воды 35 cm!)',
          en: '1. How many litres of water are in the aquarium? (Water height is 35 cm!)',
        },
        expectedValue: 63,
        expectedUnit: 'l',
        strictUnit: true,
        allowUnitSelector: true,
        hint: {
          uz: '60 × 30 × 35 = 63 000 cm³. Endi 1000 ga bo‘ling.',
          ru: '60 × 30 × 35 = 63 000 cm³. Теперь разделите на 1000.',
          en: '60 × 30 × 35 = 63,000 cm³. Now divide by 1000.',
        },
        explanation: {
          uz: '60 × 30 × 35 = 63 000 cm³ = 63 litr.',
          ru: '60 × 30 × 35 = 63 000 cm³ = 63 литра.',
          en: '60 × 30 × 35 = 63,000 cm³ = 63 litres.',
        },
      },
      {
        id: 'aq_2',
        prompt: {
          uz: '2. Malika 5 litrli chelak bilan suv tashidi. Akvariumga 63 l suv quyish uchun eng kamida nechta chelak suv olib kelish kerak?',
          ru: '2. Малика носила воду в ведре по 5 литров. Сколько раз минимум нужно принести ведро для 63 л?',
          en: '2. Malika carries water in a 5-litre bucket. At least how many buckets must she bring for 63 l?',
        },
        expectedValue: 13,
        expectedUnit: 'count',
        strictUnit: false,
        allowUnitSelector: false,
        hint: {
          uz: '12 ta to‘la chelak = 60 l, qolgan 3 l uchun yana 1 ta chelak kerak!',
          ru: '12 полных вёдер = 60 l, для оставшихся 3 l нужно ещё 1 ведро!',
          en: '12 full buckets = 60 l, plus 1 more bucket for the remaining 3 l!',
        },
        explanation: {
          uz: '63 ÷ 5 = 12 (qoldiq 3 l). Demak 13 marta chelak olib kelish kerak.',
          ru: '63 ÷ 5 = 12 (остаток 3 l). Значит, нужно принести ведро 13 раз.',
          en: '63 ÷ 5 = 12 remainder 3 l. So she needs 13 buckets.',
        },
      },
      {
        id: 'aq_3',
        prompt: {
          uz: '3. Har bir baliqqa taxminan 10 litr suv kerak. Bu akvariumda ko‘pi bilan nechta baliq yashashi mumkin?',
          ru: '3. Каждой рыбке нужно примерно 10 л воды. Сколько максимум рыбок может жить в аквариуме?',
          en: '3. Each fish needs about 10 litres of water. What is the maximum number of fish that can live here?',
        },
        expectedValue: 6,
        expectedUnit: 'count',
        strictUnit: false,
        allowUnitSelector: false,
        hint: {
          uz: '63 l da 10 l necha marta butun sig‘adi? (Baliqni bo‘lib bo‘lmaydi!)',
          ru: 'Сколько полных десятков в 63 l? (Рыбку делить нельзя!)',
          en: 'How many full 10s fit in 63 l? (You cannot have 0.3 of a fish!)',
        },
        explanation: {
          uz: '63 ÷ 10 = 6 (qoldiq 3). Ko‘pi bilan 6 ta baliq yashashi mumkin.',
          ru: '63 ÷ 10 = 6 (остаток 3). Максимум 6 рыбок.',
          en: '63 ÷ 10 = 6 remainder 3. At most 6 fish.',
        },
      },
    ],
    reflectionPrompt: {
      uz: "Akvariumdagi eski suvni almashtirganda uni qayerga ishlatish foydali bo'ladi?",
      ru: 'Куда с пользой можно использовать старую воду при замене в аквариуме?',
      en: 'Where can you usefully reuse old aquarium water when changing it?',
    },
  },
  {
    id: 'namangan_juice',
    icon: '🍎',
    title: {
      uz: 'Namangandagi sharbat zavodi',
      ru: 'Соковый завод в Намангане',
      en: 'Juice Factory in Namangan',
    },
    location: {
      uz: 'Namangan · Meva sharbati',
      ru: 'Наманган · Яблочный сок',
      en: 'Namangan · Apple Juice',
    },
    story: {
      uz: "Namangandagi bog'lardan yig'ilgan olmalardan tayyorlangan sharbat 2 m × 1 m × 1 m o'lchamli katta idishni to'ldirdi.",
      ru: 'Яблочный сок из садов Намангана полностью заполнил большой бак размерами 2 m × 1 m × 1 m.',
      en: 'Fresh apple juice from Namangan orchards filled a large tank measuring 2 m × 1 m × 1 m.',
    },
    visual: {
      a: 6,
      b: 3,
      c: 3,
      waterHeight: 3,
      labelA: '2 m',
      labelB: '1 m',
      labelC: '1 m',
    },
    steps: [
      {
        id: 'nj_1',
        prompt: {
          uz: '1. Idishda necha litr olma sharbati bor?',
          ru: '1. Сколько литров яблочного сока в баке?',
          en: '1. How many litres of apple juice are in the tank?',
        },
        expectedValue: 2000,
        expectedUnit: 'l',
        strictUnit: true,
        allowUnitSelector: true,
        hint: {
          uz: '2 × 1 × 1 = 2 m³. 1 m³ = 1000 litr.',
          ru: '2 × 1 × 1 = 2 m³. 1 m³ = 1000 литров.',
          en: '2 × 1 × 1 = 2 m³. 1 m³ = 1000 litres.',
        },
        explanation: {
          uz: '2 m³ × 1000 = 2000 litr.',
          ru: '2 m³ × 1000 = 2000 литров.',
          en: '2 m³ × 1000 = 2000 litres.',
        },
      },
      {
        id: 'nj_2',
        prompt: {
          uz: '2. Bu sharbatdan 1 litrli nechta quti to‘ldirish mumkin?',
          ru: '2. Сколько пакетов по 1 литру можно наполнить?',
          en: '2. How many 1-litre cartons can be filled?',
        },
        expectedValue: 2000,
        expectedUnit: 'count',
        strictUnit: false,
        allowUnitSelector: false,
        hint: {
          uz: '2000 ÷ 1 = ?',
          ru: '2000 ÷ 1 = ?',
          en: '2000 ÷ 1 = ?',
        },
        explanation: {
          uz: '2000 ÷ 1 = 2000 ta quti.',
          ru: '2000 ÷ 1 = 2000 пакетов.',
          en: '2000 ÷ 1 = 2000 cartons.',
        },
      },
      {
        id: 'nj_3',
        prompt: {
          uz: '3. Agar barchasini 250 ml li kichik qutilarga quysak, nechta quti chiqadi?',
          ru: '3. А если разлить весь сок в маленькие коробочки по 250 ml, сколько их получится?',
          en: '3. If poured into 250 ml mini-packs instead, how many packs can be filled?',
        },
        expectedValue: 8000,
        expectedUnit: 'count',
        strictUnit: false,
        allowUnitSelector: false,
        hint: {
          uz: '1 litrda 4 ta 250 ml bor (1000 ÷ 250 = 4). Demak 2000 × 4!',
          ru: 'В 1 литре 4 коробочки по 250 ml (1000 ÷ 250 = 4). Значит 2000 × 4!',
          en: 'Each litre makes 4 packs of 250 ml (1000 ÷ 250 = 4). So 2000 × 4!',
        },
        explanation: {
          uz: '2000 × 4 = 8000 ta kichik quti.',
          ru: '2000 × 4 = 8000 маленьких коробочек.',
          en: '2000 × 4 = 8000 mini-packs.',
        },
      },
    ],
    reflectionPrompt: {
      uz: 'Katta 1 litrli quti va 4 ta kichik qutidan qaysi biri tabiat uchun kamroq chiqindi chiqaradi?',
      ru: 'Что даёт меньше мусора для природы: 1 большой пакет на литр или 4 маленьких коробочки?',
      en: 'Which creates less packaging waste: one 1-litre carton or four 250 ml packs?',
    },
  },
  {
    id: 'garden_watering',
    icon: '🌱',
    title: {
      uz: 'Bog‘ni sug‘orish',
      ru: 'Полив огорода',
      en: 'Watering the Garden',
    },
    location: {
      uz: 'Farg‘ona · Hovlidagi bog‘',
      ru: 'Фергана · Дворовый сад',
      en: 'Fergana · Family Yard',
    },
    story: {
      uz: "Hovlidagi to'g'ri burchakli suv bakining o'lchamlari 15 dm × 10 dm × 8 dm. Oila bog'ni sug'orish uchun har kuni 150 litr suv sarflaydi.",
      ru: 'Во дворе стоит прямоугольный бак для воды размерами 15 dm × 10 dm × 8 dm. Семья расходует 150 литров в день на полив.',
      en: 'A rectangular yard tank measures 15 dm × 10 dm × 8 dm. The family uses 150 litres per day to water the garden.',
    },
    visual: {
      a: 6,
      b: 4,
      c: 3,
      waterHeight: 3,
      labelA: '15 dm',
      labelB: '10 dm',
      labelC: '8 dm',
    },
    steps: [
      {
        id: 'gw_1',
        prompt: {
          uz: "1. Bak to'la bo'lganda necha litr suv bor? (1 dm³ = 1 l)",
          ru: '1. Сколько литров воды в полном баке? (1 dm³ = 1 l)',
          en: '1. How many litres of water are in the full tank? (1 dm³ = 1 l)',
        },
        expectedValue: 1200,
        expectedUnit: 'l',
        strictUnit: true,
        allowUnitSelector: true,
        hint: {
          uz: '15 × 10 × 8 ni hisoblang. Natija dm³ = litr!',
          ru: 'Умножьте 15 × 10 × 8. Результат в dm³ равен литрам!',
          en: 'Multiply 15 × 10 × 8. Volume in dm³ equals litres!',
        },
        explanation: {
          uz: '15 × 10 × 8 = 1200 dm³ = 1200 litr.',
          ru: '15 × 10 × 8 = 1200 dm³ = 1200 литров.',
          en: '15 × 10 × 8 = 1200 dm³ = 1200 litres.',
        },
      },
      {
        id: 'gw_2',
        prompt: {
          uz: '2. Kuniga 150 litrdan ishlatilsa, suv necha kunga yetadi?',
          ru: '2. Если тратить по 150 литров в день, на сколько дней хватит воды?',
          en: '2. Using 150 litres per day, how many days will the water last?',
        },
        expectedValue: 8,
        expectedUnit: 'days',
        strictUnit: false,
        allowUnitSelector: false,
        hint: {
          uz: '1200 ÷ 150 = ?',
          ru: '1200 ÷ 150 = ?',
          en: '1200 ÷ 150 = ?',
        },
        explanation: {
          uz: '1200 ÷ 150 = 8 kun.',
          ru: '1200 ÷ 150 = 8 дней.',
          en: '1200 ÷ 150 = 8 days.',
        },
      },
      {
        id: 'gw_3',
        prompt: {
          uz: '3. Oila tomchilatib sug‘orishga o‘tib, kuniga 120 litr sarflay boshladi. Endi suv necha kunga yetadi?',
          ru: '3. Семья перешла на капельный полив и тратит 120 л в день. На сколько дней теперь хватит воды?',
          en: '3. Switching to drip irrigation reduces usage to 120 l/day. How many days will it last now?',
        },
        expectedValue: 10,
        expectedUnit: 'days',
        strictUnit: false,
        allowUnitSelector: false,
        hint: {
          uz: '1200 ÷ 120 = ?',
          ru: '1200 ÷ 120 = ?',
          en: '1200 ÷ 120 = ?',
        },
        explanation: {
          uz: '1200 ÷ 120 = 10 kun! 2 kun ko‘proq yetadi.',
          ru: '1200 ÷ 120 = 10 дней! Хватит на 2 дня дольше.',
          en: '1200 ÷ 120 = 10 days! That lasts 2 extra days.',
        },
      },
    ],
    reflectionPrompt: {
      uz: "Sizning oilangiz uyda suvni tejash uchun qanday usullardan foydalanishi mumkin?",
      ru: 'Как ваша семья могла бы экономить воду дома?',
      en: 'How could your family save water at home?',
    },
  },
  {
    id: 'moving_day',
    icon: '📦',
    title: {
      uz: 'Ko‘chish kuni',
      ru: 'День переезда',
      en: 'Moving Day',
    },
    location: {
      uz: 'Buxoro · Yangi uy',
      ru: 'Бухара · Новый дом',
      en: 'Bukhara · New Home',
    },
    story: {
      uz: "Javohir kitoblarini qirrasi 10 cm bo'lgan kubik qutichalarga joyladi. Uning qo'lida 50 cm × 40 cm × 30 cm li katta karton quti bor.",
      ru: 'Джавохир упаковал книги в маленькие кубические коробки с ребром 10 cm. У него есть большая коробка 50 cm × 40 cm × 30 cm.',
      en: 'Javohir packed his books into 10 cm cube boxes. He has a large carton measuring 50 cm × 40 cm × 30 cm.',
    },
    visual: {
      a: 5,
      b: 4,
      c: 3,
      labelA: '50 cm',
      labelB: '40 cm',
      labelC: '30 cm',
    },
    steps: [
      {
        id: 'mv_1',
        prompt: {
          uz: '1. Katta qutining hajmi necha cm³?',
          ru: '1. Чему равен объём большой коробки в cm³?',
          en: '1. What is the volume of the large carton in cm³?',
        },
        expectedValue: 60000,
        expectedUnit: 'cm³',
        strictUnit: false,
        allowUnitSelector: true,
        hint: {
          uz: '50 × 40 × 30 ni hisoblang.',
          ru: 'Умножьте 50 × 40 × 30.',
          en: 'Multiply 50 × 40 × 30.',
        },
        explanation: {
          uz: '50 × 40 × 30 = 60 000 cm³.',
          ru: '50 × 40 × 30 = 60 000 cm³.',
          en: '50 × 40 × 30 = 60,000 cm³.',
        },
      },
      {
        id: 'mv_2',
        prompt: {
          uz: '2. Bitta 10 cm kubik qutining hajmi 1000 cm³. Katta qutiga nechta kichik quticha sig‘adi?',
          ru: '2. Объём одного кубика 10 cm равен 1000 cm³. Сколько кубиков поместится в большую коробку?',
          en: '2. Each 10 cm cube has a volume of 1000 cm³. How many small cubes fit in the large carton?',
        },
        expectedValue: 60,
        expectedUnit: 'count',
        strictUnit: false,
        allowUnitSelector: false,
        hint: {
          uz: '60 000 ÷ 1000 = 60 (yoki 5 × 4 × 3 = 60).',
          ru: '60 000 ÷ 1000 = 60 (или 5 × 4 × 3 = 60).',
          en: '60,000 ÷ 1000 = 60 (or 5 × 4 × 3 = 60).',
        },
        explanation: {
          uz: 'Bo‘yiga 5 ta, eniga 4 ta, balandligiga 3 ta → 5 × 4 × 3 = 60 ta quticha.',
          ru: ['В длину 5, в ширину 4, в высоту 3 → 5 × 4 × 3 = 60 коробочек.'][0],
          en: '5 × 4 × 3 = 60 small boxes fit neatly.',
        },
      },
      {
        id: 'mv_3',
        prompt: {
          uz: '3. Qiyin savol! Agar katta quti 55 cm × 40 cm × 30 cm bo‘lganida, kichik 10 cm qutichalarni sindirmasdan nechta joylash mumkin edi?',
          ru: '3. Хитрая задача! Если бы большая коробка была 55 cm × 40 cm × 30 cm, сколько целых кубиков по 10 cm поместилось бы?',
          en: '3. Tricky check! If the carton were 55 cm × 40 cm × 30 cm, how many whole 10 cm cubes could actually pack inside?',
        },
        expectedValue: 60,
        expectedUnit: 'count',
        strictUnit: false,
        allowUnitSelector: false,
        hint: {
          uz: '55 cm uzunlikka 10 cm qutidan faqat 5 ta sig‘adi (5 cm bo‘sh qoladi)!',
          ru: 'По длине 55 cm поместится только 5 кубиков по 10 cm (5 cm останутся пустыми)!',
          en: 'Along 55 cm, only 5 whole 10 cm cubes fit (5 cm is leftover space)!',
        },
        explanation: {
          uz: 'Hajm bo‘yicha 66 chiqsa ham, haqiqiy joylashda 5 × 4 × 3 = 60 ta sig‘adi!',
          ru: 'По объёму выходит 66, но на практике поместится только 5 × 4 × 3 = 60 штук!',
          en: 'Dividing volume gives 66, but real packing fits only 5 × 4 × 3 = 60 boxes!',
        },
      },
    ],
    reflectionPrompt: {
      uz: 'Nega narsalarni joylashda faqat hajmni bo‘lishning o‘zi yetarli emasligini do‘stingizga qanday tushuntirasiz?',
      ru: 'Как бы вы объяснили другу, почему при упаковке недостаточно просто разделить объёмы?',
      en: 'How would you explain to a friend why dividing volumes is not always enough when packing real boxes?',
    },
  },
];
