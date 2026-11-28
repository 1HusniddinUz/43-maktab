import type { Localized } from './school'

export interface Teacher {
  id: number
  name: string
  subject: Localized
  category: Localized
  experience: number // yillar
  /** DIQQAT: NAMUNA — haqiqiy o'qituvchilar ro'yxati bilan almashtiring. */
  placeholder: true
}

const cat = {
  high: { uz: 'Oliy toifa', ru: 'Высшая категория', en: 'Highest category' },
  first: { uz: '1-toifa', ru: '1-я категория', en: '1st category' },
  second: { uz: '2-toifa', ru: '2-я категория', en: '2nd category' },
  spec: { uz: 'Mutaxassis', ru: 'Специалист', en: 'Specialist' },
} satisfies Record<string, Localized>

const subj = {
  math: { uz: 'Matematika', ru: 'Математика', en: 'Mathematics' },
  phys: { uz: 'Fizika', ru: 'Физика', en: 'Physics' },
  uz: { uz: 'Ona tili va adabiyot', ru: 'Родной язык и литература', en: 'Native language & literature' },
  en: { uz: 'Ingliz tili', ru: 'Английский язык', en: 'English' },
  ru: { uz: 'Rus tili', ru: 'Русский язык', en: 'Russian' },
  hist: { uz: 'Tarix', ru: 'История', en: 'History' },
  chem: { uz: 'Kimyo', ru: 'Химия', en: 'Chemistry' },
  bio: { uz: 'Biologiya', ru: 'Биология', en: 'Biology' },
  geo: { uz: 'Geografiya', ru: 'География', en: 'Geography' },
  it: { uz: 'Informatika', ru: 'Информатика', en: 'Computer science' },
  prim: { uz: 'Boshlang‘ich sinf', ru: 'Начальные классы', en: 'Primary school' },
  pe: { uz: 'Jismoniy tarbiya', ru: 'Физкультура', en: 'Physical education' },
  art: { uz: 'Tasviriy san’at', ru: 'Изобразительное искусство', en: 'Fine arts' },
  music: { uz: 'Musiqa', ru: 'Музыка', en: 'Music' },
} satisfies Record<string, Localized>

// TODO(admin): F.I.Sh. va ma'lumotlar namunaviy. Haqiqiy ro'yxat bilan almashtiring.
export const teachers: Teacher[] = [
  { id: 1, name: 'Rahimova Dilnoza [namuna]', subject: subj.prim, category: cat.high, experience: 18, placeholder: true },
  { id: 2, name: 'Qodirov Jasur [namuna]', subject: subj.math, category: cat.first, experience: 12, placeholder: true },
  { id: 3, name: 'Umarova Nilufar [namuna]', subject: subj.uz, category: cat.high, experience: 22, placeholder: true },
  { id: 4, name: 'Toshpo‘latov Bekzod [namuna]', subject: subj.phys, category: cat.second, experience: 7, placeholder: true },
  { id: 5, name: 'Ergasheva Malika [namuna]', subject: subj.en, category: cat.first, experience: 9, placeholder: true },
  { id: 6, name: 'Saidova Gulnora [namuna]', subject: subj.ru, category: cat.second, experience: 15, placeholder: true },
  { id: 7, name: 'Nazarov Alisher [namuna]', subject: subj.hist, category: cat.high, experience: 20, placeholder: true },
  { id: 8, name: 'Yusupova Zulfiya [namuna]', subject: subj.chem, category: cat.first, experience: 11, placeholder: true },
  { id: 9, name: 'Karimov Sardor [namuna]', subject: subj.bio, category: cat.second, experience: 6, placeholder: true },
  { id: 10, name: 'Islomova Shahnoza [namuna]', subject: subj.geo, category: cat.first, experience: 14, placeholder: true },
  { id: 11, name: 'Olimov Firdavs [namuna]', subject: subj.it, category: cat.spec, experience: 5, placeholder: true },
  { id: 12, name: 'Jo‘rayeva Kamola [namuna]', subject: subj.prim, category: cat.first, experience: 16, placeholder: true },
  { id: 13, name: 'Hamidov Oybek [namuna]', subject: subj.pe, category: cat.second, experience: 10, placeholder: true },
  { id: 14, name: 'Sobirova Dildora [namuna]', subject: subj.art, category: cat.spec, experience: 8, placeholder: true },
  { id: 15, name: 'Raxmonov Doniyor [namuna]', subject: subj.music, category: cat.second, experience: 13, placeholder: true },
  { id: 16, name: 'Abdullayeva Sevara [namuna]', subject: subj.math, category: cat.high, experience: 24, placeholder: true },
]
