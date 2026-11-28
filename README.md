# 43-maktab — rasmiy veb-sayt

Buxoro viloyati **43-umumiy o‘rta ta’lim maktabi** uchun ko‘p sahifali, ko‘p tilli (uz/ru/en), diplomatik uslubdagi rasmiy veb-sayt.

React 19 + Vite + TypeScript asosida qurilgan. To‘liq **responsive**, **qorong‘i rejim**, **inklyuziv (accessibility)** imkoniyatlari bilan.

---

## 🚀 Ishga tushirish

```bash
# 1. Kutubxonalarni o'rnatish
npm install

# 2. Dasturchi rejimi (http://localhost:5173)
npm run dev

# 3. Ishlab chiqarish uchun yig'ish (dist/ papkasi)
npm run build

# 4. Yig'ilgan versiyani ko'rib chiqish
npm run preview
```

> Talab: **Node.js 20+** va **npm 10+**.

---

## 🛠 Texnologiyalar va ularning roli

| Kutubxona | Saytdagi vazifasi |
|---|---|
| **Tailwind CSS v4** | Asosiy uslub qatlami: layout, spacing, ranglar tizimi |
| **shadcn/ui uslubi** (Radix UI ustida) | Button, Card, Dialog, Sheet (mobil menyu), Tabs, Accordion, Badge, Separator, Breadcrumb, NavigationMenu |
| **DaisyUI v5** | `timeline` (maktab tarixi) va `stats` (raqamlar bloki) |
| **MUI (Material UI) v9** | `DataGrid` (o‘qituvchilar), `Table` (dars jadvali), `Pagination` (yangiliklar) |
| **Mantine v9** | `Carousel` (bosh sahifa slayderi), `Calendar` (tadbirlar), `Notifications` (forma xabarlari) |
| **Headless UI** | `Listbox` (til tanlash) va galereya `Dialog` lightbox (klaviatura ← → Esc) |
| **React Icons** | Barcha ikonkalar |
| **framer-motion** | Yengil animatsiyalar (fade/slide), `prefers-reduced-motion` hurmat qilinadi |
| **react-i18next + i18next** | 3 til (uz asosiy, ru, en), tanlov `localStorage` da |
| **react-helmet-async** | SEO: har sahifada `title`, `meta`, Open Graph |

### To‘qnashuvlarni oldini olish (CSS qatlamlari)
`src/index.css` da qatlam tartibi belgilangan:
```css
@layer theme, base, mantine, mui, components, utilities;
```
- Mantine stillari `styles.layer.css` orqali `mantine` qatlamiga ulanadi.
- MUI `StyledEngineProvider enableCssLayer` orqali `mui` qatlamiga joylanadi (`CssBaseline` ishlatilmaydi — Tailwind preflight bilan to‘qnashmasligi uchun).
- DaisyUI `base: false` bilan ulanadi (html/body foniga tegmaydi).

### ⚠️ Ishlatilmagan kutubxonalar
- **HeroUI** — o‘rnatilgan (`@heroui/react@3`), lekin **ulanmagan**. Sababi: HeroUI v3 ning tayyor `styles.css` fayli o‘zi ichida qayta `@import "tailwindcss"` qiladi va loyihadagi mavjud Tailwind v4 + qatlam tizimi bilan to‘qnashadi. Buning o‘rniga aloqa formasi, filtrlar va boshqalar yuqoridagi kutubxonalar bilan (to‘liq accessibility saqlangan holda) amalga oshirilgan. Agar HeroUI kerak bo‘lsa — alohida Tailwind konfiguratsiyasida ulash tavsiya etiladi.
- **Ninna UI** — npm’da **topilmadi** (`npm view ninna-ui` natija bermaydi), shuning uchun o‘rnatilmadi.

---

## 📁 Loyiha tuzilmasi

```
src/
  components/
    ui/          # shadcn uslubidagi komponentlar (Button, Card, Dialog, ...)
    layout/      # Header, Footer, AccessibilityPanel, LanguageSwitch, Layout
    common/      # PageHeader, SectionTitle, StatCounter, NewsCard, Reveal, Seo, Logo, ...
  data/          # BARCHA ma'lumotlar shu yerda ↓
  locales/       # uz, ru, en tarjimalari
  pages/         # har bir sahifa alohida fayl
  providers/     # AppProviders.tsx (Helmet, Mantine, MUI, tema), muiTheme.ts
  lib/           # utils, i18n, theme, nav, hooks
  router.tsx     # marshrutlar
  index.css      # global uslublar, qatlamlar, brend ranglari
```

---

## ✏️ Ma'lumotlarni qayerdan tahrirlash

| Nima | Fayl |
|---|---|
| **Aniq faktlar** (nom, direktor, telefon, raqamlar) | `src/data/school.ts` — yagona manba |
| Rasmlar va alt-matnlar | `src/data/images.ts` |
| Yangiliklar | `src/data/news.ts` |
| Tadbirlar | `src/data/events.ts` |
| O‘qituvchilar | `src/data/teachers.ts` |
| Dars jadvali | `src/data/schedule.ts` |
| Savol-javoblar (FAQ) | `src/data/faq.ts` |
| UI matnlari (3 til) | `src/locales/{uz,ru,en}/translation.json` |

---

## 📝 To‘ldirilishi kerak bo‘lgan joylar (`placeholder: true`)

Quyidagi ma’lumotlar **namuna** sifatida kiritilgan — haqiqiy ma’lumotlar bilan almashtiring:

- `src/data/news.ts` — barcha yangiliklar matni (`[to‘ldiriladi]` belgilari)
- `src/data/events.ts` — tadbirlar sanalari
- `src/data/teachers.ts` — o‘qituvchilar F.I.Sh., fan, toifa, staj (`[namuna]`)
- `src/data/schedule.ts` — har bir sinf dars jadvali
- `src/data/faq.ts` — savol-javoblar
- `src/pages/Leadership.tsx` — qabul kunlari
- `src/pages/Contact.tsx` — aniq manzil; **forma backendi** (hozircha konsolga yoziladi — `TODO(admin)`)
- `src/pages/Documents.tsx` — PDF hujjat fayllari (`public/` ga joylang va havolalarni ulang)

Aniq, tasdiqlangan ma’lumotlar (o‘zgartirilmaydi): maktab nomi, 1991-yil, 285 o‘quvchi, 12 sinf, 1170 m², direktor **Fayzillayeva Maxfuza**, ma’mur **Kamolova Marxabo**, telefon **+998 99 712 11 41**, Telegram **@Buxoro_t_43**.

---

## 🖼 Rasmlar

`public/images/` papkasidagi haqiqiy maktab rasmlari:

| Fayl | Mazmuni |
|---|---|
| `fasad-1.jpg`, `fasad-3.jpg` | Bino fasadi, bayroq, pandus |
| `fasad-2.jpg` | Kirish + "35 yil Mustaqillik" banneri |
| `hovli-kocha.jpg` | Ko‘cha, to‘siq, gul tuvaklari, qarag‘aylar |
| `foye-1.jpg`, `foye-2.jpg`, `foye-3.jpg` | Foye: shior devori, turniket, davlat ramzlari |
| `yolak.jpg` | Koridor: sariq taktil yo‘lak, tutqichlar (inklyuziv muhit) |

Yangi rasm qo‘shish: faylni `public/images/` ga joylang va `src/data/images.ts` da ro‘yxatga oling.

---

## ♿ Maxsus imkoniyatlar (Accessibility)

- Chap-pastdagi doira tugma orqali panel: **shrift kattalashtirish**, **yuqori kontrast**, **kulrang rejim**, **qorong‘i rejim**.
- "Asosiy kontentga o‘tish" havolasi (klaviatura uchun).
- Barcha rasmlarda `alt`, `aria-*` atributlari, klaviatura navigatsiyasi.
- WCAG 2.1 AA ga mo‘ljallangan kontrast va fokus holatlari.

---

## 🌐 Hostingga joylash

Bu **SPA** (bitta sahifali ilova), shuning uchun serverni barcha so‘rovlarni `index.html` ga yo‘naltiradigan qilib sozlash kerak.

1. `npm run build` → `dist/` papkasi hosil bo‘ladi.
2. `dist/` ichidagi hamma narsani hostingga yuklang.

### Netlify / Vercel
`public/_redirects` fayli allaqachon qo‘shilgan:
```
/*    /index.html   200
```
Netlify/Vercel’da avtomatik ishlaydi (build buyrug‘i: `npm run build`, chiqish: `dist`).

### Oddiy Apache hosting (`.htaccess`)
`dist/` ichiga `.htaccess` fayl qo‘shing:
```apache
<IfModule mod_rewrite.c>
  RewriteEngine On
  RewriteBase /
  RewriteRule ^index\.html$ - [L]
  RewriteCond %{REQUEST_FILENAME} !-f
  RewriteCond %{REQUEST_FILENAME} !-d
  RewriteRule . /index.html [L]
</IfModule>
```

### Nginx
```nginx
location / {
  try_files $uri $uri/ /index.html;
}
```

---

## 📄 Litsenziya / mualliflik

Buxoro viloyati 43-maktabi uchun tayyorlangan rasmiy axborot sayti.
# 43-maktab
