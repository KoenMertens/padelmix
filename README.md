# Padelmix – vriendschappelijk padeltornooi

Eén bestand, `index.html`, dat volledig in de browser draait. Geen server, geen installatie.

## Gebruik

1. Open `index.html` (dubbelklikken volstaat) of zet de repo op GitHub Pages.
2. **Spelers**: typ namen of plak een hele lijst.
3. **Loting**: kies het aantal velden (standaard 4) en het aantal rondes, en klik op *Loting maken*.
   Het schema ligt vast: het nummer van een speler is zijn plaats op de spelerslijst (speler 1 op de lijst is nummer 1), net als op het afdrukblad. Met *Namen door elkaar* wordt de spelerslijst geschud, zodat iedereen een ander nummer krijgt; het schema zelf verandert niet. Nog geen namen? Op Loting maak je *Speler 1 tot N* aan en vul je de namen later in.
4. **Rondes**: per ronde zie je wie met wie op welk veld speelt en wie rust. Vul de scores in.
5. **Stand**: individueel klassement. Wie het tornooi wint, kies je met twee keuzelijsten (op de startpagina en bovenaan de stand); onder elke keuze staat meteen wat ze betekent.
   - **Lijst 1, wie staat bovenaan**: *Minst verloren matchen* (standaard), *Meest gewonnen matchen*, *Meeste gewonnen games (gemiddeld)*, *Beste gamesaldo (gemiddeld)* of *Systeem Bert*.
   - **Lijst 2, bij gelijke stand**: *Gemiddeld gewonnen games* (standaard) of *Gemiddeld gamesaldo*. Is ook dat gelijk, dan beslist het andere van de twee. Kies je in lijst 1 de games, dan beslist bij gelijke stand altijd het saldo (en omgekeerd); lijst 2 staat dan vast.
   - **Systeem Bert**: de spelers met het minst verloren matchen (L) vormen samen met wie er L+1 verloor de kopgroep, gerangschikt op het hoogste gemiddeld aantal gewonnen games per match (bij gelijk: beste gemiddelde gamesaldo); daaronder volgt op dezelfde manier de rest (volgende groep vanaf het laagste overgebleven aantal verliezen). Lijst 2 staat dan uit, want Bert heeft zijn eigen volgorde.
   - Games en saldo tellen als gemiddelde per match. Een gelijkspel telt niet als winst of verlies. Wie nog niets speelde, staat onderaan; wie volledig gelijk staat, deelt de plaats. Oude tornooien met één regel krijgen automatisch de passende tweede keuze ('Meest gewonnen matchen' kreeg het saldo, de rest de games).

## Afdrukblad

Onder **Afdrukblad** kies je spelers, velden en rondes en druk je een blad af op nummers, zonder namen in te geven: bovenaan een lijst nummers met een lijn om de naam in te vullen, daaronder per ronde en per veld welke nummers samen spelen (`9-16 tegen 8-15`) met een vakje voor de score. Voor dezelfde instelling is het blad altijd hetzelfde, dus je kan het vooraf maken. Het blad volgt de instellingen van de loting en toont hetzelfde schema als de site, met dezelfde nummers: zo werk je op papier en geef je achteraf de scores in. De namen vul je in bij Spelers wanneer je wil (speler 1 op de lijst is nummer 1 op het blad).

Per match staat het eerste team links, *tegen* in het midden en het tweede team rechts, met het scorevak eronder. Afdrukken kan op **A4, A3, A2, A1 of A0**: op een groter formaat wordt het hele A4-blad in dezelfde verhouding vergroot (om op te hangen). Vanaf 6 velden ligt het blad. Neemt de printer het formaat niet over, kies het dan in het afdrukvenster of bewaar als PDF.

## De loting

Regel: nooit twee keer dezelfde partner en nooit twee keer dezelfde tegenstander. Een vroegere partner mag later wel tegenstander zijn, maar de schema's zijn zo gezocht dat iedereen zoveel mogelijk verschillende mensen ontmoet.

- Wie rust wordt eerlijk verdeeld; het aantal matchen per speler verschilt hoogstens 1. Elke ronde gebruikt alle velden; een optie om de laatste ronde in te korten zodat iedereen evenveel speelt, is er niet meer (dat lukte niet altijd en was verwarrend).
- Als herhalingen wiskundig niet te vermijden zijn (bv. 8 spelers en 7 rondes), worden ze zo eerlijk mogelijk gespreid en meldt de app hoeveel er zijn.

### Vooraf berekende schema's

De site rekent niets uit: voor 4 tot 20 spelers, 1 tot 5 velden en 1 tot 12 rondes staat het beste gevonden schema klaar als tekstbestand in `schemas/`. De site leest het bestand in; het nummer van een speler is zijn plaats op de spelerslijst.

- Bestandsnaam: `spelers-velden-rondes.txt`, bv. `20-4-9.txt`. De bestanden met `-gelijk` (laatste ronde ingekort zodat iedereen evenveel speelt) gebruikt de site niet meer; ze blijven staan voor de tools en voor oudere lotingen.
- Inhoud: bovenaan enkele `#`-lijnen met uitleg, daarna één lijn per ronde, bv. `Ronde 1: 17+11 v 7+14 | 15+19 v 3+1 | rust 6 12`. Je kan een bestand met de hand aanpassen; de site controleert het bij het inlezen.
- Opnieuw rekenen: `node tools/genereer.js` maakt wat ontbreekt, `node tools/genereer.js --beter` probeert alles opnieuw en vervangt een schema alleen als het nieuwe beter is. De zoekmethode is simulated annealing.
- Het volledige overzicht staat in [OVERZICHT.md](OVERZICHT.md): per instelling of het schema perfect is, bewezen onmogelijk, of het beste dat gevonden werd. Maak het opnieuw met `node tools/overzicht.js`.
- Exacte solver: `python3 tools/exact.py <spelers> <velden> <rondes> [gelijk|x] [seconden]` (OR-Tools CP-SAT) vindt een perfect schema of bewijst dat er geen bestaat. De bewijzen staan in `tools/bewijzen.json`; `node tools/bewaar.js <json>` zet een gevonden schema in `schemas/`.
- Controle: `node tools/audit.js 7` kijkt elk schema tot 7 rondes na tegen de wiskundige ondergrens (herhaalde tegenstanders, hoe vaak hetzelfde paar tegenover elkaar staat, twee keer na elkaar rusten, eerlijke rust). `python3 tools/exact_min.py` zoekt het bewezen minimum; de resultaten staan in `tools/minima.json`.
- Volgorde van belang bij het zoeken: nooit een herhaalde partner; daarna zo weinig mogelijk herhaalde tegenstanders en zo weinig mogelijk twee keer na elkaar rusten (één keer dubbel rusten telt als 2 herhaalde tegenstanders); daarna zoveel mogelijk verschillende mensen ontmoeten.
- Buiten dat bereik (meer dan 20 spelers of meer dan 12 rondes), of als je `index.html` lokaal opent zonder webserver, rekent de site het schema nog zelf uit. Dat duurt enkele seconden.

## Meerdere tornooien

Elk tornooi heeft een eigen, unieke naam en bewaart zijn eigen spelers, loting en uitslagen. Zonder naam in het adres toont de site het keuzescherm: een bestaand tornooi openen of een nieuw aanmaken. Een tornooi opent op `index.html?t=naam`, dus je kan er meerdere naast elkaar open hebben, elk in een eigen tabblad. Een naam die al bestaat wordt geweigerd (hoofdletters tellen niet mee), ook bij hernoemen. Via *Instellingen & back-up* geef je een tornooi een andere naam, maak je een nieuw tornooi met dezelfde spelers, of verwijder je het.

## Gegevens

Alles wordt automatisch in de browser bewaard (`localStorage`, één sleutel `padelmix::naam` per tornooi). Via *Instellingen & back-up* download je het tornooi als JSON-bestand en laad je het elders weer in.

## Gratis hosten

GitHub → Settings → Pages → *Deploy from a branch* → `main` / root.

## Tests

```bash
node tests/logic.test.js
```

Controleert de zoeker op 680 combinaties van spelers, velden en rondes, en controleert elk bestand in `schemas/`: geldig, passend bij zijn instelling en met een juiste kop.

## Nuttige links

Het tabblad *Nuttige links* verwijst bovenaan naar MKict, dan naar clubs (Bonair Sport, EEG Padel, de clubgids waarkanikpadellen.be), Tennis en Padel Vlaanderen (spelregels, club, speler of tornooi zoeken) en de onafhankelijke statistieksites Padelstats en PadelTrack. De lijst staat in `LINKS` in `index.html`.

## Uitleg en suggesties

Nieuwe bezoekers krijgen bovenaan een korte uitleg in 3 stappen (te verbergen, en altijd terug te vinden via de knop `?`). Suggesties, andere spelregels of betere schema's zijn welkom op info@mkict.be; dat adres staat ook in de uitleg en in de voettekst.

## Maker

Gemaakt door [MKict](https://mkict.be). Het logo staat bovenaan (`mkict-logo-wit.png`) en onderaan elke pagina en op de afdrukken (`mkict-logo.png`).
