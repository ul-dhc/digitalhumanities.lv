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
| Vasaras skolas pilnās gadu lapas | Vēl jāstrukturē | Vēsturiskās programmas, lekciju apraksti, organizatori, atbalstītāji un galerijas |
| Projektu saraksts un apraksti | Vēl jāpārceļ | Nosaukums, gadi, statuss, ievads, attēls, projekta fakti, partneri un saites |
| Projektu jaunumi | Vēl jāpārceļ no Sheets | Ziņas ar projekta izvēli; tagad pieejamas DigiLATEs ziņas |
| Par mums un kontakti | Vēl jāpārceļ | Platformas apraksts, institūciju kontaktpersonas, partneri, sociālās saites |
| Infrastruktūras un DARIAH-LV | Vēl jāpārceļ | Apraksti, pakalpojumi, dalībnieki, kontakti un saites |
| Lielo pasākumu lapas | Vēl jāstrukturē | Konferenču un forumu pārskats, programma, vieta un organizatori |
| Sākumlapa | Izmanto ziņu datus; pamatteksti vēl kodā | Ievads un sadaļu apraksti, izceļamo ierakstu izvēle |
| Resursi un rīki | Paliek Google Sheets | Kataloga rindas, klasifikācija un masveida labojumi |
| Senais jaunumu arhīvs | Saglabāts pašreizējā plūsmā | Vēsturisku labojumu migrācija pēc vajadzības |

## Ieteicamā turpmākā secība

1. Migrēt jau esošos jaunumus, seminārus un projektu ziņas, saglabājot oriģinālos
   ierakstu identifikatorus un abu valodu atšķirīgos saišu nosaukumus. Tad šīm
   sadaļām izslēgt Sheets importu. Pašreizējais pilots to vēl nedara.
2. Izveidot strukturētu vasaras skolas gada lapu programmas dienām, sesijām,
   lektoriem, praktiskajai informācijai, organizatoriem un reģistrācijai.
   Vēsturiskās HTML tabulas nevajag atdot redaktoram kā koda lauku.
3. Projektus pārvietot no Astro masīviem un vēsturisko bloku JSON uz veidlapām
   ar saprotamiem faktu un aprakstu laukiem.
4. Pievienot pārējās satura lapas un kontaktus kā atsevišķus rediģējamus failus.

Esošie `bssdh-legacy.json` programmu teksti, projektu bloki un īpašo pasākumu
HTML ir jāpielāgo pirms ērtas rediģēšanas. Šī darba apjoms ir lielāks par
vienkāršu CMS konfigurācijas papildināšanu.

## Noformējums un publicēšana

- CMS nosaka saturu; Astro veidnes nosaka lapas izkārtojumu un dizainu.
- Epizodes numurs nosaka esošo enkursaiti. Numuru maiņa pēc publicēšanas var
  mainīt saiti, tāpēc lauks papildināts ar norādi redaktoram.
- Jauna epizode automātiski nonāk savā sadaļā. Aktualitāšu paziņojums par to
  jāpievieno atsevišķi.
- Autentifikācija ar personīgajiem GitHub kontiem vēl jāaktivizē Cloudflare.
- Resursu rediģēšanas lauki CMS konfigurācijā nav pievienoti.
