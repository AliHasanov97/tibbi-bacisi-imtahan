# İmtahan test bankı — işin gedişi və yekun hesabat

Son yenilənmə: 20 dekabr 2026

## 1. Yekun vəziyyət

- **Mənbə:** “Tibbi bacısı ixtisası üzrə nümunəvi test sualları” kitabçası (notbuk fotoşəkilləri).
- **Mətn köçürülmüş səhifələr:** 1–123 (kitabın sual hissəsi tam).
- **Sual sayı:** **1001** (kitabda 1000 deyil, 1001 sual var; son sual Q1001-dir).
- **Fayllar:** hər səhifə üçün `data/sehide-NNN.json` (strukturlaşdırılmış) və `xam/sehide-NNN.md` (xam mətn) — 123 səhifə, 123 JSON, 123 MD.
- **Cavab açarı:** kitabın 124–126-cı səhifələrindəki rəsmi cədvəl `data/cavab_acari.json` faylına köçürülüb (1–1001).
- **Yoxlama nəticəsi:** bütün JSON-lar parse olunur; 1–1001 arası boşluq, təkrar və ya format xətası yoxdur; hər sualda A–E variantları tamdır, `cavab` A–E içindədir və **hamısı rəsmi cavab açarı ilə üst-üstə düşür (1001/1001)**. Yeganə natamam sahə Q33-ün izahıdır (kitabda yoxdur).

## 2. Bölmələr

| Bölmə | Suallar | Say | Başlanğıc səhifəsi |
|---|---|---|---|
| Bölmə 1 | 1–300 | 300 | 1 |
| Bölmə 2 | 301–601 | 301 | 40 (“BÖLMƏ: 2”) |
| Bölmə 3 | 602–858 | 257 | 76 (“BÖLMƏ III”) |
| Bölmə 4 | 859–921 | 63 | 106 (“Bölmə IV”, Q858-dən sonra) |
| Bölmə 5 | 922–970 | 49 | 115 (“BÖLMƏ V”) |
| Bölmə 6 | 971–990 | 20 | 120 (“Bölmə VI”, Q970-dən sonra) |
| Bölmə 7 | 991–1001 | 11 | 122 (“Bölmə VII”, Q990-dan sonra) |

## 3. Cavab açarı (əsas mənbə)

Kitabın 124–126-cı səhifələrindəki rəsmi cavab açarı 1–1001 üçün `data/cavab_acari.json` faylına köçürülüb və **bütün sualların `cavab` sahəsi bu açara uyğun verilib** (yekun yoxlama: 1001/1001 uyğun; `questions.json`-da `acar_uygunsuzluqlari: []`).

Tutuşdurmada ilkin qeydlə 31 sualda fərq çıxdı:

- **13 sualda** ilkin qeyd səhv idi və açarla düzəldildi: 172, 389, 414, 427, 577, 641, 656, 698, 773, 788, 800, 891, 893.
- **18 sualda** rəsmi açar kitabdakı çap izahı ilə uyğun gəlmir; istifadəçinin qərarına əsasən **rəsmi açar əsas götürüldü** və həmin sualların `cavab` sahəsi açara uyğun dəyişdirildi (izah kitabdakı kimi olduğu kimi saxlanılıb):

| Sual | Rəsmi açar (indiki cavab) | Kitabdakı izahın məzmunu (dəyişdirilməyib) |
|---|---|---|
| 96 | B (Poliuriya) | izahda azalmanın oliquriya olduğu yazılıb |
| 198 | A (ağrılı olması) | izahda anuriya sidik ifrazının tam kəsilməsi kimi izah olunub |
| 220 | E | izah ümumi xarakter daşıyır |
| 296 | E (Konserv) | izahda “Düzgün cavab – Donuz əti” yazılıb |
| 355 | C (Kontakt-məişət) | izahda qida, su və kontakt-məişət yolu göstərilib |
| 362 | A (AGDT) | izahda AGDT-nin cansız vaksin olduğu yazılıb |
| 416 | C (Sol tərəfi üstə) | izahda ayaqların qaldırılması yazılıb |
| 428 | C (Yağlı) | izahda balığın yağlı-zülallı qrupa aid olduğu yazılıb |
| 460 | C (Apnoe) | izahda taxikardiya yazılıb |
| 467 | D (Anemiya) | izahda revmatizm yazılıb |
| 528 | C (Yaş öskürək) | izahda “Düzgün cavab – İntoksikasiya sindromu” yazılıb |
| 632 | E (17–50) | izahda 18–65 yaş yazılıb |
| 648 | B (Tənəffüs gimnastikası) | izahda bunun yataq yarası profilaktikasına aid olmadığı yazılıb |
| 745 | B (mikrobların yaraya düşmə yollarında məhvi) | izahda antiseptikanın yaraya düşmüş mikrobları məhv etdiyi yazılıb |
| 751 | B | izahda resipiyentin zərdabına donor qanının əlavə edildiyi yazılıb |
| 817 | C (10%) | izahda 3%-li məhlulun istifadəsi yazılıb |
| 879 | C (Konik zond) | izahda pambıq tampon yazılıb |
| 935 | C (Dəm qazı) | izahda fosgen yazılıb |

Saytda artıq bütün cavablar rəsmi açara görə göstərilir; “açarla uyğunsuz” filtri və xəbərdarlıq qeydləri UI-dan çıxarılıb.

## 4. Səhifələr üzrə cədvəl

| Səhifə | Bölmə | Sual aralığı | Sual sayı | MD | JSON | Qeyd |
|---|---|---|---|---|---|---|
| 1 | Bölmə 1 | 1–8 | 8 | `xam/sehide-001.md` | `data/sehide-001.json` | 8-in D, E variantları və izahı səh. 2-də |
| 2 | Bölmə 1 | 9–16 | 8 | `xam/sehide-002.md` | `data/sehide-002.json` | 16-nın izahı səh. 3-də |
| 3 | Bölmə 1 | 17–24 | 8 | `xam/sehide-003.md` | `data/sehide-003.json` | 24-ün izahı səh. 4-də |
| 4 | Bölmə 1 | 25–33 | 9 | `xam/sehide-004.md` | `data/sehide-004.json` | 33-ün B–E variantları səh. 5-də; izahı tapılmayıb |
| 5 | Bölmə 1 | 34–41 | 8 | `xam/sehide-005.md` | `data/sehide-005.json` | 41-in izahı səh. 6-da |
| 6 | Bölmə 1 | 42–49 | 8 | `xam/sehide-006.md` | `data/sehide-006.json` | 49-un D, E variantları və izahı səh. 7-də |
| 7 | Bölmə 1 | 50–56 | 7 | `xam/sehide-007.md` | `data/sehide-007.json` | 52 siyahı (`sual_metni`); 56-nın izahı səh. 8-də |
| 8 | Bölmə 1 | 57–64 | 8 | `xam/sehide-008.md` | `data/sehide-008.json` | — |
| 9 | Bölmə 1 | 65–72 | 8 | `xam/sehide-009.md` | `data/sehide-009.json` | — |
| 10 | Bölmə 1 | 73–80 | 8 | `xam/sehide-010.md` | `data/sehide-010.json` | 80-in izahı səh. 11-də |
| 11 | Bölmə 1 | 81–87 | 7 | `xam/sehide-011.md` | `data/sehide-011.json` | 87-nin D, E variantları, cavabı və izahı səh. 12-də |
| 12 | Bölmə 1 | 88–95 | 8 | `xam/sehide-012.md` | `data/sehide-012.json` | 95-in izahı səh. 13-də |
| 13 | Bölmə 1 | 96–101 | 6 | `xam/sehide-013.md` | `data/sehide-013.json` | — |
| 14 | Bölmə 1 | 102–109 | 8 | `xam/sehide-014.md` | `data/sehide-014.json` | — |
| 15 | Bölmə 1 | 110–117 | 8 | `xam/sehide-015.md` | `data/sehide-015.json` | 117-nin izahı səh. 16-da |
| 16 | Bölmə 1 | 118–124 | 7 | `xam/sehide-016.md` | `data/sehide-016.json` | — |
| 17 | Bölmə 1 | 125–130 | 6 | `xam/sehide-017.md` | `data/sehide-017.json` | 130-un izahı səh. 18-də |
| 18 | Bölmə 1 | 131–136 | 6 | `xam/sehide-018.md` | `data/sehide-018.json` | — |
| 19 | Bölmə 1 | 137–144 | 8 | `xam/sehide-019.md` | `data/sehide-019.json` | 144-ün izahı səh. 20-də |
| 20 | Bölmə 1 | 145–151 | 7 | `xam/sehide-020.md` | `data/sehide-020.json` | 151-in E variantı və izahı səh. 21-də |
| 21 | Bölmə 1 | 152–157 | 6 | `xam/sehide-021.md` | `data/sehide-021.json` | 156 siyahı (`sual_metni`) |
| 22 | Bölmə 1 | 158–167 | 10 | `xam/sehide-022.md` | `data/sehide-022.json` | 161 siyahı; 167-nin bəzi variantları səh. 23-də |
| 23 | Bölmə 1 | 168–170 | 3 | `xam/sehide-023.md` | `data/sehide-023.json` | 170-in izahı səh. 24-də |
| 24 | Bölmə 1 | 171–177 | 7 | `xam/sehide-024.md` | `data/sehide-024.json` | 173 siyahı; 177-nin izahı səh. 25-də |
| 25 | Bölmə 1 | 178–183 | 6 | `xam/sehide-025.md` | `data/sehide-025.json` | 183-ün izahı səh. 26-da |
| 26 | Bölmə 1 | 184–189 | 6 | `xam/sehide-026.md` | `data/sehide-026.json` | 189-un izahı səh. 27-də |
| 27 | Bölmə 1 | 190–195 | 6 | `xam/sehide-027.md` | `data/sehide-027.json` | — |
| 28 | Bölmə 1 | 196–203 | 8 | `xam/sehide-028.md` | `data/sehide-028.json` | 197 siyahı; 203-ün izahı səh. 29-da |
| 29 | Bölmə 1 | 204–210 | 7 | `xam/sehide-029.md` | `data/sehide-029.json` | 210-un izahı səh. 30-da |
| 30 | Bölmə 1 | 211–218 | 8 | `xam/sehide-030.md` | `data/sehide-030.json` | — |
| 31 | Bölmə 1 | 219–225 | 7 | `xam/sehide-031.md` | `data/sehide-031.json` | 223 siyahı |
| 32 | Bölmə 1 | 226–233 | 8 | `xam/sehide-032.md` | `data/sehide-032.json` | — |
| 33 | Bölmə 1 | 234–242 | 9 | `xam/sehide-033.md` | `data/sehide-033.json` | — |
| 34 | Bölmə 1 | 243–250 | 8 | `xam/sehide-034.md` | `data/sehide-034.json` | — |
| 35 | Bölmə 1 | 251–258 | 8 | `xam/sehide-035.md` | `data/sehide-035.json` | — |
| 36 | Bölmə 1 | 259–267 | 9 | `xam/sehide-036.md` | `data/sehide-036.json` | — |
| 37 | Bölmə 1 | 268–276 | 9 | `xam/sehide-037.md` | `data/sehide-037.json` | — |
| 38 | Bölmə 1 | 277–284 | 8 | `xam/sehide-038.md` | `data/sehide-038.json` | — |
| 39 | Bölmə 1 | 285–293 | 9 | `xam/sehide-039.md` | `data/sehide-039.json` | — |
| 40 | Bölmə 1 | 294–301 | 8 | `xam/sehide-040.md` | `data/sehide-040.json` | **Bölmə 2 başlanğıcı (Q301)** — “BÖLMƏ: 2” başlığı |
| 41 | Bölmə 2 | 302–309 | 8 | `xam/sehide-041.md` | `data/sehide-041.json` | — |
| 42 | Bölmə 2 | 310–317 | 8 | `xam/sehide-042.md` | `data/sehide-042.json` | — |
| 43 | Bölmə 2 | 318–325 | 8 | `xam/sehide-043.md` | `data/sehide-043.json` | — |
| 44 | Bölmə 2 | 326–333 | 8 | `xam/sehide-044.md` | `data/sehide-044.json` | — |
| 45 | Bölmə 2 | 334–342 | 9 | `xam/sehide-045.md` | `data/sehide-045.json` | — |
| 46 | Bölmə 2 | 343–351 | 9 | `xam/sehide-046.md` | `data/sehide-046.json` | — |
| 47 | Bölmə 2 | 352–359 | 8 | `xam/sehide-047.md` | `data/sehide-047.json` | — |
| 48 | Bölmə 2 | 360–368 | 9 | `xam/sehide-048.md` | `data/sehide-048.json` | — |
| 49 | Bölmə 2 | 369–376 | 8 | `xam/sehide-049.md` | `data/sehide-049.json` | — |
| 50 | Bölmə 2 | 377–384 | 8 | `xam/sehide-050.md` | `data/sehide-050.json` | — |
| 51 | Bölmə 2 | 385–394 | 10 | `xam/sehide-051.md` | `data/sehide-051.json` | — |
| 52 | Bölmə 2 | 395–402 | 8 | `xam/sehide-052.md` | `data/sehide-052.json` | — |
| 53 | Bölmə 2 | 403–410 | 8 | `xam/sehide-053.md` | `data/sehide-053.json` | — |
| 54 | Bölmə 2 | 411–422 | 12 | `xam/sehide-054.md` | `data/sehide-054.json` | — |
| 55 | Bölmə 2 | 423–426 | 4 | `xam/sehide-055.md` | `data/sehide-055.json` | — |
| 56 | Bölmə 2 | 427–434 | 8 | `xam/sehide-056.md` | `data/sehide-056.json` | — |
| 57 | Bölmə 2 | 435–443 | 9 | `xam/sehide-057.md` | `data/sehide-057.json` | — |
| 58 | Bölmə 2 | 444–451 | 8 | `xam/sehide-058.md` | `data/sehide-058.json` | — |
| 59 | Bölmə 2 | 452–461 | 10 | `xam/sehide-059.md` | `data/sehide-059.json` | — |
| 60 | Bölmə 2 | 462–470 | 9 | `xam/sehide-060.md` | `data/sehide-060.json` | — |
| 61 | Bölmə 2 | 471–478 | 8 | `xam/sehide-061.md` | `data/sehide-061.json` | — |
| 62 | Bölmə 2 | 479–486 | 8 | `xam/sehide-062.md` | `data/sehide-062.json` | — |
| 63 | Bölmə 2 | 487–495 | 9 | `xam/sehide-063.md` | `data/sehide-063.json` | — |
| 64 | Bölmə 2 | 496–504 | 9 | `xam/sehide-064.md` | `data/sehide-064.json` | 496–504 (9 sual) |
| 65 | Bölmə 2 | 505–512 | 8 | `xam/sehide-065.md` | `data/sehide-065.json` | 505–512 (8 sual); Q505–508 yeni aydın foto ilə dəqiqləşdirilib |
| 66 | Bölmə 2 | 513–520 | 8 | `xam/sehide-066.md` | `data/sehide-066.json` | — |
| 67 | Bölmə 2 | 521–528 | 8 | `xam/sehide-067.md` | `data/sehide-067.json` | — |
| 68 | Bölmə 2 | 529–538 | 10 | `xam/sehide-068.md` | `data/sehide-068.json` | — |
| 69 | Bölmə 2 | 539–546 | 8 | `xam/sehide-069.md` | `data/sehide-069.json` | — |
| 70 | Bölmə 2 | 547–554 | 8 | `xam/sehide-070.md` | `data/sehide-070.json` | — |
| 71 | Bölmə 2 | 555–564 | 10 | `xam/sehide-071.md` | `data/sehide-071.json` | — |
| 72 | Bölmə 2 | 565–572 | 8 | `xam/sehide-072.md` | `data/sehide-072.json` | — |
| 73 | Bölmə 2 | 573–581 | 9 | `xam/sehide-073.md` | `data/sehide-073.json` | — |
| 74 | Bölmə 2 | 582–591 | 10 | `xam/sehide-074.md` | `data/sehide-074.json` | — |
| 75 | Bölmə 2 | 592–599 | 8 | `xam/sehide-075.md` | `data/sehide-075.json` | — |
| 76 | Bölmə 2 | 600–608 | 9 | `xam/sehide-076.md` | `data/sehide-076.json` | **Bölmə 3 başlanğıcı (Q602)** — “BÖLMƏ III” |
| 77 | Bölmə 3 | 609–617 | 9 | `xam/sehide-077.md` | `data/sehide-077.json` | — |
| 78 | Bölmə 3 | 618–626 | 9 | `xam/sehide-078.md` | `data/sehide-078.json` | — |
| 79 | Bölmə 3 | 627–635 | 9 | `xam/sehide-079.md` | `data/sehide-079.json` | — |
| 80 | Bölmə 3 | 636–649 | 14 | `xam/sehide-080.md` | `data/sehide-080.json` | — |
| 81 | Bölmə 3 | 650–653 | 4 | `xam/sehide-081.md` | `data/sehide-081.json` | — |
| 82 | Bölmə 3 | 654–665 | 12 | `xam/sehide-082.md` | `data/sehide-082.json` | — |
| 83 | Bölmə 3 | 666–669 | 4 | `xam/sehide-083.md` | `data/sehide-083.json` | — |
| 84 | Bölmə 3 | 670–679 | 10 | `xam/sehide-084.md` | `data/sehide-084.json` | — |
| 85 | Bölmə 3 | 680–688 | 9 | `xam/sehide-085.md` | `data/sehide-085.json` | — |
| 86 | Bölmə 3 | 689–701 | 13 | `xam/sehide-086.md` | `data/sehide-086.json` | — |
| 87 | Bölmə 3 | 702–705 | 4 | `xam/sehide-087.md` | `data/sehide-087.json` | — |
| 88 | Bölmə 3 | 706–714 | 9 | `xam/sehide-088.md` | `data/sehide-088.json` | — |
| 89 | Bölmə 3 | 715–722 | 8 | `xam/sehide-089.md` | `data/sehide-089.json` | — |
| 90 | Bölmə 3 | 723–731 | 9 | `xam/sehide-090.md` | `data/sehide-090.json` | — |
| 91 | Bölmə 3 | 732–739 | 8 | `xam/sehide-091.md` | `data/sehide-091.json` | — |
| 92 | Bölmə 3 | 740–748 | 9 | `xam/sehide-092.md` | `data/sehide-092.json` | — |
| 93 | Bölmə 3 | 749–756 | 8 | `xam/sehide-093.md` | `data/sehide-093.json` | — |
| 94 | Bölmə 3 | 757–764 | 8 | `xam/sehide-094.md` | `data/sehide-094.json` | — |
| 95 | Bölmə 3 | 765–773 | 9 | `xam/sehide-095.md` | `data/sehide-095.json` | — |
| 96 | Bölmə 3 | 774–781 | 8 | `xam/sehide-096.md` | `data/sehide-096.json` | — |
| 97 | Bölmə 3 | 782–791 | 10 | `xam/sehide-097.md` | `data/sehide-097.json` | — |
| 98 | Bölmə 3 | 792–801 | 10 | `xam/sehide-098.md` | `data/sehide-098.json` | — |
| 99 | Bölmə 3 | 802–809 | 8 | `xam/sehide-099.md` | `data/sehide-099.json` | — |
| 100 | Bölmə 3 | 810–816 | 7 | `xam/sehide-100.md` | `data/sehide-100.json` | — |
| 101 | Bölmə 3 | 817–822 | 6 | `xam/sehide-101.md` | `data/sehide-101.json` | — |
| 102 | Bölmə 3 | 823–830 | 8 | `xam/sehide-102.md` | `data/sehide-102.json` | — |
| 103 | Bölmə 3 | 831–837 | 7 | `xam/sehide-103.md` | `data/sehide-103.json` | — |
| 104 | Bölmə 3 | 838–846 | 9 | `xam/sehide-104.md` | `data/sehide-104.json` | — |
| 105 | Bölmə 3 | 847–854 | 8 | `xam/sehide-105.md` | `data/sehide-105.json` | — |
| 106 | Bölmə 3 | 855–861 | 7 | `xam/sehide-106.md` | `data/sehide-106.json` | **Bölmə 4 başlanğıcı (Q859)** — “Bölmə IV” Q858-dən sonra |
| 107 | Bölmə 4 | 862–868 | 7 | `xam/sehide-107.md` | `data/sehide-107.json` | — |
| 108 | Bölmə 4 | 869–876 | 8 | `xam/sehide-108.md` | `data/sehide-108.json` | — |
| 109 | Bölmə 4 | 877–883 | 7 | `xam/sehide-109.md` | `data/sehide-109.json` | — |
| 110 | Bölmə 4 | 884–890 | 7 | `xam/sehide-110.md` | `data/sehide-110.json` | — |
| 111 | Bölmə 4 | 891–898 | 8 | `xam/sehide-111.md` | `data/sehide-111.json` | — |
| 112 | Bölmə 4 | 899–907 | 9 | `xam/sehide-112.md` | `data/sehide-112.json` | Q898-in izahı səh. 112-nin əvvəlindədir |
| 113 | Bölmə 4 | 908–913 | 6 | `xam/sehide-113.md` | `data/sehide-113.json` | — |
| 114 | Bölmə 4 | 914–921 | 8 | `xam/sehide-114.md` | `data/sehide-114.json` | — |
| 115 | Bölmə 5 | 922–929 | 8 | `xam/sehide-115.md` | `data/sehide-115.json` | **Bölmə 5 başlanğıcı (Q922)** — “BÖLMƏ V”; Q921-in izahı səh. 115-in əvvəlindədir |
| 116 | Bölmə 5 | 930–938 | 9 | `xam/sehide-116.md` | `data/sehide-116.json` | — |
| 117 | Bölmə 5 | 939–948 | 10 | `xam/sehide-117.md` | `data/sehide-117.json` | — |
| 118 | Bölmə 5 | 949–956 | 8 | `xam/sehide-118.md` | `data/sehide-118.json` | — |
| 119 | Bölmə 5 | 957–966 | 10 | `xam/sehide-119.md` | `data/sehide-119.json` | — |
| 120 | Bölmə 5 | 967–975 | 9 | `xam/sehide-120.md` | `data/sehide-120.json` | **Bölmə 6 başlanğıcı (Q971)** — “Bölmə VI” Q970-dən sonra; Q966-nın C–E variantları və izahı bu səhifədədir |
| 121 | Bölmə 6 | 976–983 | 8 | `xam/sehide-121.md` | `data/sehide-121.json` | — |
| 122 | Bölmə 6 | 984–991 | 8 | `xam/sehide-122.md` | `data/sehide-122.json` | **Bölmə 7 başlanğıcı (Q991)** — “Bölmə VII” Q990-dan sonra |
| 123 | Bölmə 7 | 992–1001 | 10 | `xam/sehide-123.md` | `data/sehide-123.json` | Q1001-in variantları və izahı səh. 124-ün yuxarısındadır |

## 5. Diqqət tələb edən məqamlar (qeyri-müəyyən və ya rekonstruksiya olunmuş oxunuşlar)

- **Q33:** izah kitabda yoxdur (istifadəçi tərəfindən təsdiqləndi: “Q33 izah yoxdur”); JSON-da `izah` sahəsi boşdur. Sualın özü, A–E variantları və cavabı (A) tamdır.
- **Q3:** “Təsvir Vahidi” ifadəsi olduğu kimi saxlanılıb; orijinalda “Təsvir vahidi”/“Təsnifat vahidi” ola bilər.
- **Rekonstruksiya olunmuş/qeyri-müəyyən oxunuşlar (əvvəlki səhifələr):** Q25, 26, 57, 92, 93, 118, 119, 128, 129, 143, 149, 158, 170, 179, 185, 196, 208, 232, 234, 236, 249, 251, 256, 262, 378, 382, 388, 406, 444, 491 — bəzi söz/ifadələr foto keyfiyyətinə görə ehtimalla bərpa edilib. (Q506 yeni foto ilə dəqiqləşdirildiyi üçün bu siyahıdan çıxarılıb.)
- **Q39 E:** “Doycüləmə” — orijinalda belə çap olunub (məna: doydurucu?).
- **Q41:** C və D variantları eyni mətnlə verilib.
- **Q62:** “BCJ” (vərəm əleyhinə vaksin — adətən BCG) orijinalda “BCJ” kimi çap olunub.
- **Q94 E:** “Əstələn vəziyyətdə” — çap variantı qorunub.
- **Q130 A:** “Əzilmələr zamanı” — çap variantı qorunub.
- **Q505–507:** əvvəlki fotolarda izahların bir hissəsi kənarda kəsilmişdi; yeni aydın foto (səh. 65) əsasında izahlar tam və dəqiq yazıldı.
- **Q508:** səh. 65-də yerləşir (variantlar 47/53/45/49/50, cavab C); 505–508 sualları `sehide-064` faylından `sehide-065` faylına köçürüldü.
- **Q800:** əvvəlki qeyd səhv oxunuş idi; yeni foto (səh. 98) ilə təsdiqləndi: cavab **A) Tısbağavari sarğı**, izah: “Diz oynağının zədələnməsi zamanı tısbağavari sarğı qoyulur. Bu sarğının 2 forması mövcuddur: yaxınlaşan və uzaqlaşan.”
- **Q591:** C və D variantlarının ikisi də “1/2+10” verilib.
- **Q769:** Dövrələmə A yaxınlığında görünsə də, izah “Efir”i (D) əsaslandırır; cavab rəsmi açara uyğun D-dir.
- **Q773:** Sual mətni inkarlı görünür; cavab rəsmi açar B-yə əsasən verilib.
- **Q891 A:** “25%-li maqnium-sitrat” — çapda belədir; ehtimal ki, “maqnezium-sitrat”.
- **Q948 C:** “Linil turşusu” — çapda belə oxunur; ehtimal ki, “Sinil turşusu” nəzərdə tutulub.
- **Q958 izahındakı mənbə:** “В.М.Рябочкина, Г.И.Назаренко «Медицина камастровф» Москва 1996 стр 174-175” — kitabda belə çap olunub (əslində “катастроф” olmalıdır).
- **Q925 E:** “Polis maşını iə” — çap səhvi olduğu kimi saxlanılıb (məna: “ilə”).
- **Q872, Q903, Q915, Q981:** çapda aşkar səhv olan “kmi”→“kimi”, “qövs lərin”→“qövslərin”, “qədiyəyə”→“dəqiqəyə” kimi kiçik düzəlişlər edilib.
- **Q1001:** sual səh. 123-də, variantları və izahı isə səh. 124-ün yuxarısındadır (cavab açarı cədvəlindən əvvəl).
- **Səhifə 112:** Q898-in izahı səhifənin lap əvvəlindədir, Q899 həmin səhifədə başlayır.
- **Səhifə 115:** Q921-in izahının davamı və “BÖLMƏ V” başlığı; Q922-dən yeni bölmə başlayır.
- **Səhifə 120:** Q966-nın C–E variantları və izahı; Q970-dən sonra “Bölmə VI”, Q971-dən yeni bölmə başlayır.
- **Səhifə 122:** Q990-dan sonra “Bölmə VII”, Q991-dən yeni bölmə başlayır.

## 6. Sayt (Next.js)

- ✅ Bütün `data/sehide-*.json` faylları tək `questions.json` faylına birləşdirildi (1001 sual; hər sualda `acar_cavabi` və `acar_ile_uygun` sahələri də var; `acar_uygunsuzluqlari` massivində 18 sualın nömrəsi göstərilib).
- ✅ SQL-siz **Next.js 16** imtahan saytı `web/` qovluğunda qurulub: ana səhifə, `/exam` (öyrənmə və imtahan rejimləri, bölmə/sual sayı seçimi, taymer, sual palitrası, nəticə təhlili), `/browse` (axtarış, filtrlər, cavab/izah açma). Məlumat `web/src/data/questions.json` faylına kök `questions.json`-dan `npm run sync-data` (və ya avtomatik `predev`/`prebuild`) ilə kopyalanır. Ətraflı: `web/README.md`.
