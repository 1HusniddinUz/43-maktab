import type { Localized } from './school'

export interface SchoolImage {
  src: string
  alt: Localized
  category: 'bino' | 'foye' | 'hovli' | 'infratuzilma'
  width: number
  height: number
}

/** public/images/ dagi haqiqiy maktab rasmlari */
export const images = {
  fasad1: {
    src: '/images/fasad-1.jpg',
    category: 'bino',
    width: 1280,
    height: 720,
    alt: {
      uz: '43-maktab binosi fasadi, O‘zbekiston bayrog‘i va kirish pandusi',
      ru: 'Фасад здания школы №43, флаг Узбекистана и пандус у входа',
      en: 'Facade of School No. 43 with the flag of Uzbekistan and an entrance ramp',
    },
  },
  fasad2: {
    src: '/images/fasad-2.jpg',
    category: 'bino',
    width: 1280,
    height: 720,
    alt: {
      uz: 'Maktab kirish qismi va “Mustaqillikning 35 yilligi” banneri',
      ru: 'Вход в школу и баннер «35 лет Независимости»',
      en: 'School entrance and the “35 years of Independence” banner',
    },
  },
  fasad3: {
    src: '/images/fasad-3.jpg',
    category: 'bino',
    width: 1280,
    height: 720,
    alt: {
      uz: '“43-MAKTAB” yozuvi bilan bino old ko‘rinishi',
      ru: 'Фронтальный вид здания с надписью «43-MAKTAB»',
      en: 'Front view of the building with the “43-MAKTAB” sign',
    },
  },
  hovli: {
    src: '/images/hovli-kocha.jpg',
    category: 'hovli',
    width: 1280,
    height: 720,
    alt: {
      uz: 'Ko‘cha bo‘ylab to‘siq, gul tuvaklari va qarag‘aylar — obodonlashtirilgan hudud',
      ru: 'Ограждение вдоль улицы, цветочные вазоны и сосны — благоустроенная территория',
      en: 'Fence along the street, flower planters and pines — landscaped grounds',
    },
  },
  foye1: {
    src: '/images/foye-1.jpg',
    category: 'foye',
    width: 1280,
    height: 720,
    alt: {
      uz: 'Maktab kirish zali — shior devori va turniket',
      ru: 'Входной холл школы — стена с девизом и турникет',
      en: 'School entrance hall with the motto wall and a turnstile',
    },
  },
  foye2: {
    src: '/images/foye-2.jpg',
    category: 'foye',
    width: 1280,
    height: 720,
    alt: {
      uz: 'Shior devori: “Taraqqiyotning asosi — bilim va ilm...”',
      ru: 'Стена с девизом: «Основа развития — знания и наука...»',
      en: 'Motto wall: “The basis of progress is knowledge and learning...”',
    },
  },
  foye3: {
    src: '/images/foye-3.jpg',
    category: 'foye',
    width: 1280,
    height: 720,
    alt: {
      uz: 'Davlat ramzlari va Konstitutsiya stendlari bilan foye',
      ru: 'Фойе со стендами государственных символов и Конституции',
      en: 'Foyer with state symbols and Constitution display stands',
    },
  },
  yolak: {
    src: '/images/yolak.jpg',
    category: 'infratuzilma',
    width: 720,
    height: 1280,
    alt: {
      uz: 'Koridor — sariq taktil yo‘lak va tutqichlar (inklyuziv muhit)',
      ru: 'Коридор — жёлтая тактильная линия и поручни (инклюзивная среда)',
      en: 'Corridor with a yellow tactile guide line and handrails (inclusive environment)',
    },
  },
} satisfies Record<string, SchoolImage>

export const galleryImages: SchoolImage[] = [
  images.fasad1,
  images.fasad3,
  images.fasad2,
  images.foye1,
  images.foye2,
  images.foye3,
  images.yolak,
  images.hovli,
]
