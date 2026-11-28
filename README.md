# Padelmix – vriendschappelijk padeltornooi

Eén bestand, `index.html`, dat volledig in de browser draait. Geen server, geen installatie.

## Gebruik

1. Open `index.html` (dubbelklikken volstaat) of zet de repo op GitHub Pages.
2. **Spelers**: typ namen of plak een hele lijst.
3. **Loting**: kies het aantal velden (standaard 4) en het aantal rondes, en klik op *Loting maken*.
4. **Rondes**: per ronde zie je wie met wie op welk veld speelt en wie rust. Vul de scores in.
5. **Stand**: individueel klassement. Op de startpagina kies je wie het tornooi wint: standaard wie het minst matchen verliest (bij gelijk aantal: het hoogste gemiddeld aantal gewonnen games per match). Andere keuzes: meest gewonnen matchen, meeste gewonnen games, beste gemiddelde gamesaldo of hoogste winstpercentage. Games en saldo tellen als gemiddelde per match.

## De loting

Regel: nooit twee keer dezelfde partner en nooit twee keer dezelfde tegenstander. Een vroegere partner mag later wel tegenstander zijn.

- Wie rust wordt eerlijk verdeeld; het aantal matchen per speler verschilt hoogstens 1. Met *Iedereen evenveel matchen* wordt de laatste ronde ingekort waar dat nodig is (bv. 20 spelers, 4 velden, 9 rondes: iedereen 7 matchen, laatste ronde 3 velden).
- De loting wordt gezocht met simulated annealing: start willekeurig, wissel telkens twee spelers binnen een ronde, en aanvaard af en toe een verslechtering om niet vast te lopen. Voor 20 spelers op 4 velden duurt dat ongeveer een seconde.
- Als herhalingen wiskundig niet te vermijden zijn (bv. 8 spelers en 7 rondes), worden ze zo eerlijk mogelijk gespreid en meldt de app hoeveel er zijn.

## Gegevens

Alles wordt automatisch in de browser bewaard (`localStorage`). Via *Instellingen & back-up* download je het tornooi als JSON-bestand en laad je het elders weer in.

## Gratis hosten

GitHub → Settings → Pages → *Deploy from a branch* → `main` / root.

## Tests

```bash
node tests/logic.test.js
```

Controleert 680 combinaties van spelers, velden en rondes, en dat 20 spelers op 4 velden zonder enige herhaling lukt (7 en 8 matchen elk).

## Maker

Gemaakt door [MKict](https://mkict.be). Het logo staat bovenaan (`mkict-logo-wit.png`) en onderaan elke pagina en op de afdrukken (`mkict-logo.png`).
