# Tibbi Bacısı — İmtahan Bankı

«Tibbi bacısı ixtisası üzrə nümunəvi test sualları» kitabçası əsasında hazırlanmış rəqəmsal imtahan bankı: **1001 sual**, **7 bölmə**, izahlar, iki rejimli sınaq imtahanları, PDF yükləmə və mobil cihazlara uyğun müasir interfeys.

Layihə **SQL verilənlər bazası olmadan** işləyir — bütün məlumat statik JSON faylındadır, sayt isə Next.js əsasında qurulub və Docker ilə asanlıqla yerləşdirilir.

![Ana səhifə](docs/screenshots/home-desktop.png)

## Mündəricat

- [Xüsusiyyətlər](#xüsusiyyətlər)
- [Ekran görüntüləri](#ekran-görüntüləri)
- [Texnologiyalar](#texnologiyalar)
- [Layihənin strukturu](#layihənin-strukturu)
- [Sürətli başlanğıc (lokal)](#sürətli-başlanğıc-lokal)
- [Docker ilə işə salma](#docker-ilə-işə-salma)
- [Məlumat bazası (JSON)](#məlumat-bazası-json)
- [Bölmələr](#bölmələr)
- [Məlumatın hazırlanma prosesi](#məlumatın-hazırlanma-prosesi)
- [Cavab açarı və qeydlər](#cavab-açarı-və-qeydlər)
- [PDF ixracı](#pdf-ixracı)
- [Klaviatura qısayolları](#klaviatura-qısayolları)
- [Məhdudiyyətlər və gələcək ideyalar](#məhdudiyyətlər-və-gələcək-ideyalar)
- [Lisenziya və istinadlar](#lisenziya-və-istinadlar)

## Xüsusiyyətlər

### İmtahan (`/exam`)

- **Bölmə seçimi** — 7 bölmədən birini, bir neçəsini və ya hamısını seçmək.
- **Sual sayı** — hazır variantlar (10 / 20 / 50 / hamısı) və **“Özün seç”** ilə istənilən say (1–mövcud sual sayı).
- **Sual aralığı** — “Sual aralığını özün seç” açarı ilə № başlanğıc və № son daxil edərək yalnız həmin aralıqdakı sualları götürmək (məs. 100–250). Səhv aralıqda canlı xəta mesajı göstərilir.
- **Qarışdırma** — sualları təsadüfi sıraya salmaq və ya kitab sırası ilə saxlamaq.
- **Üç rejim:**
  - **Öyrənmə** — variant seçilən kimi düzgün/səhv cavab və izah dərhal göstərilir.
  - **İmtahan** — suallar bir-bir göstərilir, cavabları sərbəst dəyişmək olar; düzgün cavablar və izahlar yalnız nəticədə açılır.
  - **Real imtahan** (aşağıya bax) — 60 qarışıq test sualı alt-alta.
- **İstənilən an yekunlaşdırma** — həm yuxarıda, həm də sual palitrasında “Sınağı yekunlaşdır / İmtahanı yekunlaşdır” düyməsi həmişə aktivdir; təsdiq pəncərəsi yoxdur, cavabsız suallar “boş” sayılır.
- **Sual palitrası** — cavablandırılmış, cari və boş sualları görmək və istənilən suala keçmək.
- **Taymer və irəliləyiş zolağı.**
- **Sessiyanın saxlanması** — aktiv imtahan `localStorage`-da saxlanılır, səhifə yenilənsə belə davam etdirilir.
- **Nəticə tarixçəsi** — son 10 cəhd (faiz, düzgün sayı, vaxt, bölmələr) cihazda saxlanılır.
- **Nəticə ekranı** — faiz halqası, düzgün/səhv/boş statistikası, “Səhv və boş / Hamısı / Doğru” filtrləri ilə sualların izahlı təhlili.
- **Nəticəni PDF kimi yükləmə** — bax: [PDF ixracı](#pdf-ixracı).

### Real imtahan rejimi (`/exam?rejim=real`)

- **60 qarışıq test sualı** — bütün 7 bölmədən təsadüfi seçilir.
- **Suallar alt-alta** — bütün suallar bir səhifədə, kağız imtahanı kimi ardıcıl göstərilir; cavabları sərbəst dəyişmək olar.
- **5 açıq sual** — tezliklə əlavə olunacaq; hələlik rejim yalnız 60 test sualı ilə işləyir.
- **Taymer, cavablandırılan sualların sayı** və istənilən an “İmtahanı yekunlaşdır” imkanı.
- Yekunlaşdırdıqdan sonra adi nəticə ekranı: faiz, düzgün/səhv/boş statistikası, izahlı təhlil və PDF yükləmə.
- Ana səhifədəki **“Real imtahana başla →”** düyməsi və ya `/exam` səhifəsindəki rejim seçimi ilə açılır.

### Sual bankı (`/browse`)

İki sekme var:

- **Test sualları (1001)** — tam mətn axtarışı (sual, variantlar, izah, nömrə), bölməyə görə filtr, səhifələmə (15 sual/səhifə), cavabın və izahın açılıb-yığılması, səhifədəki bütün cavabları bir kliklə göstərmək, **PDF yükləmə** (cari filtr üzrə, düzgün cavablar işarələnməklə).
- **Açıq suallar (151)** — kitabın 127–140-cı səhifələrindəki açıq suallar (1–152 nömrələri, kitabda 12 nömrə buraxılıb). Hər sualın altında **nümunəvi cavab** var; axtarış sual, cavab və nömrə üzrə işləyir; səhifədəki cavabları toplu göstərmək və **açıq sualları PDF kimi yükləmək** mümkündür. Açıq suallar hələlik **imtahan rejimlərinə daxil edilməyib** — yalnız sual bankında göstərilir.

### Peşə bacarıqları (`/skills`)

Kitabın 141–156-cı səhifələrindəki “Tibb bacıları və feldşerlər üçün müsahibə mərhələsində soruşulacaq peşə bacarıqları” bölməsi əsasında **6 ayrı mövzu**:

| № | Mövzu | Səhifələr |
|---|---|---|
| 1 | Mil arteriyası üzərində nəbzi təyin etmə bacarığı | 141–142 |
| 2 | Arterial təzyiqi ölçmə bacarığı (Korotkov üsulu, ambulator və ev ölçmələri) | 142–144 |
| 3 | Dərialtı inyeksiyaların icra edilmə texnikası | 144–145 |
| 4 | Əzələ-daxili inyeksiyanın icra edilmə texnikası | 145–149 |
| 5 | Vena daxili inyeksiyanın icra edilmə texnikası | 149–153 |
| 6 | Dəriniçi inyeksiyanın icra edilmə texnikası (18.11.2014 əlavəsi) | 153–156 |

- `/skills` — bütün mövzuların kart şəklində siyahısı.
- `/skills/[slug]` — hər mövzu üçün ayrıca səhifə: **mövzuya uyğun metodiki SVG illüstrasiya**, nəzəri izah, təchizat cədvəlləri, addım-addım icra ardıcıllığı, əlavələr və qeydlər, əvvəlki/növbəti mövzu keçidləri.
- Hər mövzu üçün ayrıca çəkilmiş 6 metodiki sxem `web/public/skills/` qovluğundadır: nəbz palpasiyası, Korotkov üsulu ilə təzyiq ölçmə, dərialtı, əzələdaxili, venadaxili və dəriniçi inyeksiya texnikaları.

### Ümumi

- **1001 sualın hamısı** kitabın arxasındakı rəsmi cavab açarına uyğundur.
- **Dizayn** — `kontakt-ui` layihəsinin vizual dili əsasında: Montserrat şrifti, tünd header (#303030 / #1b1b1b), brend qırmızısı (#ff003c), açıq boz fon, ağ kartlar.
- **Mobil və tablet responsivliyi** — 320–1180 px ölçülər üçün uyğunlaşdırılmış kompakt header, hero, kartlar, imtahan, nəticə, sual bankı və peşə bacarıqları səhifələri (planşetlərdə 32 px kənar boşluq, telefonlarda 16 px).
- **Xarici asılılıq yoxdur** — şriftlərdən və `jsPDF` kitabxanasından başqa heç bir UI kitabxanası, ikon paketi və ya CDN istifadə olunmur.

## Ekran görüntüləri

| Ana səhifə | İmtahanın qurulması |
|---|---|
| ![Ana səhifə](docs/screenshots/home-desktop.png) | ![İmtahan qur](docs/screenshots/exam-setup.png) |

| Öyrənmə rejimi | Nəticə hesabatı |
|---|---|
| ![Sual ekranı](docs/screenshots/exam-quiz.png) | ![Nəticə](docs/screenshots/result.png) |

| Sual bankı | Mobil görünüş |
|---|---|
| ![Sual bankı](docs/screenshots/browse.png) | ![Mobil](docs/screenshots/mobile-home.png) |

| Real imtahan (60 sual alt-alta) | Real imtahan — mobil |
|---|---|
| ![Real imtahan](docs/screenshots/real-exam.png) | ![Real imtahan mobil](docs/screenshots/mobile-real-exam.png) |

| Açıq suallar (sual bankı) | Peşə bacarıqları |
|---|---|
| ![Açıq suallar](docs/screenshots/open-questions.png) | ![Peşə bacarıqları](docs/screenshots/skills.png) |

| Peşə bacarığı — mövzu səhifəsi | Peşə bacarıqları — mobil |
|---|---|
| ![Mövzu səhifəsi](docs/screenshots/skill-detail.png) | ![Peşə bacarıqları mobil](docs/screenshots/mobile-skills.png) |

## Texnologiyalar

| Təbəqə | İstifadə olunan |
|---|---|
| Framework | **Next.js 16.5.3** (App Router, Turbopack, `output: "standalone"`) |
| UI | **React 19.3.1**, TypeScript 5 |
| Stillər | Təmiz **CSS** (`src/app/globals.css`), Montserrat şrifti `next/font/google` ilə |
| PDF | **jsPDF** + binar olaraq layihəyə daxil edilmiş Montserrat TTF (Azərbaycan hərfləri üçün) |
| Məlumat | Statik JSON (`questions.json`, `data/sehide-*.json`) |
| Yerləşdirmə | Çoxmərhələli **Docker** (node:22-alpine), `docker-compose.yml` |
| Keyfiyyət | `next build` (TypeScript yoxlaması daxil) |

## Layihənin strukturu

```text
Imtahan/
├── README.md                  # Bu fayl
├── Dockerfile                 # Çoxmərhələli production Docker image (repo kökü)
├── .dockerignore
├── docker-compose.yml         # Docker Compose konfiqurasiyası
├── questions.json             # Birləşdirilmiş 1001 test sualı (əsas məlumat faylı)
├── acik-suallar.json          # 151 açıq sual + nümunəvi cavablar (səh. 127–140)
├── netice.md                  # Transkripsiya hesabatı, qeydlər və açarla tutuşdurma
├── data/
│   ├── cavab_acari.json       # Rəsmi cavab açarı (1–1001)
│   ├── sehide-001.json …      # Səhifə üzrə strukturlaşdırılmış test sualları (123 fayl)
│   ├── acik-suallar-127.json …# Açıq sualların səhifə üzrə faylları (127–140)
│   └── pese-bacariqlari.json  # 6 peşə bacarığı mövzusu (bloklar şəklində)
├── xam/
│   ├── sehide-001.md …        # Səhifə üzrə xam mətn (123 fayl)
│   └── acik-suallar-127.md …  # Açıq sualların xam mətnləri
├── docs/screenshots/          # README üçün ekran görüntüləri
└── web/                       # Next.js tətbiqi
    ├── package.json
    ├── next.config.ts         # output: "standalone"
    ├── scripts/sync-data.mjs  # ../questions.json → src/data/questions.json
    ├── public/skills/*.svg    # 6 peşə bacarığı üçün metodiki illüstrasiyalar
    └── src/
        ├── app/
        │   ├── layout.tsx     # Kök layout, Montserrat, metadata, Navbar, Footer
        │   ├── page.tsx       # Ana səhifə
        │   ├── globals.css    # Bütün dizayn sistemi (Kontakt üslubu + mobil)
        │   ├── exam/page.tsx  # /exam marşrutu
        │   ├── browse/page.tsx# /browse marşrutu (test + açıq suallar)
        │   ├── skills/page.tsx# /skills — peşə bacarıqları siyahısı
        │   └── skills/[slug]/page.tsx # hər mövzu üçün ayrıca səhifə
        ├── components/
        │   ├── Navbar.tsx     # Topbar + tünd header + axtarış + naviqasiya
        │   ├── Footer.tsx     # Xidmət kartları + tünd footer
        │   ├── ExamClient.tsx # İmtahan məntiqi (öyrənmə / imtahan / real imtahan)
        │   └── BrowseClient.tsx # Sual bankı: test sualları, açıq suallar, PDF
        ├── lib/
        │   ├── types.ts       # TypeScript tipləri
        │   ├── data.ts        # Məlumat oxuma: test, açıq suallar, peşə bacarıqları
        │   ├── pdf-export.ts  # Nəticə, sual bankı və açıq suallar PDF generatorları
        │   └── pdf-fonts.ts   # PDF üçün Montserrat (base64 TTF)
        └── data/              # questions.json, acik-suallar.json, pese-bacariqlari.json
```

## Sürətli başlanğıc (lokal)

Tələblər: **Node.js 20+** (tövsiyə: 22 və ya 24) və npm.

```bash
cd web
npm install
npm run dev
```

Brauzerdə aç: **http://localhost:3000**

Production build:

```bash
cd web
npm run build
npm start
```

> `npm run dev` və `npm run build` əmrlərindən əvvəl `predev` / `prebuild` skripti avtomatik işləyir və kök qovluqdaki `questions.json` faylını `web/src/data/questions.json` ünvanına kopyalayır.

## Docker ilə işə salma

Layihənin kök qovluğunda çoxmərhələli (`deps → builder → runner`) **`Dockerfile`** var (Docker build konteksti — repo kökü `.`). Runtime mərhələsi yalnız Next.js `standalone` çıxışını və statik faylları ehtiva edir, konteyner **qeyri-root `nextjs` istifadəçisi** ilə işləyir.

> **Dokploy / PaaS:** standart ayarlarla (Build Type: Dockerfile, Docker File: `Dockerfile`, Docker Context Path: `.`) birbaşa işləyir — Dockerfile repo kökündə yerləşir.

### Docker CLI

```bash
# 1. Image qur (repo kökündən)
docker build -t tibbi-bacisi-imtahan:latest .

# 2. Konteyneri işə sal
docker run -d --name imtahan -p 3000:3000 --restart unless-stopped tibbi-bacisi-imtahan:latest
```

Aç: **http://localhost:3000**

```bash
# Loglara baxmaq
docker logs -f imtahan

# Dayandırmaq və silmək
docker rm -f imtahan
```

### Docker Compose

```bash
docker compose up --build -d     # qur və işə sal
docker compose logs -f           # loglar
docker compose down              # dayandır
```

`docker-compose.yml` konteyneri `3000:3000` portunda yönləndirir. Fərqli port üçün `ports` dəyərini dəyişmək kifayətdir (məs. `"8080:3000"`).

### Docker faylının quruluşu

| Mərhələ | Nə edir |
|---|---|
| `deps` | `web/package.json` və `web/package-lock.json` əsasında `npm ci` |
| `builder` | `web/` mənbəyini və kök `questions.json` faylını kopyalayır, `npm run build` ilə `standalone` çıxışı yaradır |
| `runner` | Yalnız `public`, `.next/standalone` və `.next/static` kopyalanır; `node server.js` işlədilir |

Kök `.dockerignore` faylı `web/node_modules`, `web/.next`, `docs`, `data`, `xam` kimi lazımsız qovluqların build kontekstinə düşməsinin qarşısını alır.

> Build zamanı `next/font/google` Montserrat şriftini endirir — Docker build mühitində internet çıxışı olmalıdır.

## Məlumat bazası (JSON)

### `questions.json`

```json
{
  "basliq": "Tibbi bacısı ixtisası üzrə nümunəvi test sualları",
  "sual_sayi": 1001,
  "bolmeler": ["Bölmə 1", "Bölmə 2", "..."],
  "acar_uygunsuzluqlari": [],
  "esaset": "Bütün cavablar kitabın 124–126-cı səhifələrindəki rəsmi cavab açarına əsasən verilib.",
  "suallar": [
    {
      "id": 774,
      "bolme": "Bölmə 3",
      "sual": "Arterial qanaxmanın müvəqqəti dayandırılmasında hansı üsuldan istifadə olunur?",
      "sual_metni": "1. ...; 2. ...",
      "variantlar": {
        "A": "Buz qovuğunun qoyulması",
        "B": "Ətrafa yuxarı vəziyyət verilməsi",
        "C": "Damarların skelet sümüklərinə sıxılması",
        "D": "Damara tikilməsi",
        "E": "Damar protezinin qoyulması"
      },
      "cavab": "C",
      "izah": "Arterial qanaxmalar zamanı ...",
      "menbe": "səhifə 96",
      "acar_cavabi": "C",
      "acar_ile_uygun": true
    }
  ]
}
```

| Sahə | Təsvir |
|---|---|
| `id` | Sualın nömrəsi (1–1001) |
| `bolme` | Mənsub olduğu bölmə (`Bölmə 1` … `Bölmə 7`) |
| `sual` | Sualın mətni |
| `sual_metni` | Yalnız siyahı tipli suallarda: 1., 2., … maddələri bir sətirdə, `;` ilə ayrılmış |
| `variantlar` | `A`–`E` variantları |
| `cavab` | Düzgün cavab (rəsmi cavab açarına əsasən) |
| `izah` | Kitabdakı izah (Q33-də boşdur) |
| `menbe` | Kitabdakı səhifə (sayt interfeysində göstərilmir, yalnız daxili istinad) |
| `acar_cavabi` | Rəsmi cavab açarındakı hərf |
| `acar_ile_uygun` | `cavab` ilə açarın üst-üstə düşməsi (hamısı `true`) |

### Səhifə üzrə fayllar

- `data/sehide-NNN.json` — hər notebook səhifəsinin sualları ayrıca JSON massivi kimi (123 fayl).
- `xam/sehide-NNN.md` — həmin səhifənin oxunaqlı xam mətni (123 fayl).
- `data/cavab_acari.json` — kitabın 124–126-cı səhifələrindəki rəsmi cavab açarı (`cavablar`: `{ "1": "E", … "1001": "B" }`).

### Məlumatın yenilənməsi

Əsas mənbə kök qovluqdaki `questions.json` faylıdır. Onu dəyişdikdən sonra:

```bash
cd web
npm run sync-data   # ../questions.json → src/data/questions.json
```

## Bölmələr

| Bölmə | Suallar | Say | Başlanğıc səhifəsi |
|---|---|---|---|
| Bölmə 1 | 1–300 | 300 | 1 |
| Bölmə 2 | 301–601 | 301 | 40 (“BÖLMƏ: 2”) |
| Bölmə 3 | 602–858 | 257 | 76 (“BÖLMƏ III”) |
| Bölmə 4 | 859–921 | 63 | 106 (“Bölmə IV”, göz xəstəlikləri) |
| Bölmə 5 | 922–970 | 49 | 115 (“BÖLMƏ V”) |
| Bölmə 6 | 971–990 | 20 | 120 (“Bölmə VI”) |
| Bölmə 7 | 991–1001 | 11 | 122 (“Bölmə VII”) |
| **Cəmi** | **1–1001** | **1001** | |

## Məlumatın hazırlanma prosesi

1. **Fotoşəkillərin oxunması** — notbuk səhifələrinin fotoşəkilləri əsasında hər səhifənin mətni `xam/sehide-NNN.md` faylına köçürülüb.
2. **Strukturlaşdırma** — hər səhifə üçün `data/sehide-NNN.json` yaradılıb; səhifələr arasında bölünən sual/variant/izahlar birləşdirilib.
3. **Cavab açarı** — kitabın 124–126-cı səhifələrindəki rəsmi cədvəl `data/cavab_acari.json` faylına köçürülüb.
4. **Tutuşdurma** — bütün 1001 sualın cavabı rəsmi açarla müqayisə olunub və açara uyğunlaşdırılıb.
5. **Birləşdirmə** — səhifə faylları `questions.json` faylında birləşdirilib, `web/src/data/questions.json` faylına sinxronlaşdırılıb.
6. **Tətbiq** — Next.js saytı JSON üzərində işləyir; heç bir verilənlər bazası serveri tələb olunmur.

Ətraflı iş jurnalı, səhifə-səhifə cədvəl və qeyri-müəyyən oxunuşlar `netice.md` faylındadır.

## Cavab açarı və qeydlər

- **Bütün 1001 sualın cavabı** kitabın arxasındakı rəsmi cavab açarına əsaslanır (`cavab === acar_cavabi`, `acar_uygunsuzluqlari: []`).
- **18 sualda** kitabdakı çap izahı rəsmi açarla uyğun gəlmir (96, 198, 220, 296, 355, 362, 416, 428, 460, 467, 528, 632, 648, 745, 751, 817, 879, 935). Bu suallarda da **rəsmi açar əsas götürülüb**, izah isə kitabdakı kimi saxlanılıb. Müvafiq cədvəl `netice.md`-nin 3-cü bölməsindədir.
- **Q33-ün izahı** kitabda yoxdur; saytda “Bu sual üçün kitabda izah verilməyib.” göstərilir.
- **Siyahı tipli suallar** (18 sual) xüsusi `sual_metni` sahəsi ilə saxlanılır və həm saytda, həm PDF-də nömrəli siyahı kimi göstərilir.
- Bəzi köhnə/çap səhvləri (məs. “kmi”, “qövs lərin”, “qədiyəyə”) məna aydın olduğu üçün kiçik düzəlişlərlə verilib; qeyri-müəyyən oxunuşlar `netice.md`-də qeyd olunub.

## PDF ixracı

PDF-lər brauzerdə, **client-side** `jsPDF` vasitəsilə yaradılır; serverə heç bir sorğu getmir. Azərbaycan hərflərinin (ə, ı, ö, ü, ş, ç, ğ) düzgün göstərilməsi üçün Montserrat şrifti PDF-ə binar olaraq əlavə olunub.

### 1. İmtahan nəticəsi PDF-i

Nəticə ekranındakı **“Nəticəni PDF kimi yüklə”** düyməsi ilə:

- tünd başlıq: tarix, rejim, sual sayı, vaxt, ümumi faiz;
- statistika kartları: düzgün, səhv, boş, ümumi sual;
- bütün sualların təhlili:
  - düzgün cavab **yaşıl** işarələnir (✓ Düzgün cavab);
  - sizin səhv cavabınız **qırmızı** işarələnir (Sizin cavabınız);
  - boş suallar “BOŞ” nişanı ilə göstərilir;
  - hər sualın izahı ayrıca blokda verilir;
- hər səhifədə altlıq və səhifə nömrəsi (`1 / N`).

Fayl adı: `imtahan-neticesi_YYYY-MM-DD_HHMM.pdf`.

### 2. Sual bankı PDF-i

`/browse` səhifəsindəki **“PDF yüklə (N sual)”** düyməsi cari filtrə uyğun sualları PDF edir:

- filtrsiz — bütün 1001 sual;
- bölmə seçilibsə — yalnız həmin bölmə;
- axtarış varsa — axtarışa uyğun suallar.

PDF-də hər sualın düzgün cavabı yaşıl fonla və ✓ ilə işarələnir, izahlar göstərilir. Böyük seçimlərdə (bütün bank) PDF-in hazırlanması bir neçə saniyə çəkə bilər.

## Klaviatura qısayolları

İmtahan/öyrənmə ekranında:

| Düymə | Hərəkət |
|---|---|
| `A`–`E` və ya `1`–`5` | Variant seçimi |
| `→` / `Enter` | Növbəti sual (öyrənmə rejimində cavab verildikdən sonra) |
| `←` | Əvvəlki sual |

## API / Marşrutlar

| Marşrut | Təsvir |
|---|---|
| `/` | Ana səhifə: hero, sürətli bölmə seçimi, bölmə mündəricatı, promo zolağı |
| `/exam` | İmtahanın qurulması, sual ekranı, nəticə və təhlil |
| `/browse` | Sual bankı: axtarış, bölmə filtri, cavab/izah, PDF |

Tətbiq tam statik olaraq prerender olunur (`/`, `/exam`, `/browse`), backend API tələb etmir.

## Məhdudiyyətlər və gələcək ideyalar

- Bütün məlumat statik JSON-dadır; sual əlavə etmək/dəyişmək üçün `questions.json` yenilənməlidir.
- İmtahan sessiyası və nəticə tarixçəsi yalnız cihazın `localStorage`-ında saxlanılır (hesab/autentifikasiya yoxdur).
- PDF yükləmə brauzerdə baş verir; çox böyük seçimlərdə (1001 sual) cihaz gücündən asılı olaraq bir neçə saniyə gözləmək lazımdır.
- Gələcəkdə əlavə etmək olar: sual işarələmə (flag), qaranlıq tema, çoxdilli interfeys, statistika qrafikləri, sual bazasının redaktə paneli.

## Lisenziya və istinadlar

- **Mənbə kitab:** «Tibbi bacısı ixtisası üzrə nümunəvi test sualları» — suallar, variantlar, izahlar və rəsmi cavab açarı həmin kitabçadan götürülüb. Layihə tədris və hazırlıq məqsədi daşıyır, kitabın hüquq sahibləri ilə rəsmi əlaqəsi yoxdur.
- **Şrift:** [Montserrat](https://fonts.google.com/specimen/Montserrat) — SIL Open Font License 1.1.
- **Kitabxanalar:** Next.js (MIT), React (MIT), jsPDF (MIT).
- **Dizayn istinadı:** daxili `kontakt-ui` layihəsinin vizual üslubu.
