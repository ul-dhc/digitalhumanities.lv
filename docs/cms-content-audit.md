# CMS satura tvērums

Pārskatīta pašreizējā vietnes pirmkoda uzbūve. Mērķis ir redaktoru darbs ar saturu,
saglabājot esošās lapu veidnes. Resursu katalogs paliek Google Sheets.

| Sadaļa | Stāvoklis šajā zarā | Redaktora darbs |
| --- | --- | --- |
| Jaunumi un notikumi | CMS jauniem ierakstiem | Abas valodas, teksts, attēls, norises datums, melnraksts un publicēšana |
| Semināri | CMS jauniem ierakstiem | Datums un laiks, lektori, vieta, reģistrācija, ieraksta saite |
| Raidieraksts | 15 esošās epizodes pārceltas uz CMS | Pievienot un labot epizodes, viesus, moderatoru, video saiti, attēlu, atbalstītāju norādi |
| Digitālās pētniecības seriāls | 6 esošās sērijas pārceltas uz CMS | Pievienot un labot video, dalībniekus, aprakstus un attēlus |
| Vasaras skolas sākumlapa | Esošais saturs pārcelts uz CMS | Paziņojuma datumi, vieta, tēma, apraksti un pieteikšanās poga |
| Vasaras skolas arhīva pamatinformācija | 8 gadu dati pārcelti uz CMS | Tēma, datumi, vieta, attēls, tēmu saraksts, ārējā gada lapa |
| Vasaras skolas pilnās gadu lapas | 7 vietējās lapas pārceltas uz CMS | Vēsturiskās programmas, lekciju apraksti, organizatori, atbalstītāji un galerijas |
| Projektu saraksts un apraksti | 8 projekti pārcelti uz CMS | Nosaukums, gadi, statuss, ievads, attēls, projekta fakti, partneri un saites |
| Projektu jaunumi | 18 divvalodu ziņas pārceltas no Sheets uz CMS | Ziņas ar projekta izvēli; Sheets projektu imports izslēgts |
| Par mums un kontakti | Vēl jāpārceļ | Platformas apraksts, institūciju kontaktpersonas, partneri, sociālās saites |
| Infrastruktūras un DARIAH-LV | Vēl jāpārceļ | Apraksti, pakalpojumi, dalībnieki, kontakti un saites |
| Lielo pasākumu lapas | Abas esošās lapas pārceltas uz CMS | Konferenču un forumu pārskats, programma, vieta un organizatori |
| Sākumlapa | Izmanto ziņu datus; pamatteksti vēl kodā | Ievads un sadaļu apraksti, izceļamo ierakstu izvēle |
| Resursi un rīki | Paliek Google Sheets | Kataloga rindas, klasifikācija un masveida labojumi |
| Senais jaunumu arhīvs | Saglabāts pašreizējā plūsmā | Vēsturisku labojumu migrācija pēc vajadzības |

## Turpmākā secība

1. Aktivizēt GitHub autentifikāciju un pārbaudīt īstu redaktora pieslēgšanos,
   melnraksta saglabāšanu un publicēšanu.
2. Ja vajadzīgs, migrēt arī agrākos vispārējos jaunumus un seminārus.
3. Pievienot pārējās satura lapas un kontaktus kā atsevišķus rediģējamus failus.

Vēsturisko vasaras skolu programmu HTML pārveidots strukturētās rindās un
šūnās, saglabājot apvienotās šūnas, iekšējās saites un lekciju aprakstus.
Projektu apraksti saglabā esošā attēlotāja blokus; konferencēm ir sadaļas un
noteiktu veidu satura bloki. Redaktoriem nav jārediģē Astro vai HTML pirmkods.

## Noformējums un publicēšana

- CMS nosaka saturu; Astro veidnes nosaka lapas izkārtojumu un dizainu.
- Epizodes numurs nosaka esošo enkursaiti. Numuru maiņa pēc publicēšanas var
  mainīt saiti, tāpēc lauks papildināts ar norādi redaktoram.
- Jauna epizode automātiski nonāk savā sadaļā. Aktualitāšu paziņojums par to
  jāpievieno atsevišķi.
- Autentifikācija ar personīgajiem GitHub kontiem vēl jāaktivizē Cloudflare.
- Resursu rediģēšanas lauki CMS konfigurācijā nav pievienoti.
