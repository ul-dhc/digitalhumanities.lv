# Sveltia izmēģinājums

## Redaktoriem

Pēc autentifikācijas pieslēgšanas atveriet https://digitalhumanities.lv/admin/
un izvēlieties **Sign In with GitHub**. Katrs redaktors izmanto savu GitHub kontu.
Piekļuvi piešķir vietnes repozitorija pārvaldnieks.

1. Izvēlieties **Jaunumi un notikumi** vai **Semināri**, tad **Create New Entry**.
2. Aizpildiet nosaukumu, datumus, ievadu un tekstu. Pasākumam vajag arī norises
   datumu. Laiks ir Rīgas laiks, piemēram, `14:00`.
3. Galveno attēlu augšupielādējiet attēla laukā un abās valodās īsi aprakstiet
   tajā redzamo. Noformējumu nosaka esošās vietnes veidnes.
4. Izvēlieties angļu valodu, lai pievienotu tulkojumu. Datumi un kopīgais attēls
   tiek pārņemti no latviešu versijas. Abas valodas var skatīt blakus.
5. Saglabājiet melnrakstu. Redakcionālā darbplūsma veido atsevišķu GitHub zaru un
   izmaiņu pieprasījumu. Publiskā vietne no šī melnraksta netiek pārbūvēta.
6. Pēc pārskatīšanas publicējiet. Izmaiņām nonākot `main`, sākas parastā vietnes
   pārbūve. Pārbaudiet, vai GitHub Actions publicēšana ir veiksmīga.

Publicēšanas datums ir attēlošanai: nākotnes datums nenodrošina plānotu publikāciju.
Ieraksta identifikators nosaka publisko saiti, tāpēc pēc publicēšanas to nemainiet.
CMS priekšskatījums ir satura pārbaudei un precīzi neatveido vietnes dizainu.

## Raidieraksts, videoseriāls un vasaras skola

CMS sadaļā **Raidieraksts** rediģējamas visas 15 esošās epizodes un pievienojamas
jaunas. Numurs, YouTube saite un attēls abām valodām ir kopīgi; nosaukums,
apraksts un atbalstītāju norāde ir tulkojami. Pieņem gan pilnu YouTube saiti,
gan iepriekš saglabāto video identifikatoru. **Digitālās pētniecības seriāls**
darbojas tāpat, ar dalībnieku sarakstu.

**Lapu saturs → Vasaras skola · sākumlapa** ļauj labot nākamās skolas datumus,
vietu, tēmu, paziņojumu, ievadu un pieteikšanās saiti. Ja pieteikšanās saite
nav aizpildīta, poga nav redzama. Datumu teksts un gada skaitlis tiek aprēķināts
no izvēlētajiem datumiem.

**Arhīvs un atskaņošanas saraksti** ļauj labot esošo vasaras skolas gadu
pamatinformāciju un abu videosatura sadaļu YouTube sarakstus. Pilno vēsturisko
programmu un lekciju satura rediģēšana vēl nav pieslēgta.

Pilns sadaļu izvērtējums: [CMS satura tvērums](cms-content-audit.md).

## Saturs un Google Sheets

Izmēģinājumā CMS veido **jaunus** ierakstus. Esošo ierakstu migrācija nav veikta.
Esošie tabulu ieraksti un resursu katalogs joprojām rediģējami Google Sheets.
CMS ieraksti automātiski netiek kopēti uz tabulu.

- CMS jaunumi: `content/news/<identifikators>.json`.
- CMS semināri: `content/seminars/<identifikators>.json`.
- Abu valodu versijas glabājas vienā failā zem `lv` un `en` atslēgām.
- Sheets imports turpina ģenerēt `src/data/*.json`.
- `src/data/editorial-content.ts` pievieno CMS ierakstus tikai datu lasīšanas laikā.
  Google imports tādēļ nevar tos izdzēst.
- Saites dublēšanās ar esošo arhīvu aptur būvēšanu.
- Nederīgs datums, semināra laiks, nedroša saite vai attēls bez apraksta aptur
  būvēšanu. Publicētā vietne saglabā iepriekšējo veiksmīgo versiju.

CMS interfeisā redzami tikai šī izmēģinājuma ieraksti, nevis visi vietnes jaunumi.
Pilna pāreja jāveic kā atsevišķa migrācija ar noteiktu galveno satura avotu.

## Tehniskā pārbaude

`node --test scripts/*.test.mjs` pārbauda ierakstu konvertēšanu un publicēšanas
noteikumus. `pnpm build` importē Sheets un būvē vietni. Ja vajag tikai lokālu
pārbaudi ar esošajiem tabulu momentuzņēmumiem, lietojiet `pnpm exec astro build`.
Izmaiņu pieprasījumiem pievienota `Check content changes` darbplūsma.

GitHub autentifikācijas sagatavošana: [CMS auth](../infrastructure/cms-auth/README.md).
Pirms aktivizēšanas jāpārbauda īsta pieslēgšanās, melnraksta saglabāšana un
publicēšana. GitHub zaru aizsardzības iestatījumi vēl nav mainīti.
