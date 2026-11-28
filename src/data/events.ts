import type { Localized } from './school'

export interface SchoolEvent {
  date: string // ISO: YYYY-MM-DD
  title: Localized
  time?: string
  place?: Localized
  /** DIQQAT: NAMUNA tadbirlar — haqiqiylari bilan almashtiring. */
  placeholder: true
}

// TODO(admin): tadbirlar kalendari namunaviy. Haqiqiy sanalar bilan yangilang.
export const events: SchoolEvent[] = [
  {
    date: '2026-01-14',
    time: '09:00',
    placeholder: true,
    title: {
      uz: 'Vatan himoyachilari kuniga bag‘ishlangan tadbir',
      ru: 'Мероприятие ко Дню защитников Родины',
      en: 'Event dedicated to Defenders of the Homeland Day',
    },
    place: { uz: 'Akt zali', ru: 'Актовый зал', en: 'Assembly hall' },
  },
  {
    date: '2026-02-21',
    time: '10:00',
    placeholder: true,
    title: {
      uz: 'Ona tili bayrami',
      ru: 'Праздник родного языка',
      en: 'Mother Language Day',
    },
  },
  {
    date: '2026-03-21',
    placeholder: true,
    title: { uz: 'Navro‘z bayrami', ru: 'Праздник Навруз', en: 'Navruz celebration' },
    place: { uz: 'Maktab hovlisi', ru: 'Школьный двор', en: 'Schoolyard' },
  },
  {
    date: '2026-05-09',
    placeholder: true,
    title: {
      uz: 'Xotira va qadrlash kuni',
      ru: 'День памяти и почестей',
      en: 'Day of Memory and Honour',
    },
  },
  {
    date: '2026-05-25',
    time: '11:00',
    placeholder: true,
    title: {
      uz: 'So‘nggi qo‘ng‘iroq tantanasi',
      ru: 'Праздник последнего звонка',
      en: 'Last Bell ceremony',
    },
    place: { uz: 'Maktab hovlisi', ru: 'Школьный двор', en: 'Schoolyard' },
  },
]
