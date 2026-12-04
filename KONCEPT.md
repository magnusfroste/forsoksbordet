# Försöksbordet – koncept och testplan

**Mål (en sak):** eleven ska kunna avgöra vad som gör en fråga undersökbar, planera ett rättvist
test och läsa en slutsats ur en resultattabell.

**Målgrupp:** kemi åk 7–9 (Lgr22 KE.7-9.2.1).

**Kärnmekanik:** en fråga och tre stora kort, ett tryck är svaret. Scenen ritas i kod och byter
skepnad per nivå: ett försöksbord (nivå 1), två glas där en sak skiljer (nivå 2) och en
resultattabell ritad ur uppgiftens egna siffror (nivå 3).

**Session:** 15 uppgifter i tre nivåer, cirka fem minuter, stjärna bara vid rätt på första
försöket. Fel kostar ingen stjärna: första felet ger en riktad ledtråd, andra felet visar rätt kort.

**Belöning att berätta om:** "Jag kan se om en fråga går att mäta och vad man måste hålla lika."

**Vad barnet lär:** undersökningsbar fråga vs åsikt, variabel och kontroll, att läsa en tabell.

**Lgr22:** KE.7-9.2.1 – "Observationer och experiment med såväl analoga som digitala verktyg.
Formulering av undersökningsbara frågor, planering, utförande, värdering av resultat samt
dokumentation med bilder, tabeller, diagram och rapporter."

**Varför iPad:** allt ryms på en skärm, korten är 84 px höga, ingen scroll, ingen text att läsa
innan man börjar (frågan läses också upp), allt ritas i kod och fungerar offline.

## Testplan (mätbara krav)
1. Spelbart med bara fingrar: hela rundan 15/15 med `Input.dispatchTouchEvent`.
2. Allt ryms: `scrollHeight-innerHeight = 0` och `scrollWidth-innerWidth = 0` i 1024×768,
   768×1024, 390×844 och 1440×900; minsta tryckyta ≥ 44 px.
3. Svensk text i elevens nivå, å ä ö, "du"; frågan står skriven även när ljudet är av.
4. Återkoppling + nytt försök: fel 1 ledtråd, fel 2 rätt kort pulserar, ingen stjärna förlorad.
5. Ingen inloggning, reklam eller länk ut; inga uppgifter om barn.
6. Korrekt fakta: `node verify.cjs` räknar om tabellerna oberoende av data.js.
7. Kottens hörn tomt i start, spel och slut på tre storlekar.

## Validering
Konceptet bygger på ett kunskapskrav som saknade katalogtäckning (0 av 200 rader med KE.7-9.2.1)
och på en mekanik som redan fungerar i familjen (fråga + tre kort, som Bränslena/Syrabasen).
Ingen separat delegate-agent fanns i den här körningens miljö; go/no-go gjordes mot testplanen ovan.
