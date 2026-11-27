# VAZIFA: Buxoro viloyati 43-maktab uchun ko'p sahifali rasmiy veb-sayt (React + Vite)

Sen tajribali senior frontend dasturchi va UI/UX dizaynersan. Joriy papkada (`school-43`) Vite + React + TypeScript loyihasi bor. Shu loyihada **to'liq ishlaydigan, ko'p sahifali, ko'p ma'lumotli, "diplomatik" uslubdagi** maktab saytini quradigan bo'lasan. Ishni bosqichma-bosqich bajar, har bosqichdan keyin `npm run build` xatosiz o'tishini tekshir va xatolarni o'zing tuzat. Mendan tasdiq so'rab to'xtama — oxirigacha yetkaz.

---

## 1. MAKTAB HAQIDA ANIQ MA'LUMOTLAR (faqat shulardan foydalan)

| Maydon | Qiymat |
|---|---|
| Nomi | 43-umumta'lim maktabi (fasadda: "43-MAKTAB") |
| Hudud | Buxoro viloyati, O'zbekiston |
| Tashkil topgan yili | 1991 |
| O'quvchilar soni | 285 nafar |
| Sinflar soni | 12 ta |
| Bino maydoni | 1170 m² |
| Direktor | Fayzillayeva Maxfuza |
| Mas'ul ma'mur / maslahatchi | Kamolova Marxabo |
| Telefon | +998 99 712 11 41 (`tel:+998997121141`) |
| Direktor Telegram | https://t.me/Buxoro_t_43 |
| Xarita (Yandex) | https://yandex.uz/maps/-/CXgDrUPH |

**MUHIM QOIDA:** Yuqorida yo'q bo'lgan har qanday fakt (aniq manzil, o'qituvchilar ismlari, yangiliklar, yutuqlar, dars jadvali, e-mail va h.k.) uchun **o'ylab topilgan ma'lumotni haqiqatdek yozma**. Ularni `src/data/*.ts` fayllarida namuna sifatida yarat va har birini `placeholder: true` bayrog'i bilan belgila; UI'da esa adminga ko'rinadigan "TODO" izohini koddagi kommentda qoldir. Matn ichida "[to'ldiriladi]" kabi neytral belgilar ishlat.

Rasmlar `public/images/` papkasida (setup skripti ko'chirgan):
- `fasad-1.png`, `fasad-2.png` — bino fasadi ("43-MAKTAB" yozuvi, Mustaqillikning 35 yilligi banneri)
- `hovli-kocha.png` — ko'cha tomondagi to'siq, gul tuvaklari, qarag'aylar
- `foye-1.png`, `foye-2.png`, `foye-3.png` — kirish zali (davlat ramzlari stendlari, turniket, shior devori)
- `yolak.png` — koridor (taktil sariq yo'lak, tutqichlar — inklyuziv muhit)

Agar rasm nomlari boshqacha bo'lsa, `public/images/` ichidagi mavjud fayllarni o'qib, mos ravishda ishlat.

---

## 2. TEXNOLOGIYALAR VA UI KUTUBXONALARI

Asos: **React 18/19 + Vite + TypeScript + React Router v6/v7 + Tailwind CSS v4**.

Quyidagi kutubxonalarning **barchasidan** foydalanilishi shart, lekin ular bir-biri bilan to'qnashmasligi uchun **har biriga aniq rol** ber (bitta komponent turini ikki kutubxonada yozma):

| Kutubxona | Vazifasi saytda |
|---|---|
| **Tailwind CSS v4** | Layout, spacing, ranglar tizimi (asosiy uslub qatlami) |
| **shadcn/ui** | Asosiy komponentlar: Button, Card, Dialog, Sheet (mobil menyu), Tabs, Accordion (FAQ), Badge, Separator, Breadcrumb, NavigationMenu |
| **DaisyUI v5** | Faqat maxsus mavzu (`theme`) va `timeline` (maktab tarixi), `stats` (raqamlar bloki) komponentlari |
| **MUI (Material UI)** | Faqat `DataGrid`/`Table` (o'qituvchilar ro'yxati, dars jadvali) va `Pagination` |
| **Mantine** | Faqat `@mantine/dates` Calendar (tadbirlar kalendari), `@mantine/carousel` (bosh sahifa slayderi) va `@mantine/notifications` (forma yuborilganda xabar) |
| **Headless UI** | Til tanlash (`Listbox`) va galereya lightbox (`Dialog` + `Transition`) |
| **HeroUI** | Aloqa va murojaat formalari (`Input`, `Textarea`, `Select`), `Chip`, `Tooltip` |
| **React Icons** | Barcha ikonkalar (`react-icons/fa6`, `react-icons/md`, `react-icons/lu`) |
| **"Ninna UI"** | npm'da shu nomdagi kutubxonani qidir (`npm view ninna-ui`, `npm search ninna`). Topilsa — dekorativ elementlar uchun ishlat. **Topilmasa — o'rnatma, `README.md`ga izoh yoz va davom et.** |

Qo'shimcha: `react-i18next` + `i18next` (3 til), `framer-motion` (yengil animatsiyalar), `react-helmet-async` (SEO), `clsx` + `tailwind-merge`.

### To'qnashuvlarni oldini olish (majburiy)
1. `src/index.css` da CSS `@layer` tartibini belgila: `@layer theme, base, mantine, mui, components, utilities;`
2. Mantine stillarini `@import "@mantine/core/styles.layer.css";` orqali qatlamda ula.
3. MUI uchun `StyledEngineProvider` (`enableCssLayer`) yoki `injectFirst` ishlat, `CssBaseline` **ishlatma** (Tailwind preflight bilan to'qnashadi).
4. DaisyUI va HeroUI ikkalasi Tailwind plagini — `@plugin` direktivalarini to'g'ri tartibda yoz, DaisyUI'da faqat kerakli komponentlarni yoq (`@plugin "daisyui" { include: timeline, stats; }` yoki shunga o'xshash) va o'z mavzuyingni yarat.
5. Provider'lar `src/providers/AppProviders.tsx` da bitta joyda: `HelmetProvider > MantineProvider > ThemeProvider(MUI) > HeroUIProvider > RouterProvider`.
6. shadcn uchun `components.json` va `@/` alias (`vite.config.ts` + `tsconfig`) sozla.
7. Bundle hajmini kamaytirish uchun sahifalarni `React.lazy` + `Suspense` bilan yukla, `vite.config.ts` da `manualChunks` orqali mui / mantine / heroui ni alohida chunklarga ajrat.

---

## 3. DIZAYN: "DIPLOMATIK" USLUB

Rasmiy, davlat muassasasiga xos, ishonchli va nafis ko'rinish (elchixona / vazirlik saytlari kabi):

- **Ranglar:** to'q ko'k (navy) `#0B2545` asosiy; oltin `#C9A227` aksent; oq `#FFFFFF` va fil suyagi `#F8F6F0` fon; davlat bayrog'i ohanglari (`#0099B5` havorang, `#1EB53A` yashil) faqat ingichka chiziq va ramzlarda.
- **Shriftlar:** sarlavhalar — `Cormorant Garamond` yoki `Playfair Display` (serif); matn — `Inter` yoki `Source Sans 3`. Google Fonts orqali, `font-display: swap`. O'zbek lotin harflari (oʻ, gʻ) to'g'ri ko'rinishini tekshir.
- **Elementlar:** ingichka oltin chegara chiziqlari, sarlavha ostidagi oltin ajratgich ornament, gerb/bayroq ohangidagi yuqori yupqa tasma (top bar), ko'p bo'sh joy (whitespace), soya kam, burchaklar kichik (`rounded-md`).
- **Header:** yuqori tasma (telefon, Telegram, til tanlash) + asosiy navbar (logotip "43" monogramma — SVG o'zing chiz, maktab nomi, menyu). Scroll'da yopishqoq va shaffoflashadi.
- **Footer:** 4 ustun — maktab haqida qisqacha, tezkor havolalar, aloqa, xarita mini-kartochka; pastda © 1991–{joriy yil}.
- Animatsiyalar faqat yengil (fade/slide), `prefers-reduced-motion` ni hurmat qil.
- To'liq **responsive** (360px dan 1920px gacha), **qorong'i rejim** ixtiyoriy (navy fonli).
- **Accessibility (WCAG 2.1 AA):** kontrast, `alt` matnlar, klaviatura navigatsiyasi, `aria-*`, "Asosiy kontentga o'tish" havolasi. Maktabning o'zida inklyuziv muhit borligini (pandus, taktil yo'lak) hisobga olib, saytda ham **"Maxsus imkoniyatlar" paneli** bo'lsin: shrift kattalashtirish, yuqori kontrast, kulrang rejim.

---

## 4. SAHIFALAR (React Router, har biri alohida fayl `src/pages/`)

1. **`/` Bosh sahifa** — Hero (fasad rasmi, nom, shior "Taraqqiyotning asosi — bilim va ilm"), Mantine carousel, raqamlar bloki (DaisyUI stats: 1991, 285, 12, 1170 m²; sanoq animatsiyasi), direktor murojaati, so'nggi yangiliklar (3 ta karta), yaqin tadbirlar, galereyadan parcha, xarita va aloqa CTA.
2. **`/maktab-haqida`** — tarix (DaisyUI timeline: 1991-yildan), missiya va qadriyatlar, raqamlar, infratuzilma qisqacha.
3. **`/rahbariyat`** — direktor va mas'ul ma'mur kartalari (rasm o'rniga monogramma avatar), qabul kunlari [to'ldiriladi].
4. **`/oqituvchilar`** — MUI jadval: F.I.Sh., fan, toifa, staj (namuna ma'lumot, `placeholder: true`), qidiruv va filtr.
5. **`/yangiliklar`** va **`/yangiliklar/:slug`** — ro'yxat (MUI Pagination), kategoriya filtri (HeroUI Chip), batafsil sahifa.
6. **`/tadbirlar`** — Mantine Calendar, tanlangan kun tadbirlari.
7. **`/qabul`** — 1-sinfga qabul tartibi, kerakli hujjatlar ro'yxati, bosqichlar (stepper), FAQ (shadcn Accordion). Rasmiy qabul my.gov.uz orqali bo'lishini eslatib o't, lekin aniq sanalarni o'ylab topma.
8. **`/oquvchilarga`** — dars jadvali (MUI jadval, sinf tanlash bilan), to'garaklar, olimpiadalar, kutubxona.
9. **`/ota-onalarga`** — maslahatlar, ota-onalar qo'mitasi, xavfsizlik qoidalari, murojaat tartibi.
10. **`/infratuzilma`** — sinfxonalar, sport zali, oshxona, **inklyuziv muhit** (taktil yo'lak, pandus, tutqichlar — `yolak.png`, `fasad-1.png`), obodonlashtirish (`hovli-kocha.png`).
11. **`/galereya`** — kategoriyalar (Bino, Foye, Hovli, Tadbirlar), masonry grid, Headless UI lightbox (klaviatura ← → Esc).
12. **`/hujjatlar`** — me'yoriy hujjatlar, ichki tartib qoidalari (PDF havolalar uchun joy).
13. **`/aloqa`** — telefon, Telegram, Yandex xarita (`iframe` embed yoki havola tugmasi), HeroUI forma (ism, telefon `+998` mask, mavzu, xabar) + validatsiya; yuborishda Mantine notification ("Murojaatingiz qabul qilindi"). Backend yo'q — formani `mailto:`/Telegram havolasiga yoki konsolga yo'naltir va kodda TODO qoldir.
14. **`/savollar`** — FAQ.
15. **`*` 404** — diplomatik uslubdagi "Sahifa topilmadi".

Har bir sahifada: `Breadcrumb`, sahifa sarlavhasi bloki (oltin ajratgich bilan), `react-helmet-async` orqali `title` va `meta description`.

---

## 5. KO'P TILLILIK

`react-i18next`: **uz (lotin, asosiy)**, **ru**, **en**. Barcha UI matnlari `src/locales/{uz,ru,en}/translation.json` da. Tanlangan til `localStorage` da saqlansin. Ma'lumot fayllarida (`news.ts` va h.k.) maydonlar `{ uz, ru, en }` ko'rinishida.

---

## 6. LOYIHA TUZILMASI

```
src/
  assets/            # logo SVG, ornamentlar
  components/
    ui/              # shadcn komponentlari
    layout/          # Header, TopBar, Footer, Layout, AccessibilityPanel
    common/          # PageHeader, SectionTitle, StatCounter, NewsCard, GoldDivider
  data/              # school.ts (aniq faktlar), news.ts, events.ts, teachers.ts, schedule.ts, gallery.ts, faq.ts
  locales/           # uz, ru, en
  pages/             # har bir sahifa
  providers/         # AppProviders.tsx
  lib/               # utils.ts (cn), i18n.ts
  router.tsx
  main.tsx
  index.css
```

`src/data/school.ts` — 1-bo'limdagi aniq faktlarning yagona manbai; saytning hamma joyida raqamlar shu fayldan olinsin.

---

## 7. SIFAT VA YAKUN

- TypeScript `strict`, ESLint xatosiz.
- `npm run build` muvaffaqiyatli o'tsin; Lighthouse maqsadi: Performance ≥ 85, Accessibility ≥ 95, SEO ≥ 95.
- Rasmlar `loading="lazy"`, `width/height` belgilangan.
- `public/` ga `favicon.svg` ("43" monogramma), `robots.txt`, `sitemap.xml`, `manifest.webmanifest` qo'sh.
- `index.html`: `lang="uz"`, Open Graph teglari (fasad rasmi bilan).
- **`README.md`** (o'zbek tilida): ishga tushirish (`npm install`, `npm run dev`, `npm run build`), ma'lumotlarni qayerdan tahrirlash, `placeholder: true` bo'lgan barcha joylar ro'yxati, hosting bo'yicha qisqa yo'riqnoma (Netlify / Vercel / oddiy hosting — `dist/` papkani yuklash, SPA uchun `_redirects` yoki `.htaccess` fayli).

Ish tugagach menga qisqacha hisobot ber: nima qilindi, qaysi kutubxona qayerda ishlatildi, qaysi ma'lumotlar to'ldirilishi kerak, "Ninna UI" topildimi yoki yo'qmi.
