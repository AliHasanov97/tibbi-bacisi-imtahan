# Tibbi Bacısı — İmtahan Bankı (Next.js)

«Tibbi bacısı ixtisası üzrə nümunəvi test sualları» kitabçasının 1001 sualı əsasında qurulmuş statik imtahan saytı. Məlumat mənbəyi layihənin kökündəki `questions.json` faylıdır (SQL yoxdur).

## Xüsusiyyətlər

- **Ana səhifə** — bank statistikası, 7 bölmə üzrə kartlar, qarışıq imtahan düyməsi.
- **İmtahan (`/exam`)** — bölmə seçimi, sual sayı (10 / 20 / 50 / hamısı), **özəl sual aralığı (məs. № 100–250)**, qarışdırma, iki rejim:
  - *Öyrənmə* — cavabdan dərhal sonra doğru/səhv və izah göstərilir;
  - *İmtahan* — cavablar sərbəst dəyişilir, izahlar nəticədə açılır.
  - Sual palitrası, klaviatura qısayolları (A–E / 1–5, ← →, Enter), taymer, sessiyanın `localStorage`-da saxlanması, son 10 nəticə tarixçəsi.
  - Nəticə ekranı: faiz, doğru/səhv/boş sayı, “səhv və boş / hamısı / doğru” filtrləri ilə sualların izahlı təhlili.
- **Sual bankı (`/browse`)** — 1001 sual içində axtarış, bölmə filtri, cavabın və izahın açılıb-yığılması, səhifələmə.
- **PDF yükləmə** — imtahan nəticəsi (xülasə + sualların təhlili) və sual bankı (cari filtr üzrə, düzgün cavablar yaşıl işarələnməklə, izahlarla) `jsPDF` vasitəsilə PDF kimi yüklənir.
- **Mobil responsivlik** — header, hero, imtahan, nəticə və sual bankı 320–768 px ölçülər üçün uyğunlaşdırılıb.
- Bütün 1001 sualın cavabı kitabın arxasındakı rəsmi cavab açarına (124–126-cı səhifələr) əsasən verilib. 18 sualda çap olunmuş izah rəsmi açarla uzlaşmır; belə hallarda da rəsmi açar əsas götürülür, izah isə kitabdakı kimi saxlanılır.

## İşə salma

```bash
npm install
npm run dev      # http://localhost:3000
```

Production:

```bash
npm run build
npm start
```

## Məlumatın yenilənməsi

Kök qovluqdaki `../questions.json` dəyişdikdə:

```bash
npm run sync-data   # ../questions.json → src/data/questions.json
```

`dev` və `build` əmrlərindən əvvəl bu skript avtomatik işləyir (`predev`, `prebuild`).

## Struktur

```
web/
├─ scripts/sync-data.mjs        # questions.json-u layihəyə kopyalayır
├─ src/
│  ├─ app/
│  │  ├─ page.tsx               # ana səhifə
│  │  ├─ exam/page.tsx          # imtahan
│  │  ├─ browse/page.tsx        # sual bankı
│  │  ├─ layout.tsx
│  │  └─ globals.css
│  ├─ components/
│  │  ├─ Navbar.tsx
│  │  ├─ ExamClient.tsx
│  │  └─ BrowseClient.tsx
│  ├─ lib/
│  │  ├─ types.ts
│  │  └─ data.ts
│  └─ data/questions.json       # sinxronlaşdırılmış məlumat
```

## Texnologiyalar

Next.js 16 (App Router, Turbopack), React 19, TypeScript, təmiz CSS. Heç bir xarici UI/şrift/CDN asılılığı yoxdur.
