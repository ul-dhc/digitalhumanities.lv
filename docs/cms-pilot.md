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

**Atskaņošanas saraksti** glabā abu videosatura sadaļu YouTube sarakstus.

## Projekti, konferences un pilnās vasaras skolu lapas

**Projekti** satur visus astoņus esošos projektus. Var labot saraksta kartīti,
statusu, secību un pilno aprakstu, kā arī pievienot jaunu projektu. Apraksts ir
sadalīts virsrakstu, rindkopu, saraksta punktu un attēlu blokos. Projekta
identifikatoru pēc publicēšanas nemainiet.

**Projektu jaunumi** satur 18 esošās divvalodu ziņas. Jaunai ziņai projektu
izvēlas no projektu saraksta. Ziņa automātiski nonāk izvēlētā projekta lapā;
projektam jābūt ieslēgtai pilnajai lapai. Saglabāti iepriekšējie ierakstu
identifikatori un latviešu/angļu saišu enkuri. Sheets projektu ziņu imports
parastajā būvēšanā ir izslēgts. Vecās arhīva norises projekta aprakstu blokos
joprojām labojamas attiecīgā projekta aprakstā.

**Konferences un forumi** satur abas esošās pasākumu lapas. Var pievienot jaunas
lapas ar atsevišķu saites nosaukumu katrā valodā. Sadaļās pieejams formatēts
teksts, programmas dienas, pogas, YouTube video un saites. Veidne nosaka
izkārtojumu un krāsas. Sadaļu identifikatorus pēc publicēšanas nemainiet.

**Vasaras skolas · gadi un programmas** satur astoņus gadus. Septiņiem gadiem ir
vietējā pilnā lapa; 2021. gadam saglabāta ārējā vietne. Katram gadam atsevišķi
rediģē pārskatu, programmu, lekcijas, praktisko informāciju, reģistrāciju,
organizatorus, atbalstītājus un galeriju. Programmas ir strukturētas rindās un
šūnās: dienas virsraksts, laiks un nodarbības apraksts. Apvienoto šūnu skaitu
mainiet tikai tad, ja maināt tabulas uzbūvi. Vēsturiskie organizatoru teksti
saglabāti pārskata attiecīgajās sadaļās; 2026. gada institūcijas, dalībnieki un
atbalstītāji ir atsevišķos laukos. Veidojot jaunu gadu, var izmantot šos laukus.

Pilns sadaļu izvērtējums: [CMS satura tvērums](cms-content-audit.md).

## Saturs un Google Sheets

Jaunumu un semināru sadaļās CMS veido **jaunus** ierakstus; agrākie šo sadaļu
ieraksti un resursu katalogs joprojām rediģējami Google Sheets. Projektu
ziņas, projektu apraksti, konferences, vasaras skolas un videosaturs ir CMS.
CMS ieraksti automātiski netiek kopēti uz tabulu.

- CMS jaunumi: `content/news/<identifikators>.json`.
- CMS semināri: `content/seminars/<identifikators>.json`.
- Abu valodu versijas glabājas vienā failā zem `lv` un `en` atslēgām.
- Sheets imports turpina ģenerēt jaunumu, semināru un resursu momentuzņēmumus.
- Projektu ziņas glabājas `content/project-news`, projekti `content/projects`,
  konferences `content/conferences`, vasaras skolu gadi `content/summer-schools`.
- Vecie `project-entries.json`, `project-details.json` un `bssdh-legacy.json`
  vairs nav šo sadaļu aktīvais satura avots.
- `src/data/editorial-content.ts` pievieno CMS ierakstus tikai datu lasīšanas laikā.
  Google imports tādēļ nevar tos izdzēst.
- Saites dublēšanās ar esošo arhīvu aptur būvēšanu.
- Nederīgs datums, semināra laiks, nedroša saite vai attēls bez apraksta aptur
  būvēšanu. Publicētā vietne saglabā iepriekšējo veiksmīgo versiju.

CMS interfeisā vēl nav visu agrāko vispārējo jaunumu un semināru. To pilnā
pāreja jāveic atsevišķi, saglabājot vēsturiskās saites.

## Tehniskā pārbaude

`node --test scripts/*.test.mjs` pārbauda ierakstu konvertēšanu un publicēšanas
noteikumus. `pnpm build` importē Sheets un būvē vietni. Ja vajag tikai lokālu
pārbaudi ar esošajiem tabulu momentuzņēmumiem, lietojiet `pnpm exec astro build`.
Izmaiņu pieprasījumiem pievienota `Check content changes` darbplūsma.

GitHub autentifikācijas sagatavošana: [CMS auth](../infrastructure/cms-auth/README.md).
Pirms aktivizēšanas jāpārbauda īsta pieslēgšanās, melnraksta saglabāšana un
publicēšana. GitHub zaru aizsardzības iestatījumi vēl nav mainīti.
