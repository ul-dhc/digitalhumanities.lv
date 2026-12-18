# CMS satura migrācijas pārbaude · 2026-12-18

## Pārceltais saturs

- 8 projektu apraksti, abās valodās, saglabājot kartīšu secību un publiskās adreses.
- 18 projektu jaunumi, 36 valodu ieraksti, ar iepriekšējiem identifikatoriem un enkursaitēm.
- 2 konferenču un forumu lapas, abās valodās, ar agrākajiem sadaļu enkuriem.
- 8 vasaras skolu gadu ieraksti, tostarp 7 pilnas vietējās lapas un 2021. gada ārējā saite.
- Vēsturiskās programmas, lekciju apraksti, praktiskā informācija, organizatori,
  atbalstītāji, reģistrācijas teksti un galerijas.

## Rezultāts

Pirms un pēc migrācijas salīdzinātas 188 kanoniskās `index.html` lapas
(187 publiskās lapas un admin ieeja). HTML parsēts ar parse5; salīdzināts
normalizētais teksts, visu saišu adrešu kopums un attēlu avoti/apraksti.
Nevienai lapai neatšķiras šīs satura vērtības. Saglabātas arī abas valodas un
vēsturiskās programmu tabulu apvienotās šūnas. Izmaiņas HTML struktūrā ir
atļautas, jo saturs tagad nāk no kopīgām veidnēm.

`node --test scripts/*.test.mjs`: 26 veiksmīgi testi.
Astro statiskā būvēšana ar esošajiem tabulu momentuzņēmumiem: veiksmīga.
Pilnā Google importa palaišana lokālajā darba kopijā nav veikta, lai nesamaisītu
jau esošos tabulu datu labojumus. CI pārbauda būvi ar importu.

Ar īslaicīgiem ierakstiem pārbaudīta jauna projekta, tā ziņas bez iepriekšējas
“Norises” sadaļas, jaunas konferences un jauna vasaras skolas gada lapas
ģenerēšana. Konferences melnraksts netiek publicēts. Pārbaudes ieraksti pēc
pārbaudes izņemti un parastā vietne uzbūvēta atkārtoti.

Sveltia lokālajā demo ielādē visas 10 kolekcijas, tostarp 8 projektus,
18 projektu ziņas, 2 konferences un 8 vasaras skolu gadus. Pārbaudīta
2026. gada programma ar 47 rediģējamām rindām, lekciju un organizatoru laukiem.
Demo izmaiņas glabājas tikai konkrētajā pārlūkā.

## Aktivizēšanas robeža

Šīs pārbaudes neapliecina GitHub OAuth darbību. Cloudflare autentifikācija vēl
nav aktivizēta, reāla redaktora pieslēgšanās un publicēšana vēl jāpārbauda.
Izmaiņas sagatavotas draft PR; publiskā vietne nav mainīta.
Resursi, agrākie vispārējie jaunumi un semināri joprojām izmanto Google Sheets.
CMS ieraksti netiek rakstīti atpakaļ tabulās.
