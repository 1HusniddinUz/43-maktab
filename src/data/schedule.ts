import type { Localized } from './school'

export interface Lesson {
  day: 1 | 2 | 3 | 4 | 5 // Dushanba..Juma
  order: number
  subject: Localized
}

export const lessonTimes = [
  '08:30 – 09:15',
  '09:25 – 10:10',
  '10:25 – 11:10',
  '11:20 – 12:05',
  '12:15 – 13:00',
  '13:10 – 13:55',
]

export const dayNames: Localized[] = [
  { uz: 'Dushanba', ru: 'Понедельник', en: 'Monday' },
  { uz: 'Seshanba', ru: 'Вторник', en: 'Tuesday' },
  { uz: 'Chorshanba', ru: 'Среда', en: 'Wednesday' },
  { uz: 'Payshanba', ru: 'Четверг', en: 'Thursday' },
  { uz: 'Juma', ru: 'Пятница', en: 'Friday' },
]

const S = {
  math: { uz: 'Matematika', ru: 'Математика', en: 'Maths' },
  uz: { uz: 'Ona tili', ru: 'Родной язык', en: 'Native language' },
  lit: { uz: 'Adabiyot', ru: 'Литература', en: 'Literature' },
  en: { uz: 'Ingliz tili', ru: 'Английский', en: 'English' },
  ru: { uz: 'Rus tili', ru: 'Русский язык', en: 'Russian' },
  hist: { uz: 'Tarix', ru: 'История', en: 'History' },
  phys: { uz: 'Fizika', ru: 'Физика', en: 'Physics' },
  chem: { uz: 'Kimyo', ru: 'Химия', en: 'Chemistry' },
  bio: { uz: 'Biologiya', ru: 'Биология', en: 'Biology' },
  geo: { uz: 'Geografiya', ru: 'География', en: 'Geography' },
  it: { uz: 'Informatika', ru: 'Информатика', en: 'IT' },
  pe: { uz: 'Jismoniy tarbiya', ru: 'Физкультура', en: 'PE' },
  art: { uz: 'San’at', ru: 'Искусство', en: 'Art' },
  read: { uz: 'O‘qish', ru: 'Чтение', en: 'Reading' },
  nature: { uz: 'Tabiatshunoslik', ru: 'Природоведение', en: 'Nature study' },
} satisfies Record<string, Localized>

/** DIQQAT: dars jadvali NAMUNA — haqiqiy jadval bilan almashtiring. */
export const scheduleClasses = ['1-A', '5-A', '9-A'] as const
export type ClassName = (typeof scheduleClasses)[number]

function build(rows: Record<number, (Localized | null)[]>): Lesson[] {
  const out: Lesson[] = []
  for (const dayStr of Object.keys(rows)) {
    const day = Number(dayStr) as Lesson['day']
    rows[day].forEach((subject, i) => {
      if (subject) out.push({ day, order: i + 1, subject })
    })
  }
  return out
}

// TODO(admin): har bir sinf jadvalini haqiqiy ma'lumot bilan to'ldiring.
export const schedule: Record<ClassName, Lesson[]> = {
  '1-A': build({
    1: [S.uz, S.math, S.read, S.pe, S.art],
    2: [S.math, S.uz, S.read, S.nature, S.art],
    3: [S.read, S.math, S.uz, S.art, S.pe],
    4: [S.math, S.read, S.uz, S.nature, S.en],
    5: [S.uz, S.math, S.read, S.pe, S.art],
  }),
  '5-A': build({
    1: [S.math, S.uz, S.en, S.hist, S.geo, S.pe],
    2: [S.lit, S.math, S.ru, S.bio, S.it, null],
    3: [S.en, S.math, S.uz, S.geo, S.art, S.pe],
    4: [S.math, S.hist, S.lit, S.en, S.bio, null],
    5: [S.uz, S.math, S.ru, S.it, S.pe, null],
  }),
  '9-A': build({
    1: [S.math, S.phys, S.chem, S.en, S.hist, S.lit],
    2: [S.phys, S.math, S.bio, S.ru, S.geo, S.it],
    3: [S.chem, S.math, S.uz, S.en, S.hist, S.pe],
    4: [S.math, S.phys, S.lit, S.en, S.bio, S.geo],
    5: [S.uz, S.chem, S.math, S.it, S.hist, S.pe],
  }),
}
