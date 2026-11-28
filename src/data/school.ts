/**
 * src/data/school.ts
 * 43-maktab haqidagi ANIQ faktlarning YAGONA manbai.
 * Saytdagi barcha raqamlar va rasmiy ma'lumotlar shu fayldan olinadi.
 * Bu yerdagi ma'lumotlar tasdiqlangan (placeholder EMAS).
 */

export type Lang = 'uz' | 'ru' | 'en'
export type Localized = Record<Lang, string>

export const school = {
  shortName: '43-MAKTAB',
  fullName: {
    uz: '43-umumiy o‘rta ta’lim maktabi',
    ru: 'Общеобразовательная школа №43',
    en: 'Secondary School No. 43',
  } satisfies Localized,
  region: {
    uz: 'Buxoro viloyati, O‘zbekiston',
    ru: 'Бухарская область, Узбекистан',
    en: 'Bukhara Region, Uzbekistan',
  } satisfies Localized,
  founded: 1991,
  students: 285,
  classes: 12,
  areaM2: 1170,
  motto: {
    uz: 'Taraqqiyotning asosi — bilim va ilm. Bunga erishishning yo‘li esa — maktabdir.',
    ru: 'Основа развития — знания и наука. А путь к ним — это школа.',
    en: 'The basis of progress is knowledge and learning. And the path to it is the school.',
  } satisfies Localized,
  mottoAuthor: 'Sh. Mirziyoyev',
  director: {
    name: 'Fayzillayeva Maxfuza',
    role: {
      uz: 'Maktab direktori',
      ru: 'Директор школы',
      en: 'School Principal',
    } satisfies Localized,
  },
  admin: {
    name: 'Kamolova Marxabo',
    role: {
      uz: 'Mas’ul ma’mur / maslahatchi',
      ru: 'Ответственный администратор / консультант',
      en: 'Responsible administrator / advisor',
    } satisfies Localized,
  },
  phone: '+998 99 712 11 41',
  phoneHref: 'tel:+998997121141',
  telegram: 'https://t.me/Buxoro_t_43',
  telegramLabel: '@Buxoro_t_43',
  map: 'https://yandex.uz/maps/-/CXgXEHPu',
} as const

/** Bosh sahifadagi raqamlar bloki uchun (DaisyUI stats) */
export const schoolStats: {
  value: number
  suffix?: string
  label: Localized
}[] = [
  {
    value: school.founded,
    label: { uz: 'Tashkil topgan yili', ru: 'Год основания', en: 'Founded in' },
  },
  {
    value: school.students,
    suffix: '+',
    label: { uz: 'O‘quvchilar', ru: 'Учащихся', en: 'Students' },
  },
  {
    value: school.classes,
    label: { uz: 'Sinflar', ru: 'Классов', en: 'Classes' },
  },
  {
    value: school.areaM2,
    suffix: ' m²',
    label: { uz: 'Bino maydoni', ru: 'Площадь здания', en: 'Building area' },
  },
]
