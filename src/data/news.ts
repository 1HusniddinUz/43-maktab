import type { Localized } from './school'

export type NewsCategory = 'tadbir' | 'yutuq' | 'elon' | 'tahsil'

export interface NewsItem {
  slug: string
  date: string // ISO
  category: NewsCategory
  image: string
  title: Localized
  excerpt: Localized
  body: Localized
  /** DIQQAT: bu NAMUNA ma'lumot. Haqiqiy yangiliklar bilan almashtiring. */
  placeholder: true
}

export const newsCategories: { key: NewsCategory; label: Localized }[] = [
  { key: 'tadbir', label: { uz: 'Tadbirlar', ru: 'Мероприятия', en: 'Events' } },
  { key: 'yutuq', label: { uz: 'Yutuqlar', ru: 'Достижения', en: 'Achievements' } },
  { key: 'elon', label: { uz: 'E’lonlar', ru: 'Объявления', en: 'Announcements' } },
  { key: 'tahsil', label: { uz: 'Ta’lim', ru: 'Образование', en: 'Education' } },
]

// TODO(admin): quyidagi yangiliklar namunaviy — tahrirlang yoki o'chiring.
export const news: NewsItem[] = [
  {
    slug: 'yangi-oquv-yili-ochilishi',
    date: '2025-09-02',
    category: 'tadbir',
    image: '/images/fasad-2.jpg',
    placeholder: true,
    title: {
      uz: 'Yangi o‘quv yili tantanali ochildi',
      ru: 'Торжественно открыт новый учебный год',
      en: 'The new academic year was ceremonially opened',
    },
    excerpt: {
      uz: 'Bilimlar kuni munosabati bilan maktab hovlisida tantanali saf tortish bo‘lib o‘tdi. [to‘ldiriladi]',
      ru: 'В честь Дня знаний во дворе школы прошла торжественная линейка. [заполняется]',
      en: 'A ceremonial assembly was held in the schoolyard to mark the Day of Knowledge. [to be filled]',
    },
    body: {
      uz: 'Bilimlar kuni munosabati bilan 43-maktabda tantanali tadbir o‘tkazildi. Tadbirda birinchi sinf o‘quvchilari, ularning ota-onalari va o‘qituvchilar ishtirok etdi. [Aniq sana, mehmonlar va dastur admin tomonidan to‘ldiriladi.]',
      ru: 'В честь Дня знаний в школе №43 прошло торжественное мероприятие. В нём приняли участие первоклассники, их родители и учителя. [Точная дата, гости и программа заполняются администратором.]',
      en: 'A ceremonial event was held at School No. 43 to mark the Day of Knowledge. First-graders, their parents and teachers took part. [Exact date, guests and programme to be filled by the administrator.]',
    },
  },
  {
    slug: 'fan-olimpiadasi-goliblari',
    date: '2025-10-18',
    category: 'yutuq',
    image: '/images/foye-3.jpg',
    placeholder: true,
    title: {
      uz: 'O‘quvchilarimiz fan olimpiadasida g‘olib bo‘lishdi',
      ru: 'Наши ученики победили на предметной олимпиаде',
      en: 'Our students won at the subject olympiad',
    },
    excerpt: {
      uz: 'Tuman bosqichi fan olimpiadasida maktab o‘quvchilari faxrli o‘rinlarni egalladi. [to‘ldiriladi]',
      ru: 'На районном этапе олимпиады ученики школы заняли призовые места. [заполняется]',
      en: 'Students took prize places at the district stage of the olympiad. [to be filled]',
    },
    body: {
      uz: 'Tuman bosqichidagi fan olimpiadasida 43-maktab o‘quvchilari bir nechta fan bo‘yicha faxrli o‘rinlarni qo‘lga kiritdi. [G‘oliblar ismlari va fanlar admin tomonidan kiritiladi.]',
      ru: 'На районном этапе предметной олимпиады ученики школы №43 заняли призовые места по нескольким предметам. [Имена победителей и предметы вносятся администратором.]',
      en: 'At the district stage of the subject olympiad, students of School No. 43 took prize places in several subjects. [Winners’ names and subjects to be entered by the administrator.]',
    },
  },
  {
    slug: 'ota-onalar-yigilishi',
    date: '2025-11-05',
    category: 'elon',
    image: '/images/foye-1.jpg',
    placeholder: true,
    title: {
      uz: 'Umummaktab ota-onalar yig‘ilishi o‘tkaziladi',
      ru: 'Состоится общешкольное родительское собрание',
      en: 'A school-wide parents’ meeting will be held',
    },
    excerpt: {
      uz: 'Hurmatli ota-onalar, navbatdagi umummaktab yig‘ilishiga taklif etamiz. [sana to‘ldiriladi]',
      ru: 'Уважаемые родители, приглашаем на очередное общешкольное собрание. [дата заполняется]',
      en: 'Dear parents, we invite you to the next school-wide meeting. [date to be filled]',
    },
    body: {
      uz: 'Hurmatli ota-onalar! Navbatdagi umummaktab yig‘ilishi o‘tkaziladi. Kun tartibida o‘quv jarayoni, xavfsizlik va tarbiyaviy ishlar muhokama qilinadi. [Aniq sana va vaqt admin tomonidan belgilanadi.]',
      ru: 'Уважаемые родители! Состоится очередное общешкольное собрание. В повестке — учебный процесс, безопасность и воспитательная работа. [Точная дата и время определяются администратором.]',
      en: 'Dear parents! The next school-wide meeting will take place. The agenda covers the study process, safety and educational work. [Exact date and time to be set by the administrator.]',
    },
  },
  {
    slug: 'inklyuziv-muhit-yangilandi',
    date: '2025-11-20',
    category: 'tahsil',
    image: '/images/yolak.jpg',
    placeholder: true,
    title: {
      uz: 'Maktabda inklyuziv muhit yanada yaxshilandi',
      ru: 'В школе улучшена инклюзивная среда',
      en: 'The inclusive environment at school has been improved',
    },
    excerpt: {
      uz: 'Koridorlarda taktil yo‘laklar va tutqichlar, kirishda pandus — barcha uchun qulaylik. [to‘ldiriladi]',
      ru: 'Тактильные линии и поручни в коридорах, пандус на входе — удобство для всех. [заполняется]',
      en: 'Tactile guide lines and handrails in corridors, a ramp at the entrance — comfort for everyone. [to be filled]',
    },
    body: {
      uz: 'Maktabimizda barcha o‘quvchilar uchun qulay muhit yaratishga alohida e’tibor qaratilmoqda. Koridorlarda ko‘ruvchilar uchun taktil sariq yo‘lak, devor bo‘ylab tutqichlar, kirish qismida esa nogironlar aravachasi uchun pandus o‘rnatilgan.',
      ru: 'В нашей школе уделяется особое внимание созданию удобной среды для всех учащихся. В коридорах есть тактильная жёлтая линия, поручни вдоль стен, а у входа установлен пандус для колясок.',
      en: 'Our school pays special attention to creating a comfortable environment for all students. Corridors have a tactile yellow guide line and handrails along the walls, and a wheelchair ramp is installed at the entrance.',
    },
  },
]
