import type { Localized } from './school'

export interface FaqItem {
  question: Localized
  answer: Localized
  /** DIQQAT: NAMUNA savol-javoblar — tekshirib, aniqlang. */
  placeholder: true
}

// TODO(admin): savol-javoblarni maktab tartibiga moslab yangilang.
export const faq: FaqItem[] = [
  {
    placeholder: true,
    question: {
      uz: '1-sinfga qabul qachon va qanday amalga oshiriladi?',
      ru: 'Когда и как проходит приём в 1 класс?',
      en: 'When and how does enrolment into 1st grade take place?',
    },
    answer: {
      uz: '1-sinfga qabul odatda yoz oylarida, davlat xizmatlari portali (my.gov.uz) orqali onlayn hamda maktab orqali amalga oshiriladi. Aniq sanalar har yili e’lon qilinadi. [Joriy yil sanalari admin tomonidan to‘ldiriladi.]',
      ru: 'Приём в 1 класс обычно проходит летом, онлайн через портал госуслуг (my.gov.uz), а также через школу. Точные даты объявляются ежегодно. [Даты текущего года заполняются администратором.]',
      en: 'Enrolment into 1st grade usually takes place in summer, online via the public services portal (my.gov.uz) and through the school. Exact dates are announced yearly. [Current year dates to be filled by the administrator.]',
    },
  },
  {
    placeholder: true,
    question: {
      uz: 'Qabul uchun qanday hujjatlar kerak?',
      ru: 'Какие документы нужны для приёма?',
      en: 'What documents are required for enrolment?',
    },
    answer: {
      uz: 'Odatda: bolaning tug‘ilganlik haqidagi guvohnomasi, ota-onaning pasporti, yashash manzilini tasdiqlovchi ma’lumot va tibbiy ma’lumotnoma (forma 063). Aniq ro‘yxat “Qabul” sahifasida keltirilgan.',
      ru: 'Обычно: свидетельство о рождении ребёнка, паспорт родителя, сведения о месте проживания и медицинская справка (форма 063). Точный перечень — на странице «Приём».',
      en: 'Usually: the child’s birth certificate, a parent’s passport, proof of residence, and a medical certificate (form 063). The exact list is on the “Admission” page.',
    },
  },
  {
    placeholder: true,
    question: {
      uz: 'Maktabda inklyuziv sharoitlar bormi?',
      ru: 'Есть ли в школе инклюзивные условия?',
      en: 'Does the school have an inclusive environment?',
    },
    answer: {
      uz: 'Ha. Kirish qismida pandus, koridorlarda taktil yo‘laklar va tutqichlar mavjud. Saytda ham “Maxsus imkoniyatlar” paneli orqali shriftni kattalashtirish va yuqori kontrast rejimini yoqish mumkin.',
      ru: 'Да. На входе есть пандус, в коридорах — тактильные линии и поручни. На сайте через панель «Специальные возможности» можно увеличить шрифт и включить высокий контраст.',
      en: 'Yes. There is a ramp at the entrance and tactile guide lines and handrails in the corridors. On the website, the “Accessibility” panel lets you enlarge the font and enable high contrast.',
    },
  },
  {
    placeholder: true,
    question: {
      uz: 'Maktab bilan qanday bog‘lansam bo‘ladi?',
      ru: 'Как связаться со школой?',
      en: 'How can I contact the school?',
    },
    answer: {
      uz: 'Telefon: +998 99 712 11 41 yoki Telegram: @Buxoro_t_43. Shuningdek, “Aloqa” sahifasidagi forma orqali murojaat qoldirishingiz mumkin.',
      ru: 'Телефон: +998 99 712 11 41 или Telegram: @Buxoro_t_43. Также можно оставить обращение через форму на странице «Контакты».',
      en: 'Phone: +998 99 712 11 41 or Telegram: @Buxoro_t_43. You can also leave a message via the form on the “Contact” page.',
    },
  },
  {
    placeholder: true,
    question: {
      uz: 'Maktabda qanday to‘garaklar bor?',
      ru: 'Какие кружки есть в школе?',
      en: 'What clubs does the school offer?',
    },
    answer: {
      uz: 'Maktabda sport, san’at, aniq fanlar va til to‘garaklari faoliyat ko‘rsatadi. To‘liq ro‘yxat “O‘quvchilarga” sahifasida. [To‘garaklar ro‘yxati admin tomonidan aniqlanadi.]',
      ru: 'В школе работают спортивные, творческие, предметные и языковые кружки. Полный список — на странице «Ученикам». [Список кружков уточняется администратором.]',
      en: 'The school runs sports, arts, subject and language clubs. The full list is on the “For students” page. [Club list to be specified by the administrator.]',
    },
  },
]
