export interface NavLink {
  to: string
  key: string // i18n: nav.<key>
}

export interface NavGroup {
  key: string // i18n: nav.groups.<key>
  links: NavLink[]
}

export const HOME: NavLink = { to: '/', key: 'home' }

export const navGroups: NavGroup[] = [
  {
    key: 'school',
    links: [
      { to: '/maktab-haqida', key: 'about' },
      { to: '/rahbariyat', key: 'leadership' },
      { to: '/infratuzilma', key: 'infrastructure' },
      { to: '/hujjatlar', key: 'documents' },
    ],
  },
  {
    key: 'education',
    links: [
      { to: '/oqituvchilar', key: 'teachers' },
      { to: '/oquvchilarga', key: 'students' },
      { to: '/ota-onalarga', key: 'parents' },
      { to: '/qabul', key: 'admission' },
    ],
  },
  {
    key: 'press',
    links: [
      { to: '/yangiliklar', key: 'news' },
      { to: '/tadbirlar', key: 'events' },
      { to: '/galereya', key: 'gallery' },
    ],
  },
  {
    key: 'info',
    links: [
      { to: '/aloqa', key: 'contact' },
      { to: '/savollar', key: 'faq' },
    ],
  },
]

export const allLinks: NavLink[] = [HOME, ...navGroups.flatMap((g) => g.links)]
