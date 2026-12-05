# Overzicht van de schema's

Automatisch gemaakt met `node tools/overzicht.js`. 592 schema's: **424 perfect**, **145 bewezen onmogelijk** (daar staat het beste gevonden schema), **23 niet beslist** (beste gevonden schema, niet bewezen dat het beter kan of niet).

- **perfect**: niemand speelt twee keer met dezelfde partner of tegen dezelfde tegenstander.
- **onmogelijk**: een perfect schema bestaat niet; de kolommen tonen de herhalingen in het beste gevonden schema.
- **open**: geen perfect schema gevonden en ook geen bewijs dat het niet bestaat.
- *Bewezen minimum*: het kleinste aantal herhaalde tegenstanders dat wiskundig zeker nodig is (telling of exacte solver). Staat er bij een schema "(minimum)", dan kan het bewezen niet beter. Is het schema hoger dan dat getal, dan is niet bewezen of het beter kan.
- *2x na elkaar rust*: hoe vaak iemand twee rondes na elkaar rust, en hoeveel daarvan onvermijdelijk is omdat per ronde meer dan de helft rust. Eén keer twee rondes na elkaar rusten telt bij het zoeken even zwaar als 2 herhaalde tegenstanders.
- *Ontmoet*: hoeveel verschillende mensen een speler tegenkomt (als partner of tegenstander), laagste tot hoogste.

## 4 spelers

| Velden | Rondes | Matchen p.p. | Resultaat | Herh. partner | Herh. tegenstander | Bewezen minimum | 2x na elkaar rust | Ontmoet | Bestand |
|---|---|---|---|---|---|---|---|---|---|
| 1 | 1 | 1 | ✔ perfect | 0 | 0 | 0 | 0 | 3–3 van 3 | `4-1-1.txt` |
| 1 | 2 | 2 | ✘ onmogelijk (telling: 2 matchen vragen 4 tegenstanders, er zijn er 3) | 0 | 2 (minimum) | 2 | 0 | 3–3 van 3 | `4-1-2.txt` |
| 1 | 3 | 3 | ✘ onmogelijk (telling: 3 matchen vragen 6 tegenstanders, er zijn er 3) | 0 | 6 (minimum) | 6 | 0 | 3–3 van 3 | `4-1-3.txt` |
| 1 | 4 | 4 | ✘ onmogelijk (telling: 4 matchen vragen 8 tegenstanders, er zijn er 3) | 2 | 10 (minimum) | 10 | 0 | 3–3 van 3 | `4-1-4.txt` |
| 1 | 5 | 5 | ✘ onmogelijk (telling: 5 matchen vragen 10 tegenstanders, er zijn er 3) | 4 | 14 (minimum) | 14 | 0 | 3–3 van 3 | `4-1-5.txt` |
| 1 | 6 | 6 | ✘ onmogelijk (telling: 6 matchen vragen 12 tegenstanders, er zijn er 3) | 6 | 18 (minimum) | 18 | 0 | 3–3 van 3 | `4-1-6.txt` |
| 1 | 7 | 7 | ✘ onmogelijk (telling: 7 matchen vragen 14 tegenstanders, er zijn er 3) | 8 | 22 (minimum) | 22 | 0 | 3–3 van 3 | `4-1-7.txt` |
| 1 | 8 | 8 | ✘ onmogelijk (telling: 8 matchen vragen 16 tegenstanders, er zijn er 3) | 10 | 26 (minimum) | 26 | 0 | 3–3 van 3 | `4-1-8.txt` |
| 1 | 9 | 9 | ✘ onmogelijk (telling: 9 matchen vragen 18 tegenstanders, er zijn er 3) | 12 | 30 (minimum) | 30 | 0 | 3–3 van 3 | `4-1-9.txt` |
| 1 | 10 | 10 | ✘ onmogelijk (telling: 10 matchen vragen 20 tegenstanders, er zijn er 3) | 14 | 34 (minimum) | 34 | 0 | 3–3 van 3 | `4-1-10.txt` |
| 1 | 11 | 11 | ✘ onmogelijk (telling: 11 matchen vragen 22 tegenstanders, er zijn er 3) | 16 | 38 (minimum) | 38 | 0 | 3–3 van 3 | `4-1-11.txt` |
| 1 | 12 | 12 | ✘ onmogelijk (telling: 12 matchen vragen 24 tegenstanders, er zijn er 3) | 18 | 42 (minimum) | 42 | 0 | 3–3 van 3 | `4-1-12.txt` |

## 5 spelers

| Velden | Rondes | Matchen p.p. | Resultaat | Herh. partner | Herh. tegenstander | Bewezen minimum | 2x na elkaar rust | Ontmoet | Bestand |
|---|---|---|---|---|---|---|---|---|---|
| 1 | 1 | 0-1 | ✔ perfect | 0 | 0 | 0 | 0 | 0–3 van 4 | `5-1-1.txt` |
| 1 | 2 | 1-2 | ✘ onmogelijk (bewezen door de exacte solver) | 0 | 1 (minimum) | 1 | 0 | 3–4 van 4 | `5-1-2.txt` |
| 1 | 3 | 2-3 | ✘ onmogelijk (telling: 3 matchen vragen 6 tegenstanders, er zijn er 4) | 0 | 2 (minimum) | 2 | 0 | 4–4 van 4 | `5-1-3.txt` |
| 1 | 4 | 3-4 | ✘ onmogelijk (telling: 4 matchen vragen 8 tegenstanders, er zijn er 4) | 0 | 6 (minimum) | 6 | 0 | 4–4 van 4 | `5-1-4.txt` |
| 1 | 5 | 4 | ✘ onmogelijk (telling: 4 matchen vragen 8 tegenstanders, er zijn er 4) | 0 | 10 (minimum) | 10 | 0 | 4–4 van 4 | `5-1-5.txt` |
| 1 | 6 | 4-5 | ✘ onmogelijk (telling: 5 matchen vragen 10 tegenstanders, er zijn er 4) | 2 | 14 (minimum) | 14 | 0 | 4–4 van 4 | `5-1-6.txt` |
| 1 | 7 | 5-6 | ✘ onmogelijk (telling: 6 matchen vragen 12 tegenstanders, er zijn er 4) | 4 | 18 (minimum) | 18 | 0 | 4–4 van 4 | `5-1-7.txt` |
| 1 | 8 | 6-7 | ✘ onmogelijk (telling: 7 matchen vragen 14 tegenstanders, er zijn er 4) | 6 | 22 (minimum) | 22 | 0 | 4–4 van 4 | `5-1-8.txt` |
| 1 | 9 | 7-8 | ✘ onmogelijk (telling: 8 matchen vragen 16 tegenstanders, er zijn er 4) | 8 | 26 (minimum) | 26 | 0 | 4–4 van 4 | `5-1-9.txt` |
| 1 | 10 | 8 | ✘ onmogelijk (telling: 8 matchen vragen 16 tegenstanders, er zijn er 4) | 10 | 30 (minimum) | 30 | 0 | 4–4 van 4 | `5-1-10.txt` |
| 1 | 11 | 8-9 | ✘ onmogelijk (telling: 9 matchen vragen 18 tegenstanders, er zijn er 4) | 12 | 34 (minimum) | 34 | 0 | 4–4 van 4 | `5-1-11.txt` |
| 1 | 12 | 9-10 | ✘ onmogelijk (telling: 10 matchen vragen 20 tegenstanders, er zijn er 4) | 14 | 38 (minimum) | 38 | 0 | 4–4 van 4 | `5-1-12.txt` |

## 6 spelers

| Velden | Rondes | Matchen p.p. | Resultaat | Herh. partner | Herh. tegenstander | Bewezen minimum | 2x na elkaar rust | Ontmoet | Bestand |
|---|---|---|---|---|---|---|---|---|---|
| 1 | 1 | 0-1 | ✔ perfect | 0 | 0 | 0 | 0 | 0–3 van 5 | `6-1-1.txt` |
| 1 | 2 | 1-2 | ✔ perfect | 0 | 0 | 0 | 0 | 3–5 van 5 | `6-1-2.txt` |
| 1 | 3 | 2 | ✘ onmogelijk (bewezen door de exacte solver) | 0 | 1 (minimum) | 1 | 0 | 5–5 van 5 | `6-1-3.txt` |
| 1 | 4 | 2-3 | ✘ onmogelijk (telling: 3 matchen vragen 6 tegenstanders, er zijn er 5) | 0 | 2 (minimum) | 2 | 0 | 4–5 van 5 | `6-1-4.txt` |
| 1 | 5 | 3-4 | ✘ onmogelijk (telling: 4 matchen vragen 8 tegenstanders, er zijn er 5) | 0 | 5 (minimum) | 5 | 0 | 5–5 van 5 | `6-1-5.txt` |
| 1 | 6 | 4 | ✘ onmogelijk (telling: 4 matchen vragen 8 tegenstanders, er zijn er 5) | 0 | 9 (minimum) | 9 | 0 | 5–5 van 5 | `6-1-6.txt` |
| 1 | 7 | 4-5 | ✘ onmogelijk (telling: 5 matchen vragen 10 tegenstanders, er zijn er 5) | 0 | 13 (minimum) | 13 | 0 | 5–5 van 5 | `6-1-7.txt` |
| 1 | 8 | 5-6 | ✘ onmogelijk (telling: 6 matchen vragen 12 tegenstanders, er zijn er 5) | 1 | 17 (minimum) | 17 | 0 | 5–5 van 5 | `6-1-8.txt` |
| 1 | 9 | 6 | ✘ onmogelijk (telling: 6 matchen vragen 12 tegenstanders, er zijn er 5) | 3 | 21 (minimum) | 21 | 0 | 5–5 van 5 | `6-1-9.txt` |
| 1 | 10 | 6-7 | ✘ onmogelijk (telling: 7 matchen vragen 14 tegenstanders, er zijn er 5) | 5 | 25 (minimum) | 25 | 0 | 5–5 van 5 | `6-1-10.txt` |
| 1 | 11 | 7-8 | ✘ onmogelijk (telling: 8 matchen vragen 16 tegenstanders, er zijn er 5) | 7 | 29 (minimum) | 29 | 0 | 5–5 van 5 | `6-1-11.txt` |
| 1 | 12 | 8 | ✘ onmogelijk (telling: 8 matchen vragen 16 tegenstanders, er zijn er 5) | 9 | 33 (minimum) | 33 | 0 | 5–5 van 5 | `6-1-12.txt` |

## 7 spelers

| Velden | Rondes | Matchen p.p. | Resultaat | Herh. partner | Herh. tegenstander | Bewezen minimum | 2x na elkaar rust | Ontmoet | Bestand |
|---|---|---|---|---|---|---|---|---|---|
| 1 | 1 | 0-1 | ✔ perfect | 0 | 0 | 0 | 0 | 0–3 van 6 | `7-1-1.txt` |
| 1 | 2 | 1-2 | ✔ perfect | 0 | 0 | 0 | 0 | 3–6 van 6 | `7-1-2.txt` |
| 1 | 3 | 1-2 | ? open | 0 | 1 | 0 | 0 | 3–6 van 6 | `7-1-3.txt` |
| 1 | 4 | 2-3 | ? open | 0 | 2 | 0 | 0 | 4–6 van 6 | `7-1-4.txt` |
| 1 | 5 | 2-3 | ✘ onmogelijk (bewezen door de exacte solver) | 0 | 3 | 1 | 0 | 4–6 van 6 | `7-1-5.txt` |
| 1 | 6 | 3-4 | ✘ onmogelijk (telling: 4 matchen vragen 8 tegenstanders, er zijn er 6) | 0 | 6 | 3 | 0 | 5–6 van 6 | `7-1-6.txt` |
| 1 | 7 | 4 | ✘ onmogelijk (telling: 4 matchen vragen 8 tegenstanders, er zijn er 6) | 0 | 8 | 7 | 0 | 6–6 van 6 | `7-1-7.txt` |
| 1 | 8 | 4-5 | ✘ onmogelijk (telling: 5 matchen vragen 10 tegenstanders, er zijn er 6) | 0 | 11 (minimum) | 11 | 3 (0 onvermijdelijk) | 6–6 van 6 | `7-1-8.txt` |
| 1 | 9 | 5-6 | ✘ onmogelijk (telling: 6 matchen vragen 12 tegenstanders, er zijn er 6) | 0 | 15 (minimum) | 15 | 0 | 6–6 van 6 | `7-1-9.txt` |
| 1 | 10 | 5-6 | ✘ onmogelijk (telling: 6 matchen vragen 12 tegenstanders, er zijn er 6) | 0 | 19 (minimum) | 19 | 5 (0 onvermijdelijk) | 6–6 van 6 | `7-1-10.txt` |
| 1 | 11 | 6-7 | ✘ onmogelijk (telling: 7 matchen vragen 14 tegenstanders, er zijn er 6) | 1 | 23 (minimum) | 23 | 5 (0 onvermijdelijk) | 6–6 van 6 | `7-1-11.txt` |
| 1 | 12 | 6-7 | ✘ onmogelijk (telling: 7 matchen vragen 14 tegenstanders, er zijn er 6) | 3 | 27 (minimum) | 27 | 0 | 6–6 van 6 | `7-1-12.txt` |

## 8 spelers

| Velden | Rondes | Matchen p.p. | Resultaat | Herh. partner | Herh. tegenstander | Bewezen minimum | 2x na elkaar rust | Ontmoet | Bestand |
|---|---|---|---|---|---|---|---|---|---|
| 1 | 1 | 0-1 | ✔ perfect | 0 | 0 | 0 | 0 | 0–3 van 7 | `8-1-1.txt` |
| 1 | 2 | 1 | ✔ perfect | 0 | 0 | 0 | 0 | 3–3 van 7 | `8-1-2.txt` |
| 1 | 3 | 1-2 | ? open | 0 | 2 | 0 | 0 | 3–3 van 7 | `8-1-3.txt` |
| 1 | 4 | 2 | ? open | 0 | 2 | 0 | 1 (0 onvermijdelijk) | 4–6 van 7 | `8-1-4.txt` |
| 1 | 5 | 2-3 | ? open | 0 | 2 | 0 | 2 (0 onvermijdelijk) | 5–6 van 7 | `8-1-5.txt` |
| 1 | 6 | 3 | ? open | 0 | 4 | 0 | 2 (0 onvermijdelijk) | 5–6 van 7 | `8-1-6.txt` |
| 1 | 7 | 3-4 | ✘ onmogelijk (telling: 4 matchen vragen 8 tegenstanders, er zijn er 7) | 0 | 3 | 2 | 4 (0 onvermijdelijk) | 6–7 van 7 | `8-1-7.txt` |
| 1 | 8 | 4 | ✘ onmogelijk (telling: 4 matchen vragen 8 tegenstanders, er zijn er 7) | 0 | 4 (minimum) | 4 | 7 (0 onvermijdelijk) | 7–7 van 7 | `8-1-8.txt` |
| 1 | 9 | 4-5 | ✘ onmogelijk (telling: 5 matchen vragen 10 tegenstanders, er zijn er 7) | 0 | 8 (minimum) | 8 | 8 (0 onvermijdelijk) | 7–7 van 7 | `8-1-9.txt` |
| 1 | 10 | 5 | ✘ onmogelijk (telling: 5 matchen vragen 10 tegenstanders, er zijn er 7) | 0 | 12 (minimum) | 12 | 9 (0 onvermijdelijk) | 7–7 van 7 | `8-1-10.txt` |
| 1 | 11 | 5-6 | ✘ onmogelijk (telling: 6 matchen vragen 12 tegenstanders, er zijn er 7) | 0 | 16 (minimum) | 16 | 11 (0 onvermijdelijk) | 7–7 van 7 | `8-1-11.txt` |
| 1 | 12 | 6 | ✘ onmogelijk (telling: 6 matchen vragen 12 tegenstanders, er zijn er 7) | 0 | 20 (minimum) | 20 | 10 (0 onvermijdelijk) | 7–7 van 7 | `8-1-12.txt` |
| 2 | 1 | 1 | ✔ perfect | 0 | 0 | 0 | 0 | 3–3 van 7 | `8-2-1.txt` |
| 2 | 2 | 2 | ✔ perfect | 0 | 0 | 0 | 0 | 5–5 van 7 | `8-2-2.txt` |
| 2 | 3 | 3 | ✔ perfect | 0 | 0 | 0 | 0 | 6–6 van 7 | `8-2-3.txt` |
| 2 | 4 | 4 | ✘ onmogelijk (telling: 4 matchen vragen 8 tegenstanders, er zijn er 7) | 0 | 4 (minimum) | 4 | 0 | 7–7 van 7 | `8-2-4.txt` |
| 2 | 5 | 5 | ✘ onmogelijk (telling: 5 matchen vragen 10 tegenstanders, er zijn er 7) | 0 | 12 (minimum) | 12 | 0 | 7–7 van 7 | `8-2-5.txt` |
| 2 | 6 | 6 | ✘ onmogelijk (telling: 6 matchen vragen 12 tegenstanders, er zijn er 7) | 0 | 20 (minimum) | 20 | 0 | 7–7 van 7 | `8-2-6.txt` |
| 2 | 7 | 7 | ✘ onmogelijk (telling: 7 matchen vragen 14 tegenstanders, er zijn er 7) | 0 | 28 (minimum) | 28 | 0 | 7–7 van 7 | `8-2-7.txt` |
| 2 | 8 | 8 | ✘ onmogelijk (telling: 8 matchen vragen 16 tegenstanders, er zijn er 7) | 4 | 36 (minimum) | 36 | 0 | 7–7 van 7 | `8-2-8.txt` |
| 2 | 9 | 9 | ✘ onmogelijk (telling: 9 matchen vragen 18 tegenstanders, er zijn er 7) | 8 | 44 (minimum) | 44 | 0 | 7–7 van 7 | `8-2-9.txt` |
| 2 | 10 | 10 | ✘ onmogelijk (telling: 10 matchen vragen 20 tegenstanders, er zijn er 7) | 12 | 52 (minimum) | 52 | 0 | 7–7 van 7 | `8-2-10.txt` |
| 2 | 11 | 11 | ✘ onmogelijk (telling: 11 matchen vragen 22 tegenstanders, er zijn er 7) | 16 | 60 (minimum) | 60 | 0 | 7–7 van 7 | `8-2-11.txt` |
| 2 | 12 | 12 | ✘ onmogelijk (telling: 12 matchen vragen 24 tegenstanders, er zijn er 7) | 20 | 68 (minimum) | 68 | 0 | 7–7 van 7 | `8-2-12.txt` |

## 9 spelers

| Velden | Rondes | Matchen p.p. | Resultaat | Herh. partner | Herh. tegenstander | Bewezen minimum | 2x na elkaar rust | Ontmoet | Bestand |
|---|---|---|---|---|---|---|---|---|---|
| 1 | 1 | 0-1 | ✔ perfect | 0 | 0 | 0 | 0 | 0–3 van 8 | `9-1-1.txt` |
| 1 | 2 | 0-1 | ✔ perfect | 0 | 0 | 0 | 1 (1 onvermijdelijk) | 0–3 van 8 | `9-1-2.txt` |
| 1 | 3 | 1-2 | ? open | 0 | 1 | 0 | 2 (2 onvermijdelijk) | 3–4 van 8 | `9-1-3.txt` |
| 1 | 4 | 1-2 | ✔ perfect | 0 | 0 | 0 | 4 (3 onvermijdelijk) | 3–6 van 8 | `9-1-4.txt` |
| 1 | 5 | 2-3 | ? open | 0 | 3 | 0 | 4 (4 onvermijdelijk) | 4–6 van 8 | `9-1-5.txt` |
| 1 | 6 | 2-3 | ? open | 0 | 4 | 0 | 5 (5 onvermijdelijk) | 4–6 van 8 | `9-1-6.txt` |
| 1 | 7 | 3-4 | ? open | 0 | 5 | 0 | 6 (6 onvermijdelijk) | 5–6 van 8 | `9-1-7.txt` |
| 1 | 8 | 3-4 | ✔ perfect | 0 | 0 | 0 | 14 (7 onvermijdelijk) | 6–8 van 8 | `9-1-8.txt` |
| 1 | 9 | 4 | ✔ perfect | 0 | 0 | 0 | 17 (8 onvermijdelijk) | 8–8 van 8 | `9-1-9.txt` |
| 1 | 10 | 4-5 | ✘ onmogelijk (telling: 5 matchen vragen 10 tegenstanders, er zijn er 8) | 0 | 4 (minimum) | 4 | 17 (9 onvermijdelijk) | 8–8 van 8 | `9-1-10.txt` |
| 1 | 11 | 4-5 | ✘ onmogelijk (telling: 5 matchen vragen 10 tegenstanders, er zijn er 8) | 0 | 8 (minimum) | 8 | 19 (10 onvermijdelijk) | 8–8 van 8 | `9-1-11.txt` |
| 1 | 12 | 5-6 | ✘ onmogelijk (telling: 6 matchen vragen 12 tegenstanders, er zijn er 8) | 0 | 12 (minimum) | 12 | 20 (11 onvermijdelijk) | 8–8 van 8 | `9-1-12.txt` |
| 2 | 1 | 0-1 | ✔ perfect | 0 | 0 | 0 | 0 | 0–3 van 8 | `9-2-1.txt` |
| 2 | 2 | 1-2 | ✔ perfect | 0 | 0 | 0 | 0 | 3–6 van 8 | `9-2-2.txt` |
| 2 | 3 | 2-3 | ✔ perfect | 0 | 0 | 0 | 0 | 5–7 van 8 | `9-2-3.txt` |
| 2 | 4 | 3-4 | ✘ onmogelijk (bewezen door de exacte solver) | 0 | 2 | 1 | 0 | 6–8 van 8 | `9-2-4.txt` |
| 2 | 5 | 4-5 | ✘ onmogelijk (telling: 5 matchen vragen 10 tegenstanders, er zijn er 8) | 0 | 6 | 4 | 0 | 8–8 van 8 | `9-2-5.txt` |
| 2 | 5 (gelijk) | 4 | ✘ onmogelijk (bewezen door de exacte solver) | 0 | 3 | 1 | 0 | 7–8 van 8 | `9-2-5-gelijk.txt` |
| 2 | 6 | 5-6 | ✘ onmogelijk (telling: 6 matchen vragen 12 tegenstanders, er zijn er 8) | 0 | 12 (minimum) | 12 | 0 | 8–8 van 8 | `9-2-6.txt` |
| 2 | 7 | 6-7 | ✘ onmogelijk (telling: 7 matchen vragen 14 tegenstanders, er zijn er 8) | 0 | 20 (minimum) | 20 | 0 | 8–8 van 8 | `9-2-7.txt` |
| 2 | 8 | 7-8 | ✘ onmogelijk (telling: 8 matchen vragen 16 tegenstanders, er zijn er 8) | 0 | 28 (minimum) | 28 | 0 | 8–8 van 8 | `9-2-8.txt` |
| 2 | 9 | 8 | ✘ onmogelijk (telling: 8 matchen vragen 16 tegenstanders, er zijn er 8) | 0 | 36 (minimum) | 36 | 0 | 8–8 van 8 | `9-2-9.txt` |
| 2 | 10 | 8-9 | ✘ onmogelijk (telling: 9 matchen vragen 18 tegenstanders, er zijn er 8) | 4 | 44 (minimum) | 44 | 0 | 8–8 van 8 | `9-2-10.txt` |
| 2 | 11 | 9-10 | ✘ onmogelijk (telling: 10 matchen vragen 20 tegenstanders, er zijn er 8) | 8 | 52 (minimum) | 52 | 0 | 8–8 van 8 | `9-2-11.txt` |
| 2 | 12 | 10-11 | ✘ onmogelijk (telling: 11 matchen vragen 22 tegenstanders, er zijn er 8) | 12 | 60 (minimum) | 60 | 0 | 8–8 van 8 | `9-2-12.txt` |

## 10 spelers

| Velden | Rondes | Matchen p.p. | Resultaat | Herh. partner | Herh. tegenstander | Bewezen minimum | 2x na elkaar rust | Ontmoet | Bestand |
|---|---|---|---|---|---|---|---|---|---|
| 1 | 1 | 0-1 | ✔ perfect | 0 | 0 | 0 | 0 | 0–3 van 9 | `10-1-1.txt` |
| 1 | 2 | 0-1 | ✔ perfect | 0 | 0 | 0 | 2 (2 onvermijdelijk) | 0–3 van 9 | `10-1-2.txt` |
| 1 | 3 | 1-2 | ✔ perfect | 0 | 0 | 0 | 4 (4 onvermijdelijk) | 3–5 van 9 | `10-1-3.txt` |
| 1 | 4 | 1-2 | ✔ perfect | 0 | 0 | 0 | 6 (6 onvermijdelijk) | 3–5 van 9 | `10-1-4.txt` |
| 1 | 5 | 2 | ? open | 0 | 1 | 0 | 8 (8 onvermijdelijk) | 5–5 van 9 | `10-1-5.txt` |
| 1 | 6 | 2-3 | ✔ perfect | 0 | 0 | 0 | 10 (10 onvermijdelijk) | 5–7 van 9 | `10-1-6.txt` |
| 1 | 7 | 2-3 | ✔ perfect | 0 | 0 | 0 | 12 (12 onvermijdelijk) | 5–7 van 9 | `10-1-7.txt` |
| 1 | 8 | 3-4 | ✔ perfect | 0 | 0 | 0 | 18 (14 onvermijdelijk) | 6–9 van 9 | `10-1-8.txt` |
| 1 | 9 | 3-4 | ✔ perfect | 0 | 0 | 0 | 22 (16 onvermijdelijk) | 7–9 van 9 | `10-1-9.txt` |
| 1 | 10 | 4 | ✔ perfect | 0 | 0 | 0 | 26 (18 onvermijdelijk) | 8–9 van 9 | `10-1-10.txt` |
| 1 | 11 | 4-5 | ✘ onmogelijk (telling: 5 matchen vragen 10 tegenstanders, er zijn er 9) | 0 | 2 (minimum) | 2 | 30 (20 onvermijdelijk) | 9–9 van 9 | `10-1-11.txt` |
| 1 | 12 | 4-5 | ✘ onmogelijk (telling: 5 matchen vragen 10 tegenstanders, er zijn er 9) | 0 | 4 (minimum) | 4 | 31 (22 onvermijdelijk) | 9–9 van 9 | `10-1-12.txt` |
| 2 | 1 | 0-1 | ✔ perfect | 0 | 0 | 0 | 0 | 0–3 van 9 | `10-2-1.txt` |
| 2 | 2 | 1-2 | ✔ perfect | 0 | 0 | 0 | 0 | 3–6 van 9 | `10-2-2.txt` |
| 2 | 3 | 2-3 | ✔ perfect | 0 | 0 | 0 | 0 | 5–8 van 9 | `10-2-3.txt` |
| 2 | 3 (gelijk) | 2 | ✔ perfect | 0 | 0 | 0 | 0 | 5–6 van 9 | `10-2-3-gelijk.txt` |
| 2 | 4 | 3-4 | ✔ perfect | 0 | 0 | 0 | 0 | 7–8 van 9 | `10-2-4.txt` |
| 2 | 5 | 4 | ✔ perfect | 0 | 0 | 0 | 0 | 8–8 van 9 | `10-2-5.txt` |
| 2 | 6 | 4-5 | ✘ onmogelijk (telling: 5 matchen vragen 10 tegenstanders, er zijn er 9) | 0 | 4 (minimum) | 4 | 0 | 8–9 van 9 | `10-2-6.txt` |
| 2 | 7 | 5-6 | ✘ onmogelijk (telling: 6 matchen vragen 12 tegenstanders, er zijn er 9) | 0 | 11 (minimum) | 11 | 0 | 9–9 van 9 | `10-2-7.txt` |
| 2 | 8 | 6-7 | ✘ onmogelijk (telling: 7 matchen vragen 14 tegenstanders, er zijn er 9) | 0 | 19 (minimum) | 19 | 0 | 9–9 van 9 | `10-2-8.txt` |
| 2 | 8 (gelijk) | 6 | ✘ onmogelijk (telling: 6 matchen vragen 12 tegenstanders, er zijn er 9) | 0 | 15 (minimum) | 15 | 0 | 9–9 van 9 | `10-2-8-gelijk.txt` |
| 2 | 9 | 7-8 | ✘ onmogelijk (telling: 8 matchen vragen 16 tegenstanders, er zijn er 9) | 0 | 27 (minimum) | 27 | 0 | 9–9 van 9 | `10-2-9.txt` |
| 2 | 10 | 8 | ✘ onmogelijk (telling: 8 matchen vragen 16 tegenstanders, er zijn er 9) | 0 | 35 (minimum) | 35 | 0 | 9–9 van 9 | `10-2-10.txt` |
| 2 | 11 | 8-9 | ✘ onmogelijk (telling: 9 matchen vragen 18 tegenstanders, er zijn er 9) | 0 | 43 (minimum) | 43 | 0 | 9–9 van 9 | `10-2-11.txt` |
| 2 | 12 | 9-10 | ✘ onmogelijk (telling: 10 matchen vragen 20 tegenstanders, er zijn er 9) | 3 | 51 (minimum) | 51 | 0 | 9–9 van 9 | `10-2-12.txt` |

## 11 spelers

| Velden | Rondes | Matchen p.p. | Resultaat | Herh. partner | Herh. tegenstander | Bewezen minimum | 2x na elkaar rust | Ontmoet | Bestand |
|---|---|---|---|---|---|---|---|---|---|
| 1 | 1 | 0-1 | ✔ perfect | 0 | 0 | 0 | 0 | 0–3 van 10 | `11-1-1.txt` |
| 1 | 2 | 0-1 | ✔ perfect | 0 | 0 | 0 | 3 (3 onvermijdelijk) | 0–3 van 10 | `11-1-2.txt` |
| 1 | 3 | 1-2 | ✔ perfect | 0 | 0 | 0 | 6 (6 onvermijdelijk) | 3–6 van 10 | `11-1-3.txt` |
| 1 | 4 | 1-2 | ✔ perfect | 0 | 0 | 0 | 9 (9 onvermijdelijk) | 3–6 van 10 | `11-1-4.txt` |
| 1 | 5 | 1-2 | ✔ perfect | 0 | 0 | 0 | 12 (12 onvermijdelijk) | 3–6 van 10 | `11-1-5.txt` |
| 1 | 6 | 2-3 | ✔ perfect | 0 | 0 | 0 | 15 (15 onvermijdelijk) | 5–7 van 10 | `11-1-6.txt` |
| 1 | 7 | 2-3 | ✔ perfect | 0 | 0 | 0 | 18 (18 onvermijdelijk) | 5–8 van 10 | `11-1-7.txt` |
| 1 | 8 | 2-3 | ✔ perfect | 0 | 0 | 0 | 22 (21 onvermijdelijk) | 5–8 van 10 | `11-1-8.txt` |
| 1 | 9 | 3-4 | ✔ perfect | 0 | 0 | 0 | 27 (24 onvermijdelijk) | 7–9 van 10 | `11-1-9.txt` |
| 1 | 10 | 3-4 | ✔ perfect | 0 | 0 | 0 | 31 (27 onvermijdelijk) | 7–10 van 10 | `11-1-10.txt` |
| 1 | 11 | 4 | ✔ perfect | 0 | 0 | 0 | 37 (30 onvermijdelijk) | 9–10 van 10 | `11-1-11.txt` |
| 1 | 12 | 4-5 | ✔ perfect | 0 | 0 | 0 | 43 (33 onvermijdelijk) | 9–10 van 10 | `11-1-12.txt` |
| 2 | 1 | 0-1 | ✔ perfect | 0 | 0 | 0 | 0 | 0–3 van 10 | `11-2-1.txt` |
| 2 | 2 | 1-2 | ✔ perfect | 0 | 0 | 0 | 0 | 3–6 van 10 | `11-2-2.txt` |
| 2 | 3 | 2-3 | ✔ perfect | 0 | 0 | 0 | 0 | 5–8 van 10 | `11-2-3.txt` |
| 2 | 4 | 2-3 | ✔ perfect | 0 | 0 | 0 | 0 | 6–8 van 10 | `11-2-4.txt` |
| 2 | 5 | 3-4 | ✔ perfect | 0 | 0 | 0 | 0 | 7–9 van 10 | `11-2-5.txt` |
| 2 | 6 | 4-5 | ✔ perfect | 0 | 0 | 0 | 0 | 8–10 van 10 | `11-2-6.txt` |
| 2 | 6 (gelijk) | 4 | ✔ perfect | 0 | 0 | 0 | 0 | 8–10 van 10 | `11-2-6-gelijk.txt` |
| 2 | 7 | 5-6 | ✘ onmogelijk (telling: 6 matchen vragen 12 tegenstanders, er zijn er 10) | 0 | 3 | 1 | 0 | 10–10 van 10 | `11-2-7.txt` |
| 2 | 8 | 5-6 | ✘ onmogelijk (telling: 6 matchen vragen 12 tegenstanders, er zijn er 10) | 0 | 9 (minimum) | 9 | 0 | 10–10 van 10 | `11-2-8.txt` |
| 2 | 9 | 6-7 | ✘ onmogelijk (telling: 7 matchen vragen 14 tegenstanders, er zijn er 10) | 0 | 17 (minimum) | 17 | 0 | 10–10 van 10 | `11-2-9.txt` |
| 2 | 10 | 7-8 | ✘ onmogelijk (telling: 8 matchen vragen 16 tegenstanders, er zijn er 10) | 0 | 25 (minimum) | 25 | 0 | 10–10 van 10 | `11-2-10.txt` |
| 2 | 11 | 8 | ✘ onmogelijk (telling: 8 matchen vragen 16 tegenstanders, er zijn er 10) | 0 | 33 (minimum) | 33 | 0 | 10–10 van 10 | `11-2-11.txt` |
| 2 | 12 | 8-9 | ✘ onmogelijk (telling: 9 matchen vragen 18 tegenstanders, er zijn er 10) | 0 | 41 (minimum) | 41 | 0 | 10–10 van 10 | `11-2-12.txt` |

## 12 spelers

| Velden | Rondes | Matchen p.p. | Resultaat | Herh. partner | Herh. tegenstander | Bewezen minimum | 2x na elkaar rust | Ontmoet | Bestand |
|---|---|---|---|---|---|---|---|---|---|
| 1 | 1 | 0-1 | ✔ perfect | 0 | 0 | 0 | 0 | 0–3 van 11 | `12-1-1.txt` |
| 1 | 2 | 0-1 | ✔ perfect | 0 | 0 | 0 | 4 (4 onvermijdelijk) | 0–3 van 11 | `12-1-2.txt` |
| 1 | 3 | 1 | ✔ perfect | 0 | 0 | 0 | 8 (8 onvermijdelijk) | 3–3 van 11 | `12-1-3.txt` |
| 1 | 4 | 1-2 | ✔ perfect | 0 | 0 | 0 | 12 (12 onvermijdelijk) | 3–6 van 11 | `12-1-4.txt` |
| 1 | 5 | 1-2 | ✔ perfect | 0 | 0 | 0 | 16 (16 onvermijdelijk) | 3–6 van 11 | `12-1-5.txt` |
| 1 | 6 | 2 | ✔ perfect | 0 | 0 | 0 | 20 (20 onvermijdelijk) | 5–6 van 11 | `12-1-6.txt` |
| 1 | 7 | 2-3 | ✔ perfect | 0 | 0 | 0 | 24 (24 onvermijdelijk) | 5–9 van 11 | `12-1-7.txt` |
| 1 | 8 | 2-3 | ✔ perfect | 0 | 0 | 0 | 29 (28 onvermijdelijk) | 5–8 van 11 | `12-1-8.txt` |
| 1 | 9 | 3 | ✔ perfect | 0 | 0 | 0 | 34 (32 onvermijdelijk) | 7–9 van 11 | `12-1-9.txt` |
| 1 | 10 | 3-4 | ✔ perfect | 0 | 0 | 0 | 39 (36 onvermijdelijk) | 7–10 van 11 | `12-1-10.txt` |
| 1 | 11 | 3-4 | ✔ perfect | 0 | 0 | 0 | 43 (40 onvermijdelijk) | 7–11 van 11 | `12-1-11.txt` |
| 1 | 12 | 4 | ✔ perfect | 0 | 0 | 0 | 49 (44 onvermijdelijk) | 9–11 van 11 | `12-1-12.txt` |
| 2 | 1 | 0-1 | ✔ perfect | 0 | 0 | 0 | 0 | 0–3 van 11 | `12-2-1.txt` |
| 2 | 2 | 1-2 | ✔ perfect | 0 | 0 | 0 | 0 | 3–6 van 11 | `12-2-2.txt` |
| 2 | 2 (gelijk) | 1 | ✔ perfect | 0 | 0 | 0 | 0 | 3–3 van 11 | `12-2-2-gelijk.txt` |
| 2 | 3 | 2 | ✔ perfect | 0 | 0 | 0 | 0 | 6–6 van 11 | `12-2-3.txt` |
| 2 | 4 | 2-3 | ✔ perfect | 0 | 0 | 0 | 0 | 6–9 van 11 | `12-2-4.txt` |
| 2 | 5 | 3-4 | ✔ perfect | 0 | 0 | 0 | 0 | 7–11 van 11 | `12-2-5.txt` |
| 2 | 5 (gelijk) | 3 | ✔ perfect | 0 | 0 | 0 | 0 | 7–9 van 11 | `12-2-5-gelijk.txt` |
| 2 | 6 | 4 | ✔ perfect | 0 | 0 | 0 | 0 | 9–11 van 11 | `12-2-6.txt` |
| 2 | 7 | 4-5 | ✔ perfect | 0 | 0 | 0 | 0 | 9–11 van 11 | `12-2-7.txt` |
| 2 | 8 | 5-6 | ✘ onmogelijk (telling: 6 matchen vragen 12 tegenstanders, er zijn er 11) | 0 | 2 (minimum) | 2 | 6 (0 onvermijdelijk) | 10–11 van 11 | `12-2-8.txt` |
| 2 | 8 (gelijk) | 5 | ✔ perfect | 0 | 0 | 0 | 3 (0 onvermijdelijk) | 10–11 van 11 | `12-2-8-gelijk.txt` |
| 2 | 9 | 6 | ✘ onmogelijk (telling: 6 matchen vragen 12 tegenstanders, er zijn er 11) | 0 | 6 (minimum) | 6 | 0 | 11–11 van 11 | `12-2-9.txt` |
| 2 | 10 | 6-7 | ✘ onmogelijk (telling: 7 matchen vragen 14 tegenstanders, er zijn er 11) | 0 | 14 (minimum) | 14 | 0 | 11–11 van 11 | `12-2-10.txt` |
| 2 | 11 | 7-8 | ✘ onmogelijk (telling: 8 matchen vragen 16 tegenstanders, er zijn er 11) | 0 | 22 (minimum) | 22 | 0 | 11–11 van 11 | `12-2-11.txt` |
| 2 | 11 (gelijk) | 7 | ✘ onmogelijk (telling: 7 matchen vragen 14 tegenstanders, er zijn er 11) | 0 | 18 (minimum) | 18 | 0 | 11–11 van 11 | `12-2-11-gelijk.txt` |
| 2 | 12 | 8 | ✘ onmogelijk (telling: 8 matchen vragen 16 tegenstanders, er zijn er 11) | 0 | 30 (minimum) | 30 | 0 | 11–11 van 11 | `12-2-12.txt` |
| 3 | 1 | 1 | ✔ perfect | 0 | 0 | 0 | 0 | 3–3 van 11 | `12-3-1.txt` |
| 3 | 2 | 2 | ✔ perfect | 0 | 0 | 0 | 0 | 5–6 van 11 | `12-3-2.txt` |
| 3 | 3 | 3 | ✔ perfect | 0 | 0 | 0 | 0 | 6–9 van 11 | `12-3-3.txt` |
| 3 | 4 | 4 | ✔ perfect | 0 | 0 | 0 | 0 | 8–10 van 11 | `12-3-4.txt` |
| 3 | 5 | 5 | ✘ onmogelijk (bewezen door de exacte solver) | 0 | 2 | 1 | 0 | 9–11 van 11 | `12-3-5.txt` |
| 3 | 6 | 6 | ✘ onmogelijk (telling: 6 matchen vragen 12 tegenstanders, er zijn er 11) | 0 | 6 (minimum) | 6 | 0 | 11–11 van 11 | `12-3-6.txt` |
| 3 | 7 | 7 | ✘ onmogelijk (telling: 7 matchen vragen 14 tegenstanders, er zijn er 11) | 0 | 18 (minimum) | 18 | 0 | 11–11 van 11 | `12-3-7.txt` |
| 3 | 8 | 8 | ✘ onmogelijk (telling: 8 matchen vragen 16 tegenstanders, er zijn er 11) | 0 | 30 (minimum) | 30 | 0 | 11–11 van 11 | `12-3-8.txt` |
| 3 | 9 | 9 | ✘ onmogelijk (telling: 9 matchen vragen 18 tegenstanders, er zijn er 11) | 0 | 42 (minimum) | 42 | 0 | 11–11 van 11 | `12-3-9.txt` |
| 3 | 10 | 10 | ✘ onmogelijk (telling: 10 matchen vragen 20 tegenstanders, er zijn er 11) | 0 | 54 (minimum) | 54 | 0 | 11–11 van 11 | `12-3-10.txt` |
| 3 | 11 | 11 | ✘ onmogelijk (telling: 11 matchen vragen 22 tegenstanders, er zijn er 11) | 0 | 66 (minimum) | 66 | 0 | 11–11 van 11 | `12-3-11.txt` |
| 3 | 12 | 12 | ✘ onmogelijk (telling: 12 matchen vragen 24 tegenstanders, er zijn er 11) | 6 | 78 (minimum) | 78 | 0 | 11–11 van 11 | `12-3-12.txt` |

## 13 spelers

| Velden | Rondes | Matchen p.p. | Resultaat | Herh. partner | Herh. tegenstander | Bewezen minimum | 2x na elkaar rust | Ontmoet | Bestand |
|---|---|---|---|---|---|---|---|---|---|
| 1 | 1 | 0-1 | ✔ perfect | 0 | 0 | 0 | 0 | 0–3 van 12 | `13-1-1.txt` |
| 1 | 2 | 0-1 | ✔ perfect | 0 | 0 | 0 | 5 (5 onvermijdelijk) | 0–3 van 12 | `13-1-2.txt` |
| 1 | 3 | 0-1 | ✔ perfect | 0 | 0 | 0 | 10 (10 onvermijdelijk) | 0–3 van 12 | `13-1-3.txt` |
| 1 | 4 | 1-2 | ✔ perfect | 0 | 0 | 0 | 15 (15 onvermijdelijk) | 3–6 van 12 | `13-1-4.txt` |
| 1 | 5 | 1-2 | ✔ perfect | 0 | 0 | 0 | 20 (20 onvermijdelijk) | 3–6 van 12 | `13-1-5.txt` |
| 1 | 6 | 1-2 | ✔ perfect | 0 | 0 | 0 | 25 (25 onvermijdelijk) | 3–6 van 12 | `13-1-6.txt` |
| 1 | 7 | 2-3 | ✔ perfect | 0 | 0 | 0 | 30 (30 onvermijdelijk) | 5–8 van 12 | `13-1-7.txt` |
| 1 | 8 | 2-3 | ✔ perfect | 0 | 0 | 0 | 35 (35 onvermijdelijk) | 5–9 van 12 | `13-1-8.txt` |
| 1 | 9 | 2-3 | ✔ perfect | 0 | 0 | 0 | 41 (40 onvermijdelijk) | 5–9 van 12 | `13-1-9.txt` |
| 1 | 10 | 3-4 | ✔ perfect | 0 | 0 | 0 | 46 (45 onvermijdelijk) | 8–10 van 12 | `13-1-10.txt` |
| 1 | 11 | 3-4 | ✔ perfect | 0 | 0 | 0 | 54 (50 onvermijdelijk) | 8–11 van 12 | `13-1-11.txt` |
| 1 | 12 | 3-4 | ✔ perfect | 0 | 0 | 0 | 58 (55 onvermijdelijk) | 8–12 van 12 | `13-1-12.txt` |
| 2 | 1 | 0-1 | ✔ perfect | 0 | 0 | 0 | 0 | 0–3 van 12 | `13-2-1.txt` |
| 2 | 2 | 1-2 | ✔ perfect | 0 | 0 | 0 | 0 | 3–6 van 12 | `13-2-2.txt` |
| 2 | 3 | 1-2 | ✔ perfect | 0 | 0 | 0 | 0 | 3–6 van 12 | `13-2-3.txt` |
| 2 | 4 | 2-3 | ✔ perfect | 0 | 0 | 0 | 0 | 5–8 van 12 | `13-2-4.txt` |
| 2 | 5 | 3-4 | ✔ perfect | 0 | 0 | 0 | 0 | 7–10 van 12 | `13-2-5.txt` |
| 2 | 6 | 3-4 | ✔ perfect | 0 | 0 | 0 | 0 | 7–11 van 12 | `13-2-6.txt` |
| 2 | 7 | 4-5 | ✔ perfect | 0 | 0 | 0 | 0 | 9–12 van 12 | `13-2-7.txt` |
| 2 | 7 (gelijk) | 4 | ✔ perfect | 0 | 0 | 0 | 1 (1 onvermijdelijk) | 9–11 van 12 | `13-2-7-gelijk.txt` |
| 2 | 8 | 4-5 | ✔ perfect | 0 | 0 | 0 | 5 (0 onvermijdelijk) | 10–12 van 12 | `13-2-8.txt` |
| 2 | 9 | 5-6 | ✔ perfect | 0 | 0 | 0 | 6 (0 onvermijdelijk) | 11–12 van 12 | `13-2-9.txt` |
| 2 | 10 | 6-7 | ✘ onmogelijk (telling: 7 matchen vragen 14 tegenstanders, er zijn er 12) | 0 | 3 | 2 | 12 (0 onvermijdelijk) | 12–12 van 12 | `13-2-10.txt` |
| 2 | 11 | 6-7 | ✘ onmogelijk (telling: 7 matchen vragen 14 tegenstanders, er zijn er 12) | 0 | 10 (minimum) | 10 | 7 (0 onvermijdelijk) | 12–12 van 12 | `13-2-11.txt` |
| 2 | 12 | 7-8 | ✘ onmogelijk (telling: 8 matchen vragen 16 tegenstanders, er zijn er 12) | 0 | 18 (minimum) | 18 | 0 | 12–12 van 12 | `13-2-12.txt` |
| 3 | 1 | 0-1 | ✔ perfect | 0 | 0 | 0 | 0 | 0–3 van 12 | `13-3-1.txt` |
| 3 | 2 | 1-2 | ✔ perfect | 0 | 0 | 0 | 0 | 3–6 van 12 | `13-3-2.txt` |
| 3 | 3 | 2-3 | ✔ perfect | 0 | 0 | 0 | 0 | 6–9 van 12 | `13-3-3.txt` |
| 3 | 4 | 3-4 | ✔ perfect | 0 | 0 | 0 | 0 | 8–11 van 12 | `13-3-4.txt` |
| 3 | 5 | 4-5 | ✔ perfect | 0 | 0 | 0 | 0 | 9–12 van 12 | `13-3-5.txt` |
| 3 | 5 (gelijk) | 4 | ✔ perfect | 0 | 0 | 0 | 0 | 9–12 van 12 | `13-3-5-gelijk.txt` |
| 3 | 6 | 5-6 | ✔ perfect | 0 | 0 | 0 | 0 | 11–12 van 12 | `13-3-6.txt` |
| 3 | 7 | 6-7 | ✘ onmogelijk (telling: 7 matchen vragen 14 tegenstanders, er zijn er 12) | 0 | 7 | 6 | 0 | 12–12 van 12 | `13-3-7.txt` |
| 3 | 8 | 7-8 | ✘ onmogelijk (telling: 8 matchen vragen 16 tegenstanders, er zijn er 12) | 0 | 18 (minimum) | 18 | 0 | 12–12 van 12 | `13-3-8.txt` |
| 3 | 9 | 8-9 | ✘ onmogelijk (telling: 9 matchen vragen 18 tegenstanders, er zijn er 12) | 0 | 30 (minimum) | 30 | 0 | 12–12 van 12 | `13-3-9.txt` |
| 3 | 9 (gelijk) | 8 | ✘ onmogelijk (telling: 8 matchen vragen 16 tegenstanders, er zijn er 12) | 0 | 26 (minimum) | 26 | 0 | 12–12 van 12 | `13-3-9-gelijk.txt` |
| 3 | 10 | 9-10 | ✘ onmogelijk (telling: 10 matchen vragen 20 tegenstanders, er zijn er 12) | 0 | 42 (minimum) | 42 | 0 | 12–12 van 12 | `13-3-10.txt` |
| 3 | 11 | 10-11 | ✘ onmogelijk (telling: 11 matchen vragen 22 tegenstanders, er zijn er 12) | 0 | 54 (minimum) | 54 | 0 | 12–12 van 12 | `13-3-11.txt` |
| 3 | 12 | 11-12 | ✘ onmogelijk (telling: 12 matchen vragen 24 tegenstanders, er zijn er 12) | 0 | 66 (minimum) | 66 | 0 | 12–12 van 12 | `13-3-12.txt` |

## 14 spelers

| Velden | Rondes | Matchen p.p. | Resultaat | Herh. partner | Herh. tegenstander | Bewezen minimum | 2x na elkaar rust | Ontmoet | Bestand |
|---|---|---|---|---|---|---|---|---|---|
| 1 | 1 | 0-1 | ✔ perfect | 0 | 0 | 0 | 0 | 0–3 van 13 | `14-1-1.txt` |
| 1 | 2 | 0-1 | ✔ perfect | 0 | 0 | 0 | 6 (6 onvermijdelijk) | 0–3 van 13 | `14-1-2.txt` |
| 1 | 3 | 0-1 | ✔ perfect | 0 | 0 | 0 | 12 (12 onvermijdelijk) | 0–3 van 13 | `14-1-3.txt` |
| 1 | 4 | 1-2 | ✔ perfect | 0 | 0 | 0 | 18 (18 onvermijdelijk) | 3–6 van 13 | `14-1-4.txt` |
| 1 | 5 | 1-2 | ✔ perfect | 0 | 0 | 0 | 24 (24 onvermijdelijk) | 3–6 van 13 | `14-1-5.txt` |
| 1 | 6 | 1-2 | ✔ perfect | 0 | 0 | 0 | 30 (30 onvermijdelijk) | 3–6 van 13 | `14-1-6.txt` |
| 1 | 7 | 2 | ✔ perfect | 0 | 0 | 0 | 36 (36 onvermijdelijk) | 6–6 van 13 | `14-1-7.txt` |
| 1 | 8 | 2-3 | ✔ perfect | 0 | 0 | 0 | 42 (42 onvermijdelijk) | 5–9 van 13 | `14-1-8.txt` |
| 1 | 9 | 2-3 | ✔ perfect | 0 | 0 | 0 | 49 (48 onvermijdelijk) | 6–9 van 13 | `14-1-9.txt` |
| 1 | 10 | 2-3 | ✔ perfect | 0 | 0 | 0 | 55 (54 onvermijdelijk) | 6–9 van 13 | `14-1-10.txt` |
| 1 | 11 | 3-4 | ✔ perfect | 0 | 0 | 0 | 61 (60 onvermijdelijk) | 8–11 van 13 | `14-1-11.txt` |
| 1 | 12 | 3-4 | ✔ perfect | 0 | 0 | 0 | 69 (66 onvermijdelijk) | 8–12 van 13 | `14-1-12.txt` |
| 2 | 1 | 0-1 | ✔ perfect | 0 | 0 | 0 | 0 | 0–3 van 13 | `14-2-1.txt` |
| 2 | 2 | 1-2 | ✔ perfect | 0 | 0 | 0 | 0 | 3–6 van 13 | `14-2-2.txt` |
| 2 | 3 | 1-2 | ✔ perfect | 0 | 0 | 0 | 0 | 3–6 van 13 | `14-2-3.txt` |
| 2 | 4 | 2-3 | ✔ perfect | 0 | 0 | 0 | 0 | 5–9 van 13 | `14-2-4.txt` |
| 2 | 4 (gelijk) | 2 | ✔ perfect | 0 | 0 | 0 | 2 (2 onvermijdelijk) | 5–6 van 13 | `14-2-4-gelijk.txt` |
| 2 | 5 | 2-3 | ✔ perfect | 0 | 0 | 0 | 0 | 5–9 van 13 | `14-2-5.txt` |
| 2 | 6 | 3-4 | ✔ perfect | 0 | 0 | 0 | 0 | 7–12 van 13 | `14-2-6.txt` |
| 2 | 7 | 4 | ✔ perfect | 0 | 0 | 0 | 0 | 10–11 van 13 | `14-2-7.txt` |
| 2 | 8 | 4-5 | ✔ perfect | 0 | 0 | 0 | 7 (0 onvermijdelijk) | 10–13 van 13 | `14-2-8.txt` |
| 2 | 9 | 5-6 | ✔ perfect | 0 | 0 | 0 | 7 (0 onvermijdelijk) | 11–13 van 13 | `14-2-9.txt` |
| 2 | 10 | 5-6 | ✔ perfect | 0 | 0 | 0 | 13 (0 onvermijdelijk) | 12–13 van 13 | `14-2-10.txt` |
| 2 | 11 | 6-7 | ✘ onmogelijk (telling: 7 matchen vragen 14 tegenstanders, er zijn er 13) | 0 | 2 (minimum) | 2 | 17 (0 onvermijdelijk) | 12–13 van 13 | `14-2-11.txt` |
| 2 | 11 (gelijk) | 6 | ✔ perfect | 0 | 0 | 0 | 19 (2 onvermijdelijk) | 13–13 van 13 | `14-2-11-gelijk.txt` |
| 2 | 12 | 6-7 | ✘ onmogelijk (telling: 7 matchen vragen 14 tegenstanders, er zijn er 13) | 0 | 6 (minimum) | 6 | 15 (0 onvermijdelijk) | 13–13 van 13 | `14-2-12.txt` |
| 3 | 1 | 0-1 | ✔ perfect | 0 | 0 | 0 | 0 | 0–3 van 13 | `14-3-1.txt` |
| 3 | 2 | 1-2 | ✔ perfect | 0 | 0 | 0 | 0 | 3–6 van 13 | `14-3-2.txt` |
| 3 | 3 | 2-3 | ✔ perfect | 0 | 0 | 0 | 0 | 6–9 van 13 | `14-3-3.txt` |
| 3 | 3 (gelijk) | 2 | ✔ perfect | 0 | 0 | 0 | 0 | 5–6 van 13 | `14-3-3-gelijk.txt` |
| 3 | 4 | 3-4 | ✔ perfect | 0 | 0 | 0 | 0 | 8–11 van 13 | `14-3-4.txt` |
| 3 | 5 | 4-5 | ✔ perfect | 0 | 0 | 0 | 0 | 10–13 van 13 | `14-3-5.txt` |
| 3 | 5 (gelijk) | 4 | ✔ perfect | 0 | 0 | 0 | 0 | 10–12 van 13 | `14-3-5-gelijk.txt` |
| 3 | 6 | 5-6 | ✔ perfect | 0 | 0 | 0 | 0 | 11–13 van 13 | `14-3-6.txt` |
| 3 | 7 | 6 | ✔ perfect | 0 | 0 | 0 | 0 | 12–13 van 13 | `14-3-7.txt` |
| 3 | 8 | 6-7 | ✘ onmogelijk (telling: 7 matchen vragen 14 tegenstanders, er zijn er 13) | 0 | 6 (minimum) | 6 | 1 (0 onvermijdelijk) | 13–13 van 13 | `14-3-8.txt` |
| 3 | 9 | 7-8 | ✘ onmogelijk (telling: 8 matchen vragen 16 tegenstanders, er zijn er 13) | 0 | 17 (minimum) | 17 | 0 | 13–13 van 13 | `14-3-9.txt` |
| 3 | 10 | 8-9 | ✘ onmogelijk (telling: 9 matchen vragen 18 tegenstanders, er zijn er 13) | 0 | 29 (minimum) | 29 | 0 | 13–13 van 13 | `14-3-10.txt` |
| 3 | 10 (gelijk) | 8 | ✘ onmogelijk (telling: 8 matchen vragen 16 tegenstanders, er zijn er 13) | 0 | 21 (minimum) | 21 | 0 | 13–13 van 13 | `14-3-10-gelijk.txt` |
| 3 | 11 | 9-10 | ✘ onmogelijk (telling: 10 matchen vragen 20 tegenstanders, er zijn er 13) | 0 | 41 (minimum) | 41 | 0 | 13–13 van 13 | `14-3-11.txt` |
| 3 | 12 | 10-11 | ✘ onmogelijk (telling: 11 matchen vragen 22 tegenstanders, er zijn er 13) | 0 | 53 (minimum) | 53 | 0 | 13–13 van 13 | `14-3-12.txt` |
| 3 | 12 (gelijk) | 10 | ✘ onmogelijk (telling: 10 matchen vragen 20 tegenstanders, er zijn er 13) | 0 | 49 (minimum) | 49 | 0 | 13–13 van 13 | `14-3-12-gelijk.txt` |

## 15 spelers

| Velden | Rondes | Matchen p.p. | Resultaat | Herh. partner | Herh. tegenstander | Bewezen minimum | 2x na elkaar rust | Ontmoet | Bestand |
|---|---|---|---|---|---|---|---|---|---|
| 1 | 1 | 0-1 | ✔ perfect | 0 | 0 | 0 | 0 | 0–3 van 14 | `15-1-1.txt` |
| 1 | 2 | 0-1 | ✔ perfect | 0 | 0 | 0 | 7 (7 onvermijdelijk) | 0–3 van 14 | `15-1-2.txt` |
| 1 | 3 | 0-1 | ✔ perfect | 0 | 0 | 0 | 14 (14 onvermijdelijk) | 0–3 van 14 | `15-1-3.txt` |
| 1 | 4 | 1-2 | ✔ perfect | 0 | 0 | 0 | 21 (21 onvermijdelijk) | 3–6 van 14 | `15-1-4.txt` |
| 1 | 5 | 1-2 | ✔ perfect | 0 | 0 | 0 | 28 (28 onvermijdelijk) | 3–6 van 14 | `15-1-5.txt` |
| 1 | 6 | 1-2 | ✔ perfect | 0 | 0 | 0 | 35 (35 onvermijdelijk) | 3–6 van 14 | `15-1-6.txt` |
| 1 | 7 | 1-2 | ✔ perfect | 0 | 0 | 0 | 42 (42 onvermijdelijk) | 3–6 van 14 | `15-1-7.txt` |
| 1 | 8 | 2-3 | ✔ perfect | 0 | 0 | 0 | 49 (49 onvermijdelijk) | 6–9 van 14 | `15-1-8.txt` |
| 1 | 9 | 2-3 | ✔ perfect | 0 | 0 | 0 | 56 (56 onvermijdelijk) | 6–9 van 14 | `15-1-9.txt` |
| 1 | 10 | 2-3 | ✔ perfect | 0 | 0 | 0 | 63 (63 onvermijdelijk) | 6–9 van 14 | `15-1-10.txt` |
| 1 | 11 | 2-3 | ✔ perfect | 0 | 0 | 0 | 70 (70 onvermijdelijk) | 6–9 van 14 | `15-1-11.txt` |
| 1 | 12 | 3-4 | ✔ perfect | 0 | 0 | 0 | 78 (77 onvermijdelijk) | 8–12 van 14 | `15-1-12.txt` |
| 2 | 1 | 0-1 | ✔ perfect | 0 | 0 | 0 | 0 | 0–3 van 14 | `15-2-1.txt` |
| 2 | 2 | 1-2 | ✔ perfect | 0 | 0 | 0 | 0 | 3–6 van 14 | `15-2-2.txt` |
| 2 | 3 | 1-2 | ✔ perfect | 0 | 0 | 0 | 0 | 3–6 van 14 | `15-2-3.txt` |
| 2 | 4 | 2-3 | ✔ perfect | 0 | 0 | 0 | 0 | 5–8 van 14 | `15-2-4.txt` |
| 2 | 5 | 2-3 | ✔ perfect | 0 | 0 | 0 | 0 | 5–8 van 14 | `15-2-5.txt` |
| 2 | 6 | 3-4 | ✔ perfect | 0 | 0 | 0 | 0 | 6–10 van 14 | `15-2-6.txt` |
| 2 | 7 | 3-4 | ? open | 0 | 1 | 0 | 0 | 6–10 van 14 | `15-2-7.txt` |
| 2 | 8 | 4-5 | ✔ perfect | 0 | 0 | 0 | 9 (0 onvermijdelijk) | 10–14 van 14 | `15-2-8.txt` |
| 2 | 8 (gelijk) | 4 | ✔ perfect | 0 | 0 | 0 | 10 (3 onvermijdelijk) | 10–12 van 14 | `15-2-8-gelijk.txt` |
| 2 | 9 | 4-5 | ✔ perfect | 0 | 0 | 0 | 9 (0 onvermijdelijk) | 10–13 van 14 | `15-2-9.txt` |
| 2 | 10 | 5-6 | ✔ perfect | 0 | 0 | 0 | 14 (0 onvermijdelijk) | 12–14 van 14 | `15-2-10.txt` |
| 2 | 11 | 5-6 | ✔ perfect | 0 | 0 | 0 | 20 (0 onvermijdelijk) | 12–14 van 14 | `15-2-11.txt` |
| 2 | 12 | 6-7 | ✔ perfect | 0 | 0 | 0 | 20 (0 onvermijdelijk) | 13–14 van 14 | `15-2-12.txt` |
| 3 | 1 | 0-1 | ✔ perfect | 0 | 0 | 0 | 0 | 0–3 van 14 | `15-3-1.txt` |
| 3 | 2 | 1-2 | ✔ perfect | 0 | 0 | 0 | 0 | 3–6 van 14 | `15-3-2.txt` |
| 3 | 3 | 2-3 | ✔ perfect | 0 | 0 | 0 | 0 | 6–9 van 14 | `15-3-3.txt` |
| 3 | 4 | 3-4 | ✔ perfect | 0 | 0 | 0 | 0 | 9–12 van 14 | `15-3-4.txt` |
| 3 | 5 | 4 | ✔ perfect | 0 | 0 | 0 | 0 | 12–12 van 14 | `15-3-5.txt` |
| 3 | 6 | 4-5 | ✔ perfect | 0 | 0 | 0 | 0 | 12–14 van 14 | `15-3-6.txt` |
| 3 | 7 | 5-6 | ✔ perfect | 0 | 0 | 0 | 0 | 12–14 van 14 | `15-3-7.txt` |
| 3 | 8 | 6-7 | ✔ perfect | 0 | 0 | 0 | 1 (0 onvermijdelijk) | 12–14 van 14 | `15-3-8.txt` |
| 3 | 9 | 7-8 | ✘ onmogelijk (telling: 8 matchen vragen 16 tegenstanders, er zijn er 14) | 0 | 5 | 3 | 1 (0 onvermijdelijk) | 13–14 van 14 | `15-3-9.txt` |
| 3 | 10 | 8 | ✘ onmogelijk (telling: 8 matchen vragen 16 tegenstanders, er zijn er 14) | 0 | 15 (minimum) | 15 | 0 | 14–14 van 14 | `15-3-10.txt` |
| 3 | 11 | 8-9 | ✘ onmogelijk (telling: 9 matchen vragen 18 tegenstanders, er zijn er 14) | 0 | 27 (minimum) | 27 | 0 | 14–14 van 14 | `15-3-11.txt` |
| 3 | 12 | 9-10 | ✘ onmogelijk (telling: 10 matchen vragen 20 tegenstanders, er zijn er 14) | 0 | 39 (minimum) | 39 | 0 | 14–14 van 14 | `15-3-12.txt` |

## 16 spelers

| Velden | Rondes | Matchen p.p. | Resultaat | Herh. partner | Herh. tegenstander | Bewezen minimum | 2x na elkaar rust | Ontmoet | Bestand |
|---|---|---|---|---|---|---|---|---|---|
| 1 | 1 | 0-1 | ✔ perfect | 0 | 0 | 0 | 0 | 0–3 van 15 | `16-1-1.txt` |
| 1 | 2 | 0-1 | ✔ perfect | 0 | 0 | 0 | 8 (8 onvermijdelijk) | 0–3 van 15 | `16-1-2.txt` |
| 1 | 3 | 0-1 | ✔ perfect | 0 | 0 | 0 | 16 (16 onvermijdelijk) | 0–3 van 15 | `16-1-3.txt` |
| 1 | 4 | 1 | ✔ perfect | 0 | 0 | 0 | 24 (24 onvermijdelijk) | 3–3 van 15 | `16-1-4.txt` |
| 1 | 5 | 1-2 | ✔ perfect | 0 | 0 | 0 | 32 (32 onvermijdelijk) | 3–6 van 15 | `16-1-5.txt` |
| 1 | 6 | 1-2 | ✔ perfect | 0 | 0 | 0 | 40 (40 onvermijdelijk) | 3–6 van 15 | `16-1-6.txt` |
| 1 | 7 | 1-2 | ✔ perfect | 0 | 0 | 0 | 48 (48 onvermijdelijk) | 3–6 van 15 | `16-1-7.txt` |
| 1 | 8 | 2 | ✔ perfect | 0 | 0 | 0 | 56 (56 onvermijdelijk) | 6–6 van 15 | `16-1-8.txt` |
| 1 | 9 | 2-3 | ✔ perfect | 0 | 0 | 0 | 64 (64 onvermijdelijk) | 6–9 van 15 | `16-1-9.txt` |
| 1 | 10 | 2-3 | ✔ perfect | 0 | 0 | 0 | 72 (72 onvermijdelijk) | 6–9 van 15 | `16-1-10.txt` |
| 1 | 11 | 2-3 | ✔ perfect | 0 | 0 | 0 | 80 (80 onvermijdelijk) | 6–9 van 15 | `16-1-11.txt` |
| 1 | 12 | 3 | ✔ perfect | 0 | 0 | 0 | 88 (88 onvermijdelijk) | 9–9 van 15 | `16-1-12.txt` |
| 2 | 1 | 0-1 | ✔ perfect | 0 | 0 | 0 | 0 | 0–3 van 15 | `16-2-1.txt` |
| 2 | 2 | 1 | ✔ perfect | 0 | 0 | 0 | 0 | 3–3 van 15 | `16-2-2.txt` |
| 2 | 3 | 1-2 | ✔ perfect | 0 | 0 | 0 | 0 | 3–5 van 15 | `16-2-3.txt` |
| 2 | 4 | 2 | ✔ perfect | 0 | 0 | 0 | 0 | 5–5 van 15 | `16-2-4.txt` |
| 2 | 5 | 2-3 | ✔ perfect | 0 | 0 | 0 | 0 | 5–6 van 15 | `16-2-5.txt` |
| 2 | 6 | 3 | ✔ perfect | 0 | 0 | 0 | 0 | 6–6 van 15 | `16-2-6.txt` |
| 2 | 7 | 3-4 | ? open | 0 | 4 | 0 | 0 | 6–7 van 15 | `16-2-7.txt` |
| 2 | 8 | 4 | ✔ perfect | 0 | 0 | 0 | 13 (0 onvermijdelijk) | 11–12 van 15 | `16-2-8.txt` |
| 2 | 9 | 4-5 | ✔ perfect | 0 | 0 | 0 | 14 (0 onvermijdelijk) | 11–15 van 15 | `16-2-9.txt` |
| 2 | 10 | 5 | ✔ perfect | 0 | 0 | 0 | 19 (0 onvermijdelijk) | 12–15 van 15 | `16-2-10.txt` |
| 2 | 11 | 5-6 | ✔ perfect | 0 | 0 | 0 | 20 (0 onvermijdelijk) | 12–15 van 15 | `16-2-11.txt` |
| 2 | 12 | 6 | ✔ perfect | 0 | 0 | 0 | 25 (0 onvermijdelijk) | 13–15 van 15 | `16-2-12.txt` |
| 3 | 1 | 0-1 | ✔ perfect | 0 | 0 | 0 | 0 | 0–3 van 15 | `16-3-1.txt` |
| 3 | 2 | 1-2 | ✔ perfect | 0 | 0 | 0 | 0 | 3–6 van 15 | `16-3-2.txt` |
| 3 | 2 (gelijk) | 1 | ✔ perfect | 0 | 0 | 0 | 0 | 3–3 van 15 | `16-3-2-gelijk.txt` |
| 3 | 3 | 2-3 | ✔ perfect | 0 | 0 | 0 | 0 | 6–9 van 15 | `16-3-3.txt` |
| 3 | 3 (gelijk) | 2 | ✔ perfect | 0 | 0 | 0 | 0 | 6–6 van 15 | `16-3-3-gelijk.txt` |
| 3 | 4 | 3 | ✔ perfect | 0 | 0 | 0 | 0 | 9–9 van 15 | `16-3-4.txt` |
| 3 | 5 | 3-4 | ✔ perfect | 0 | 0 | 0 | 0 | 9–12 van 15 | `16-3-5.txt` |
| 3 | 6 | 4-5 | ✔ perfect | 0 | 0 | 0 | 0 | 11–15 van 15 | `16-3-6.txt` |
| 3 | 6 (gelijk) | 4 | ✔ perfect | 0 | 0 | 0 | 0 | 11–12 van 15 | `16-3-6-gelijk.txt` |
| 3 | 7 | 5-6 | ✔ perfect | 0 | 0 | 0 | 0 | 12–15 van 15 | `16-3-7.txt` |
| 3 | 7 (gelijk) | 5 | ✔ perfect | 0 | 0 | 0 | 0 | 13–15 van 15 | `16-3-7-gelijk.txt` |
| 3 | 8 | 6 | ✔ perfect | 0 | 0 | 0 | 0 | 13–15 van 15 | `16-3-8.txt` |
| 3 | 9 | 6-7 | ✔ perfect | 0 | 0 | 0 | 3 (0 onvermijdelijk) | 13–15 van 15 | `16-3-9.txt` |
| 3 | 10 | 7-8 | ✘ onmogelijk (telling: 8 matchen vragen 16 tegenstanders, er zijn er 15) | 0 | 5 | 4 | 2 (0 onvermijdelijk) | 15–15 van 15 | `16-3-10.txt` |
| 3 | 10 (gelijk) | 7 | ✔ perfect | 0 | 0 | 0 | 6 (0 onvermijdelijk) | 14–15 van 15 | `16-3-10-gelijk.txt` |
| 3 | 11 | 8-9 | ✘ onmogelijk (telling: 9 matchen vragen 18 tegenstanders, er zijn er 15) | 0 | 12 (minimum) | 12 | 4 (0 onvermijdelijk) | 15–15 van 15 | `16-3-11.txt` |
| 3 | 11 (gelijk) | 8 | ✘ onmogelijk (telling: 8 matchen vragen 16 tegenstanders, er zijn er 15) | 0 | 8 (minimum) | 8 | 4 (0 onvermijdelijk) | 15–15 van 15 | `16-3-11-gelijk.txt` |
| 3 | 12 | 9 | ✘ onmogelijk (telling: 9 matchen vragen 18 tegenstanders, er zijn er 15) | 0 | 24 (minimum) | 24 | 0 | 15–15 van 15 | `16-3-12.txt` |
| 4 | 1 | 1 | ✔ perfect | 0 | 0 | 0 | 0 | 3–3 van 15 | `16-4-1.txt` |
| 4 | 2 | 2 | ✔ perfect | 0 | 0 | 0 | 0 | 6–6 van 15 | `16-4-2.txt` |
| 4 | 3 | 3 | ✔ perfect | 0 | 0 | 0 | 0 | 9–9 van 15 | `16-4-3.txt` |
| 4 | 4 | 4 | ✔ perfect | 0 | 0 | 0 | 0 | 12–12 van 15 | `16-4-4.txt` |
| 4 | 5 | 5 | ✔ perfect | 0 | 0 | 0 | 0 | 15–15 van 15 | `16-4-5.txt` |
| 4 | 6 | 6 | ✔ perfect | 0 | 0 | 0 | 0 | 15–15 van 15 | `16-4-6.txt` |
| 4 | 7 | 7 | ✔ perfect | 0 | 0 | 0 | 0 | 15–15 van 15 | `16-4-7.txt` |
| 4 | 8 | 8 | ✘ onmogelijk (telling: 8 matchen vragen 16 tegenstanders, er zijn er 15) | 0 | 9 | 8 | 0 | 15–15 van 15 | `16-4-8.txt` |
| 4 | 9 | 9 | ✘ onmogelijk (telling: 9 matchen vragen 18 tegenstanders, er zijn er 15) | 0 | 24 (minimum) | 24 | 0 | 15–15 van 15 | `16-4-9.txt` |
| 4 | 10 | 10 | ✘ onmogelijk (telling: 10 matchen vragen 20 tegenstanders, er zijn er 15) | 0 | 40 (minimum) | 40 | 0 | 15–15 van 15 | `16-4-10.txt` |
| 4 | 11 | 11 | ✘ onmogelijk (telling: 11 matchen vragen 22 tegenstanders, er zijn er 15) | 0 | 56 (minimum) | 56 | 0 | 15–15 van 15 | `16-4-11.txt` |
| 4 | 12 | 12 | ✘ onmogelijk (telling: 12 matchen vragen 24 tegenstanders, er zijn er 15) | 0 | 72 (minimum) | 72 | 0 | 15–15 van 15 | `16-4-12.txt` |

## 17 spelers

| Velden | Rondes | Matchen p.p. | Resultaat | Herh. partner | Herh. tegenstander | Bewezen minimum | 2x na elkaar rust | Ontmoet | Bestand |
|---|---|---|---|---|---|---|---|---|---|
| 1 | 1 | 0-1 | ✔ perfect | 0 | 0 | 0 | 0 | 0–3 van 16 | `17-1-1.txt` |
| 1 | 2 | 0-1 | ✔ perfect | 0 | 0 | 0 | 9 (9 onvermijdelijk) | 0–3 van 16 | `17-1-2.txt` |
| 1 | 3 | 0-1 | ✔ perfect | 0 | 0 | 0 | 18 (18 onvermijdelijk) | 0–3 van 16 | `17-1-3.txt` |
| 1 | 4 | 0-1 | ✔ perfect | 0 | 0 | 0 | 27 (27 onvermijdelijk) | 0–3 van 16 | `17-1-4.txt` |
| 1 | 5 | 1-2 | ✔ perfect | 0 | 0 | 0 | 36 (36 onvermijdelijk) | 3–6 van 16 | `17-1-5.txt` |
| 1 | 6 | 1-2 | ✔ perfect | 0 | 0 | 0 | 45 (45 onvermijdelijk) | 3–6 van 16 | `17-1-6.txt` |
| 1 | 7 | 1-2 | ✔ perfect | 0 | 0 | 0 | 54 (54 onvermijdelijk) | 3–6 van 16 | `17-1-7.txt` |
| 1 | 8 | 1-2 | ✔ perfect | 0 | 0 | 0 | 63 (63 onvermijdelijk) | 3–6 van 16 | `17-1-8.txt` |
| 1 | 9 | 2-3 | ✔ perfect | 0 | 0 | 0 | 72 (72 onvermijdelijk) | 6–9 van 16 | `17-1-9.txt` |
| 1 | 10 | 2-3 | ✔ perfect | 0 | 0 | 0 | 81 (81 onvermijdelijk) | 6–9 van 16 | `17-1-10.txt` |
| 1 | 11 | 2-3 | ✔ perfect | 0 | 0 | 0 | 90 (90 onvermijdelijk) | 6–9 van 16 | `17-1-11.txt` |
| 1 | 12 | 2-3 | ✔ perfect | 0 | 0 | 0 | 99 (99 onvermijdelijk) | 6–9 van 16 | `17-1-12.txt` |
| 2 | 1 | 0-1 | ✔ perfect | 0 | 0 | 0 | 0 | 0–3 van 16 | `17-2-1.txt` |
| 2 | 2 | 0-1 | ✔ perfect | 0 | 0 | 0 | 1 (1 onvermijdelijk) | 0–3 van 16 | `17-2-2.txt` |
| 2 | 3 | 1-2 | ✔ perfect | 0 | 0 | 0 | 2 (2 onvermijdelijk) | 3–6 van 16 | `17-2-3.txt` |
| 2 | 4 | 1-2 | ✔ perfect | 0 | 0 | 0 | 3 (3 onvermijdelijk) | 3–6 van 16 | `17-2-4.txt` |
| 2 | 5 | 2-3 | ✔ perfect | 0 | 0 | 0 | 4 (4 onvermijdelijk) | 5–7 van 16 | `17-2-5.txt` |
| 2 | 6 | 2-3 | ✔ perfect | 0 | 0 | 0 | 5 (5 onvermijdelijk) | 5–8 van 16 | `17-2-6.txt` |
| 2 | 7 | 3-4 | ? open | 0 | 1 | 0 | 6 (6 onvermijdelijk) | 6–9 van 16 | `17-2-7.txt` |
| 2 | 8 | 3-4 | ✔ perfect | 0 | 0 | 0 | 17 (7 onvermijdelijk) | 8–12 van 16 | `17-2-8.txt` |
| 2 | 9 | 4-5 | ✔ perfect | 0 | 0 | 0 | 20 (8 onvermijdelijk) | 11–15 van 16 | `17-2-9.txt` |
| 2 | 9 (gelijk) | 4 | ✔ perfect | 0 | 0 | 0 | 24 (12 onvermijdelijk) | 11–12 van 16 | `17-2-9-gelijk.txt` |
| 2 | 10 | 4-5 | ✔ perfect | 0 | 0 | 0 | 25 (9 onvermijdelijk) | 11–15 van 16 | `17-2-10.txt` |
| 2 | 11 | 5-6 | ✔ perfect | 0 | 0 | 0 | 26 (10 onvermijdelijk) | 13–16 van 16 | `17-2-11.txt` |
| 2 | 12 | 5-6 | ✔ perfect | 0 | 0 | 0 | 29 (11 onvermijdelijk) | 13–16 van 16 | `17-2-12.txt` |
| 3 | 1 | 0-1 | ✔ perfect | 0 | 0 | 0 | 0 | 0–3 van 16 | `17-3-1.txt` |
| 3 | 2 | 1-2 | ✔ perfect | 0 | 0 | 0 | 0 | 3–6 van 16 | `17-3-2.txt` |
| 3 | 3 | 2-3 | ✔ perfect | 0 | 0 | 0 | 0 | 6–9 van 16 | `17-3-3.txt` |
| 3 | 4 | 2-3 | ✔ perfect | 0 | 0 | 0 | 0 | 6–9 van 16 | `17-3-4.txt` |
| 3 | 5 | 3-4 | ✔ perfect | 0 | 0 | 0 | 0 | 9–12 van 16 | `17-3-5.txt` |
| 3 | 6 | 4-5 | ✔ perfect | 0 | 0 | 0 | 0 | 11–15 van 16 | `17-3-6.txt` |
| 3 | 6 (gelijk) | 4 | ✔ perfect | 0 | 0 | 0 | 0 | 12–12 van 16 | `17-3-6-gelijk.txt` |
| 3 | 7 | 4-5 | ✔ perfect | 0 | 0 | 0 | 0 | 11–15 van 16 | `17-3-7.txt` |
| 3 | 8 | 5-6 | ✔ perfect | 0 | 0 | 0 | 1 (0 onvermijdelijk) | 13–16 van 16 | `17-3-8.txt` |
| 3 | 9 | 6-7 | ✔ perfect | 0 | 0 | 0 | 2 (0 onvermijdelijk) | 13–16 van 16 | `17-3-9.txt` |
| 3 | 10 | 7-8 | ✔ perfect | 0 | 0 | 0 | 5 (0 onvermijdelijk) | 15–16 van 16 | `17-3-10.txt` |
| 3 | 11 | 7-8 | ? open | 0 | 1 | 0 | 2 (0 onvermijdelijk) | 15–16 van 16 | `17-3-11.txt` |
| 3 | 12 | 8-9 | ✘ onmogelijk (telling: 9 matchen vragen 18 tegenstanders, er zijn er 16) | 0 | 9 | 8 | 7 (0 onvermijdelijk) | 16–16 van 16 | `17-3-12.txt` |
| 3 | 12 (gelijk) | 8 | ? open | 0 | 2 | 0 | 8 (1 onvermijdelijk) | 15–16 van 16 | `17-3-12-gelijk.txt` |
| 4 | 1 | 0-1 | ✔ perfect | 0 | 0 | 0 | 0 | 0–3 van 16 | `17-4-1.txt` |
| 4 | 2 | 1-2 | ✔ perfect | 0 | 0 | 0 | 0 | 3–6 van 16 | `17-4-2.txt` |
| 4 | 3 | 2-3 | ✔ perfect | 0 | 0 | 0 | 0 | 6–9 van 16 | `17-4-3.txt` |
| 4 | 4 | 3-4 | ✔ perfect | 0 | 0 | 0 | 0 | 9–12 van 16 | `17-4-4.txt` |
| 4 | 5 | 4-5 | ✔ perfect | 0 | 0 | 0 | 0 | 11–15 van 16 | `17-4-5.txt` |
| 4 | 5 (gelijk) | 4 | ✔ perfect | 0 | 0 | 0 | 0 | 11–12 van 16 | `17-4-5-gelijk.txt` |
| 4 | 6 | 5-6 | ✔ perfect | 0 | 0 | 0 | 0 | 13–16 van 16 | `17-4-6.txt` |
| 4 | 7 | 6-7 | ✔ perfect | 0 | 0 | 0 | 0 | 13–16 van 16 | `17-4-7.txt` |
| 4 | 8 | 7-8 | ? open | 0 | 2 | 0 | 0 | 15–16 van 16 | `17-4-8.txt` |
| 4 | 9 | 8-9 | ✘ onmogelijk (telling: 9 matchen vragen 18 tegenstanders, er zijn er 16) | 0 | 10 | 8 | 0 | 16–16 van 16 | `17-4-9.txt` |
| 4 | 9 (gelijk) | 8 | ? open | 0 | 5 | 0 | 0 | 16–16 van 16 | `17-4-9-gelijk.txt` |
| 4 | 10 | 9-10 | ✘ onmogelijk (telling: 10 matchen vragen 20 tegenstanders, er zijn er 16) | 0 | 24 (minimum) | 24 | 0 | 16–16 van 16 | `17-4-10.txt` |
| 4 | 11 | 10-11 | ✘ onmogelijk (telling: 11 matchen vragen 22 tegenstanders, er zijn er 16) | 0 | 40 (minimum) | 40 | 0 | 16–16 van 16 | `17-4-11.txt` |
| 4 | 12 | 11-12 | ✘ onmogelijk (telling: 12 matchen vragen 24 tegenstanders, er zijn er 16) | 0 | 56 (minimum) | 56 | 0 | 16–16 van 16 | `17-4-12.txt` |

## 18 spelers

| Velden | Rondes | Matchen p.p. | Resultaat | Herh. partner | Herh. tegenstander | Bewezen minimum | 2x na elkaar rust | Ontmoet | Bestand |
|---|---|---|---|---|---|---|---|---|---|
| 1 | 1 | 0-1 | ✔ perfect | 0 | 0 | 0 | 0 | 0–3 van 17 | `18-1-1.txt` |
| 1 | 2 | 0-1 | ✔ perfect | 0 | 0 | 0 | 10 (10 onvermijdelijk) | 0–3 van 17 | `18-1-2.txt` |
| 1 | 3 | 0-1 | ✔ perfect | 0 | 0 | 0 | 20 (20 onvermijdelijk) | 0–3 van 17 | `18-1-3.txt` |
| 1 | 4 | 0-1 | ✔ perfect | 0 | 0 | 0 | 30 (30 onvermijdelijk) | 0–3 van 17 | `18-1-4.txt` |
| 1 | 5 | 1-2 | ✔ perfect | 0 | 0 | 0 | 40 (40 onvermijdelijk) | 3–6 van 17 | `18-1-5.txt` |
| 1 | 6 | 1-2 | ✔ perfect | 0 | 0 | 0 | 50 (50 onvermijdelijk) | 3–6 van 17 | `18-1-6.txt` |
| 1 | 7 | 1-2 | ✔ perfect | 0 | 0 | 0 | 60 (60 onvermijdelijk) | 3–6 van 17 | `18-1-7.txt` |
| 1 | 8 | 1-2 | ✔ perfect | 0 | 0 | 0 | 70 (70 onvermijdelijk) | 3–6 van 17 | `18-1-8.txt` |
| 1 | 9 | 2 | ✔ perfect | 0 | 0 | 0 | 80 (80 onvermijdelijk) | 6–6 van 17 | `18-1-9.txt` |
| 1 | 10 | 2-3 | ✔ perfect | 0 | 0 | 0 | 90 (90 onvermijdelijk) | 6–9 van 17 | `18-1-10.txt` |
| 1 | 11 | 2-3 | ✔ perfect | 0 | 0 | 0 | 100 (100 onvermijdelijk) | 6–9 van 17 | `18-1-11.txt` |
| 1 | 12 | 2-3 | ✔ perfect | 0 | 0 | 0 | 110 (110 onvermijdelijk) | 6–9 van 17 | `18-1-12.txt` |
| 2 | 1 | 0-1 | ✔ perfect | 0 | 0 | 0 | 0 | 0–3 van 17 | `18-2-1.txt` |
| 2 | 2 | 0-1 | ✔ perfect | 0 | 0 | 0 | 2 (2 onvermijdelijk) | 0–3 van 17 | `18-2-2.txt` |
| 2 | 3 | 1-2 | ✔ perfect | 0 | 0 | 0 | 4 (4 onvermijdelijk) | 3–6 van 17 | `18-2-3.txt` |
| 2 | 4 | 1-2 | ✔ perfect | 0 | 0 | 0 | 6 (6 onvermijdelijk) | 3–6 van 17 | `18-2-4.txt` |
| 2 | 5 | 2-3 | ✔ perfect | 0 | 0 | 0 | 8 (8 onvermijdelijk) | 5–8 van 17 | `18-2-5.txt` |
| 2 | 5 (gelijk) | 2 | ✔ perfect | 0 | 0 | 0 | 12 (12 onvermijdelijk) | 5–6 van 17 | `18-2-5-gelijk.txt` |
| 2 | 6 | 2-3 | ✔ perfect | 0 | 0 | 0 | 10 (10 onvermijdelijk) | 5–9 van 17 | `18-2-6.txt` |
| 2 | 7 | 3-4 | ✔ perfect | 0 | 0 | 0 | 12 (12 onvermijdelijk) | 7–10 van 17 | `18-2-7.txt` |
| 2 | 8 | 3-4 | ✔ perfect | 0 | 0 | 0 | 21 (14 onvermijdelijk) | 9–12 van 17 | `18-2-8.txt` |
| 2 | 9 | 4 | ✔ perfect | 0 | 0 | 0 | 25 (16 onvermijdelijk) | 10–12 van 17 | `18-2-9.txt` |
| 2 | 10 | 4-5 | ✔ perfect | 0 | 0 | 0 | 31 (18 onvermijdelijk) | 11–15 van 17 | `18-2-10.txt` |
| 2 | 11 | 4-5 | ✔ perfect | 0 | 0 | 0 | 34 (20 onvermijdelijk) | 12–15 van 17 | `18-2-11.txt` |
| 2 | 12 | 5-6 | ✔ perfect | 0 | 0 | 0 | 37 (22 onvermijdelijk) | 12–17 van 17 | `18-2-12.txt` |
| 3 | 1 | 0-1 | ✔ perfect | 0 | 0 | 0 | 0 | 0–3 van 17 | `18-3-1.txt` |
| 3 | 2 | 1-2 | ✔ perfect | 0 | 0 | 0 | 0 | 3–6 van 17 | `18-3-2.txt` |
| 3 | 3 | 2 | ✔ perfect | 0 | 0 | 0 | 0 | 6–6 van 17 | `18-3-3.txt` |
| 3 | 4 | 2-3 | ✔ perfect | 0 | 0 | 0 | 0 | 6–9 van 17 | `18-3-4.txt` |
| 3 | 5 | 3-4 | ✔ perfect | 0 | 0 | 0 | 0 | 9–12 van 17 | `18-3-5.txt` |
| 3 | 6 | 4 | ✔ perfect | 0 | 0 | 0 | 0 | 12–12 van 17 | `18-3-6.txt` |
| 3 | 7 | 4-5 | ✔ perfect | 0 | 0 | 0 | 0 | 12–15 van 17 | `18-3-7.txt` |
| 3 | 8 | 5-6 | ✔ perfect | 0 | 0 | 0 | 0 | 13–17 van 17 | `18-3-8.txt` |
| 3 | 9 | 6 | ✔ perfect | 0 | 0 | 0 | 3 (0 onvermijdelijk) | 14–17 van 17 | `18-3-9.txt` |
| 3 | 10 | 6-7 | ✔ perfect | 0 | 0 | 0 | 6 (0 onvermijdelijk) | 15–17 van 17 | `18-3-10.txt` |
| 3 | 11 | 7-8 | ✔ perfect | 0 | 0 | 0 | 10 (0 onvermijdelijk) | 15–17 van 17 | `18-3-11.txt` |
| 3 | 12 | 8 | ✔ perfect | 0 | 0 | 0 | 13 (0 onvermijdelijk) | 16–17 van 17 | `18-3-12.txt` |
| 4 | 1 | 0-1 | ✔ perfect | 0 | 0 | 0 | 0 | 0–3 van 17 | `18-4-1.txt` |
| 4 | 2 | 1-2 | ✔ perfect | 0 | 0 | 0 | 0 | 3–6 van 17 | `18-4-2.txt` |
| 4 | 3 | 2-3 | ✔ perfect | 0 | 0 | 0 | 0 | 6–9 van 17 | `18-4-3.txt` |
| 4 | 3 (gelijk) | 2 | ✔ perfect | 0 | 0 | 0 | 0 | 6–6 van 17 | `18-4-3-gelijk.txt` |
| 4 | 4 | 3-4 | ✔ perfect | 0 | 0 | 0 | 0 | 9–12 van 17 | `18-4-4.txt` |
| 4 | 5 | 4-5 | ✔ perfect | 0 | 0 | 0 | 0 | 12–15 van 17 | `18-4-5.txt` |
| 4 | 5 (gelijk) | 4 | ✔ perfect | 0 | 0 | 0 | 0 | 12–12 van 17 | `18-4-5-gelijk.txt` |
| 4 | 6 | 5-6 | ✔ perfect | 0 | 0 | 0 | 0 | 13–17 van 17 | `18-4-6.txt` |
| 4 | 7 | 6-7 | ✔ perfect | 0 | 0 | 0 | 0 | 14–17 van 17 | `18-4-7.txt` |
| 4 | 7 (gelijk) | 6 | ✔ perfect | 0 | 0 | 0 | 0 | 15–17 van 17 | `18-4-7-gelijk.txt` |
| 4 | 8 | 7-8 | ✔ perfect | 0 | 0 | 0 | 0 | 14–17 van 17 | `18-4-8.txt` |
| 4 | 9 | 8 | ? open | 0 | 2 | 0 | 0 | 16–17 van 17 | `18-4-9.txt` |
| 4 | 10 | 8-9 | ✘ onmogelijk (telling: 9 matchen vragen 18 tegenstanders, er zijn er 17) | 0 | 9 | 8 | 0 | 16–17 van 17 | `18-4-10.txt` |
| 4 | 11 | 9-10 | ✘ onmogelijk (telling: 10 matchen vragen 20 tegenstanders, er zijn er 17) | 0 | 23 (minimum) | 23 | 1 (0 onvermijdelijk) | 17–17 van 17 | `18-4-11.txt` |
| 4 | 12 | 10-11 | ✘ onmogelijk (telling: 11 matchen vragen 22 tegenstanders, er zijn er 17) | 0 | 39 (minimum) | 39 | 0 | 17–17 van 17 | `18-4-12.txt` |
| 4 | 12 (gelijk) | 10 | ✘ onmogelijk (telling: 10 matchen vragen 20 tegenstanders, er zijn er 17) | 0 | 27 (minimum) | 27 | 0 | 17–17 van 17 | `18-4-12-gelijk.txt` |

## 19 spelers

| Velden | Rondes | Matchen p.p. | Resultaat | Herh. partner | Herh. tegenstander | Bewezen minimum | 2x na elkaar rust | Ontmoet | Bestand |
|---|---|---|---|---|---|---|---|---|---|
| 1 | 1 | 0-1 | ✔ perfect | 0 | 0 | 0 | 0 | 0–3 van 18 | `19-1-1.txt` |
| 1 | 2 | 0-1 | ✔ perfect | 0 | 0 | 0 | 11 (11 onvermijdelijk) | 0–3 van 18 | `19-1-2.txt` |
| 1 | 3 | 0-1 | ✔ perfect | 0 | 0 | 0 | 22 (22 onvermijdelijk) | 0–3 van 18 | `19-1-3.txt` |
| 1 | 4 | 0-1 | ✔ perfect | 0 | 0 | 0 | 33 (33 onvermijdelijk) | 0–3 van 18 | `19-1-4.txt` |
| 1 | 5 | 1-2 | ✔ perfect | 0 | 0 | 0 | 44 (44 onvermijdelijk) | 3–6 van 18 | `19-1-5.txt` |
| 1 | 6 | 1-2 | ✔ perfect | 0 | 0 | 0 | 55 (55 onvermijdelijk) | 3–6 van 18 | `19-1-6.txt` |
| 1 | 7 | 1-2 | ✔ perfect | 0 | 0 | 0 | 66 (66 onvermijdelijk) | 3–6 van 18 | `19-1-7.txt` |
| 1 | 8 | 1-2 | ✔ perfect | 0 | 0 | 0 | 77 (77 onvermijdelijk) | 3–6 van 18 | `19-1-8.txt` |
| 1 | 9 | 1-2 | ✔ perfect | 0 | 0 | 0 | 88 (88 onvermijdelijk) | 3–6 van 18 | `19-1-9.txt` |
| 1 | 10 | 2-3 | ✔ perfect | 0 | 0 | 0 | 99 (99 onvermijdelijk) | 6–9 van 18 | `19-1-10.txt` |
| 1 | 11 | 2-3 | ✔ perfect | 0 | 0 | 0 | 110 (110 onvermijdelijk) | 6–9 van 18 | `19-1-11.txt` |
| 1 | 12 | 2-3 | ✔ perfect | 0 | 0 | 0 | 121 (121 onvermijdelijk) | 6–9 van 18 | `19-1-12.txt` |
| 2 | 1 | 0-1 | ✔ perfect | 0 | 0 | 0 | 0 | 0–3 van 18 | `19-2-1.txt` |
| 2 | 2 | 0-1 | ✔ perfect | 0 | 0 | 0 | 3 (3 onvermijdelijk) | 0–3 van 18 | `19-2-2.txt` |
| 2 | 3 | 1-2 | ✔ perfect | 0 | 0 | 0 | 6 (6 onvermijdelijk) | 3–6 van 18 | `19-2-3.txt` |
| 2 | 4 | 1-2 | ✔ perfect | 0 | 0 | 0 | 9 (9 onvermijdelijk) | 3–6 van 18 | `19-2-4.txt` |
| 2 | 5 | 2-3 | ✔ perfect | 0 | 0 | 0 | 12 (12 onvermijdelijk) | 5–8 van 18 | `19-2-5.txt` |
| 2 | 6 | 2-3 | ✔ perfect | 0 | 0 | 0 | 15 (15 onvermijdelijk) | 5–9 van 18 | `19-2-6.txt` |
| 2 | 7 | 2-3 | ✔ perfect | 0 | 0 | 0 | 18 (18 onvermijdelijk) | 6–9 van 18 | `19-2-7.txt` |
| 2 | 8 | 3-4 | ✔ perfect | 0 | 0 | 0 | 27 (21 onvermijdelijk) | 8–12 van 18 | `19-2-8.txt` |
| 2 | 9 | 3-4 | ✔ perfect | 0 | 0 | 0 | 31 (24 onvermijdelijk) | 9–12 van 18 | `19-2-9.txt` |
| 2 | 10 | 4-5 | ✔ perfect | 0 | 0 | 0 | 34 (27 onvermijdelijk) | 11–15 van 18 | `19-2-10.txt` |
| 2 | 10 (gelijk) | 4 | ✔ perfect | 0 | 0 | 0 | 37 (31 onvermijdelijk) | 11–12 van 18 | `19-2-10-gelijk.txt` |
| 2 | 11 | 4-5 | ✔ perfect | 0 | 0 | 0 | 43 (30 onvermijdelijk) | 11–15 van 18 | `19-2-11.txt` |
| 2 | 12 | 5-6 | ✔ perfect | 0 | 0 | 0 | 44 (33 onvermijdelijk) | 13–16 van 18 | `19-2-12.txt` |
| 3 | 1 | 0-1 | ✔ perfect | 0 | 0 | 0 | 0 | 0–3 van 18 | `19-3-1.txt` |
| 3 | 2 | 1-2 | ✔ perfect | 0 | 0 | 0 | 0 | 3–6 van 18 | `19-3-2.txt` |
| 3 | 3 | 1-2 | ✔ perfect | 0 | 0 | 0 | 0 | 3–6 van 18 | `19-3-3.txt` |
| 3 | 4 | 2-3 | ✔ perfect | 0 | 0 | 0 | 0 | 6–9 van 18 | `19-3-4.txt` |
| 3 | 5 | 3-4 | ✔ perfect | 0 | 0 | 0 | 0 | 9–12 van 18 | `19-3-5.txt` |
| 3 | 6 | 3-4 | ✔ perfect | 0 | 0 | 0 | 0 | 9–12 van 18 | `19-3-6.txt` |
| 3 | 7 | 4-5 | ✔ perfect | 0 | 0 | 0 | 0 | 11–15 van 18 | `19-3-7.txt` |
| 3 | 7 (gelijk) | 4 | ✔ perfect | 0 | 0 | 0 | 3 (3 onvermijdelijk) | 11–12 van 18 | `19-3-7-gelijk.txt` |
| 3 | 8 | 5-6 | ✔ perfect | 0 | 0 | 0 | 2 (0 onvermijdelijk) | 13–16 van 18 | `19-3-8.txt` |
| 3 | 9 | 5-6 | ✔ perfect | 0 | 0 | 0 | 2 (0 onvermijdelijk) | 13–18 van 18 | `19-3-9.txt` |
| 3 | 10 | 6-7 | ✔ perfect | 0 | 0 | 0 | 6 (0 onvermijdelijk) | 15–18 van 18 | `19-3-10.txt` |
| 3 | 11 | 6-7 | ✔ perfect | 0 | 0 | 0 | 7 (0 onvermijdelijk) | 16–18 van 18 | `19-3-11.txt` |
| 3 | 12 | 7-8 | ✔ perfect | 0 | 0 | 0 | 6 (0 onvermijdelijk) | 16–18 van 18 | `19-3-12.txt` |
| 4 | 1 | 0-1 | ✔ perfect | 0 | 0 | 0 | 0 | 0–3 van 18 | `19-4-1.txt` |
| 4 | 2 | 1-2 | ✔ perfect | 0 | 0 | 0 | 0 | 3–6 van 18 | `19-4-2.txt` |
| 4 | 3 | 2-3 | ✔ perfect | 0 | 0 | 0 | 0 | 6–9 van 18 | `19-4-3.txt` |
| 4 | 4 | 3-4 | ✔ perfect | 0 | 0 | 0 | 0 | 9–12 van 18 | `19-4-4.txt` |
| 4 | 5 | 4-5 | ✔ perfect | 0 | 0 | 0 | 0 | 12–15 van 18 | `19-4-5.txt` |
| 4 | 5 (gelijk) | 4 | ✔ perfect | 0 | 0 | 0 | 0 | 12–12 van 18 | `19-4-5-gelijk.txt` |
| 4 | 6 | 5-6 | ✔ perfect | 0 | 0 | 0 | 0 | 14–18 van 18 | `19-4-6.txt` |
| 4 | 7 | 5-6 | ✔ perfect | 0 | 0 | 0 | 0 | 14–18 van 18 | `19-4-7.txt` |
| 4 | 8 | 6-7 | ✔ perfect | 0 | 0 | 0 | 0 | 15–18 van 18 | `19-4-8.txt` |
| 4 | 9 | 7-8 | ✔ perfect | 0 | 0 | 0 | 0 | 16–18 van 18 | `19-4-9.txt` |
| 4 | 10 | 8-9 | ? open | 0 | 2 | 0 | 0 | 16–18 van 18 | `19-4-10.txt` |
| 4 | 10 (gelijk) | 8 | ✔ perfect | 0 | 0 | 0 | 3 (0 onvermijdelijk) | 17–18 van 18 | `19-4-10-gelijk.txt` |
| 4 | 11 | 9-10 | ✘ onmogelijk (telling: 10 matchen vragen 20 tegenstanders, er zijn er 18) | 0 | 8 | 5 | 3 (0 onvermijdelijk) | 18–18 van 18 | `19-4-11.txt` |
| 4 | 12 | 10-11 | ✘ onmogelijk (telling: 11 matchen vragen 22 tegenstanders, er zijn er 18) | 0 | 21 (minimum) | 21 | 0 | 18–18 van 18 | `19-4-12.txt` |

## 20 spelers

| Velden | Rondes | Matchen p.p. | Resultaat | Herh. partner | Herh. tegenstander | Bewezen minimum | 2x na elkaar rust | Ontmoet | Bestand |
|---|---|---|---|---|---|---|---|---|---|
| 1 | 1 | 0-1 | ✔ perfect | 0 | 0 | 0 | 0 | 0–3 van 19 | `20-1-1.txt` |
| 1 | 2 | 0-1 | ✔ perfect | 0 | 0 | 0 | 12 (12 onvermijdelijk) | 0–3 van 19 | `20-1-2.txt` |
| 1 | 3 | 0-1 | ✔ perfect | 0 | 0 | 0 | 24 (24 onvermijdelijk) | 0–3 van 19 | `20-1-3.txt` |
| 1 | 4 | 0-1 | ✔ perfect | 0 | 0 | 0 | 36 (36 onvermijdelijk) | 0–3 van 19 | `20-1-4.txt` |
| 1 | 5 | 1 | ✔ perfect | 0 | 0 | 0 | 48 (48 onvermijdelijk) | 3–3 van 19 | `20-1-5.txt` |
| 1 | 6 | 1-2 | ✔ perfect | 0 | 0 | 0 | 60 (60 onvermijdelijk) | 3–6 van 19 | `20-1-6.txt` |
| 1 | 7 | 1-2 | ✔ perfect | 0 | 0 | 0 | 72 (72 onvermijdelijk) | 3–6 van 19 | `20-1-7.txt` |
| 1 | 8 | 1-2 | ✔ perfect | 0 | 0 | 0 | 84 (84 onvermijdelijk) | 3–6 van 19 | `20-1-8.txt` |
| 1 | 9 | 1-2 | ✔ perfect | 0 | 0 | 0 | 96 (96 onvermijdelijk) | 3–6 van 19 | `20-1-9.txt` |
| 1 | 10 | 2 | ✔ perfect | 0 | 0 | 0 | 108 (108 onvermijdelijk) | 6–6 van 19 | `20-1-10.txt` |
| 1 | 11 | 2-3 | ✔ perfect | 0 | 0 | 0 | 120 (120 onvermijdelijk) | 6–9 van 19 | `20-1-11.txt` |
| 1 | 12 | 2-3 | ✔ perfect | 0 | 0 | 0 | 132 (132 onvermijdelijk) | 6–9 van 19 | `20-1-12.txt` |
| 2 | 1 | 0-1 | ✔ perfect | 0 | 0 | 0 | 0 | 0–3 van 19 | `20-2-1.txt` |
| 2 | 2 | 0-1 | ✔ perfect | 0 | 0 | 0 | 4 (4 onvermijdelijk) | 0–3 van 19 | `20-2-2.txt` |
| 2 | 3 | 1-2 | ✔ perfect | 0 | 0 | 0 | 8 (8 onvermijdelijk) | 3–6 van 19 | `20-2-3.txt` |
| 2 | 3 (gelijk) | 1 | ✔ perfect | 0 | 0 | 0 | 12 (12 onvermijdelijk) | 3–3 van 19 | `20-2-3-gelijk.txt` |
| 2 | 4 | 1-2 | ✔ perfect | 0 | 0 | 0 | 12 (12 onvermijdelijk) | 3–6 van 19 | `20-2-4.txt` |
| 2 | 5 | 2 | ✔ perfect | 0 | 0 | 0 | 16 (16 onvermijdelijk) | 6–6 van 19 | `20-2-5.txt` |
| 2 | 6 | 2-3 | ✔ perfect | 0 | 0 | 0 | 20 (20 onvermijdelijk) | 6–9 van 19 | `20-2-6.txt` |
| 2 | 7 | 2-3 | ✔ perfect | 0 | 0 | 0 | 24 (24 onvermijdelijk) | 6–9 van 19 | `20-2-7.txt` |
| 2 | 8 | 3-4 | ✔ perfect | 0 | 0 | 0 | 32 (28 onvermijdelijk) | 9–12 van 19 | `20-2-8.txt` |
| 2 | 8 (gelijk) | 3 | ✔ perfect | 0 | 0 | 0 | 33 (32 onvermijdelijk) | 9–9 van 19 | `20-2-8-gelijk.txt` |
| 2 | 9 | 3-4 | ✔ perfect | 0 | 0 | 0 | 37 (32 onvermijdelijk) | 9–12 van 19 | `20-2-9.txt` |
| 2 | 10 | 4 | ✔ perfect | 0 | 0 | 0 | 42 (36 onvermijdelijk) | 12–12 van 19 | `20-2-10.txt` |
| 2 | 11 | 4-5 | ✔ perfect | 0 | 0 | 0 | 50 (40 onvermijdelijk) | 11–15 van 19 | `20-2-11.txt` |
| 2 | 12 | 4-5 | ✔ perfect | 0 | 0 | 0 | 55 (44 onvermijdelijk) | 12–15 van 19 | `20-2-12.txt` |
| 3 | 1 | 0-1 | ✔ perfect | 0 | 0 | 0 | 0 | 0–3 van 19 | `20-3-1.txt` |
| 3 | 2 | 1-2 | ✔ perfect | 0 | 0 | 0 | 0 | 3–6 van 19 | `20-3-2.txt` |
| 3 | 2 (gelijk) | 1 | ✔ perfect | 0 | 0 | 0 | 0 | 3–3 van 19 | `20-3-2-gelijk.txt` |
| 3 | 3 | 1-2 | ✔ perfect | 0 | 0 | 0 | 0 | 3–6 van 19 | `20-3-3.txt` |
| 3 | 4 | 2-3 | ✔ perfect | 0 | 0 | 0 | 0 | 6–9 van 19 | `20-3-4.txt` |
| 3 | 4 (gelijk) | 2 | ✔ perfect | 0 | 0 | 0 | 4 (4 onvermijdelijk) | 5–6 van 19 | `20-3-4-gelijk.txt` |
| 3 | 5 | 3 | ✔ perfect | 0 | 0 | 0 | 0 | 9–9 van 19 | `20-3-5.txt` |
| 3 | 6 | 3-4 | ✔ perfect | 0 | 0 | 0 | 0 | 9–12 van 19 | `20-3-6.txt` |
| 3 | 7 | 4-5 | ✔ perfect | 0 | 0 | 0 | 0 | 12–15 van 19 | `20-3-7.txt` |
| 3 | 7 (gelijk) | 4 | ✔ perfect | 0 | 0 | 0 | 0 | 11–12 van 19 | `20-3-7-gelijk.txt` |
| 3 | 8 | 4-5 | ✔ perfect | 0 | 0 | 0 | 4 (0 onvermijdelijk) | 12–15 van 19 | `20-3-8.txt` |
| 3 | 9 | 5-6 | ✔ perfect | 0 | 0 | 0 | 6 (0 onvermijdelijk) | 14–18 van 19 | `20-3-9.txt` |
| 3 | 9 (gelijk) | 5 | ✔ perfect | 0 | 0 | 0 | 6 (4 onvermijdelijk) | 12–15 van 19 | `20-3-9-gelijk.txt` |
| 3 | 10 | 6 | ✔ perfect | 0 | 0 | 0 | 6 (0 onvermijdelijk) | 15–18 van 19 | `20-3-10.txt` |
| 3 | 11 | 6-7 | ✔ perfect | 0 | 0 | 0 | 9 (0 onvermijdelijk) | 15–18 van 19 | `20-3-11.txt` |
| 3 | 12 | 7-8 | ✔ perfect | 0 | 0 | 0 | 12 (0 onvermijdelijk) | 17–19 van 19 | `20-3-12.txt` |
| 3 | 12 (gelijk) | 7 | ✔ perfect | 0 | 0 | 0 | 14 (0 onvermijdelijk) | 17–19 van 19 | `20-3-12-gelijk.txt` |
| 4 | 1 | 0-1 | ✔ perfect | 0 | 0 | 0 | 0 | 0–3 van 19 | `20-4-1.txt` |
| 4 | 2 | 1-2 | ✔ perfect | 0 | 0 | 0 | 0 | 3–6 van 19 | `20-4-2.txt` |
| 4 | 2 (gelijk) | 1 | ✔ perfect | 0 | 0 | 0 | 0 | 3–3 van 19 | `20-4-2-gelijk.txt` |
| 4 | 3 | 2-3 | ✔ perfect | 0 | 0 | 0 | 0 | 6–9 van 19 | `20-4-3.txt` |
| 4 | 3 (gelijk) | 2 | ✔ perfect | 0 | 0 | 0 | 0 | 6–6 van 19 | `20-4-3-gelijk.txt` |
| 4 | 4 | 3-4 | ✔ perfect | 0 | 0 | 0 | 0 | 9–12 van 19 | `20-4-4.txt` |
| 4 | 4 (gelijk) | 3 | ✔ perfect | 0 | 0 | 0 | 0 | 9–9 van 19 | `20-4-4-gelijk.txt` |
| 4 | 5 | 4 | ✔ perfect | 0 | 0 | 0 | 0 | 12–12 van 19 | `20-4-5.txt` |
| 4 | 6 | 4-5 | ✔ perfect | 0 | 0 | 0 | 0 | 12–15 van 19 | `20-4-6.txt` |
| 4 | 7 | 5-6 | ✔ perfect | 0 | 0 | 0 | 0 | 14–18 van 19 | `20-4-7.txt` |
| 4 | 7 (gelijk) | 5 | ✔ perfect | 0 | 0 | 0 | 0 | 14–15 van 19 | `20-4-7-gelijk.txt` |
| 4 | 8 | 6-7 | ✔ perfect | 0 | 0 | 0 | 0 | 14–19 van 19 | `20-4-8.txt` |
| 4 | 8 (gelijk) | 6 | ✔ perfect | 0 | 0 | 0 | 0 | 15–18 van 19 | `20-4-8-gelijk.txt` |
| 4 | 9 | 7-8 | ✔ perfect | 0 | 0 | 0 | 1 (0 onvermijdelijk) | 16–19 van 19 | `20-4-9.txt` |
| 4 | 9 (gelijk) | 7 | ✔ perfect | 0 | 0 | 0 | 1 (0 onvermijdelijk) | 16–19 van 19 | `20-4-9-gelijk.txt` |
| 4 | 10 | 8 | ✔ perfect | 0 | 0 | 0 | 1 (0 onvermijdelijk) | 17–19 van 19 | `20-4-10.txt` |
| 4 | 11 | 8-9 | ? open | 0 | 1 | 0 | 2 (0 onvermijdelijk) | 17–19 van 19 | `20-4-11.txt` |
| 4 | 12 | 9-10 | ✘ onmogelijk (telling: 10 matchen vragen 20 tegenstanders, er zijn er 19) | 0 | 9 | 6 | 2 (0 onvermijdelijk) | 18–19 van 19 | `20-4-12.txt` |
| 4 | 12 (gelijk) | 9 | ? open | 0 | 3 | 0 | 1 (0 onvermijdelijk) | 18–19 van 19 | `20-4-12-gelijk.txt` |
| 5 | 1 | 1 | ✔ perfect | 0 | 0 | 0 | 0 | 3–3 van 19 | `20-5-1.txt` |
| 5 | 2 | 2 | ✔ perfect | 0 | 0 | 0 | 0 | 6–6 van 19 | `20-5-2.txt` |
| 5 | 3 | 3 | ✔ perfect | 0 | 0 | 0 | 0 | 9–9 van 19 | `20-5-3.txt` |
| 5 | 4 | 4 | ✔ perfect | 0 | 0 | 0 | 0 | 12–12 van 19 | `20-5-4.txt` |
| 5 | 5 | 5 | ✔ perfect | 0 | 0 | 0 | 0 | 15–15 van 19 | `20-5-5.txt` |
| 5 | 6 | 6 | ✔ perfect | 0 | 0 | 0 | 0 | 15–18 van 19 | `20-5-6.txt` |
| 5 | 7 | 7 | ✔ perfect | 0 | 0 | 0 | 0 | 16–19 van 19 | `20-5-7.txt` |
| 5 | 8 | 8 | ✔ perfect | 0 | 0 | 0 | 0 | 17–19 van 19 | `20-5-8.txt` |
| 5 | 9 | 9 | ? open | 0 | 3 | 0 | 0 | 18–19 van 19 | `20-5-9.txt` |
| 5 | 10 | 10 | ✘ onmogelijk (telling: 10 matchen vragen 20 tegenstanders, er zijn er 19) | 0 | 14 | 10 | 0 | 18–19 van 19 | `20-5-10.txt` |
| 5 | 11 | 11 | ✘ onmogelijk (telling: 11 matchen vragen 22 tegenstanders, er zijn er 19) | 0 | 30 (minimum) | 30 | 0 | 19–19 van 19 | `20-5-11.txt` |
| 5 | 12 | 12 | ✘ onmogelijk (telling: 12 matchen vragen 24 tegenstanders, er zijn er 19) | 0 | 50 (minimum) | 50 | 0 | 19–19 van 19 | `20-5-12.txt` |

