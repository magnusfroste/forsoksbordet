/* Försöksbordet – data och ALL text appen säger, inklusive ihopsatta meningar.
   generate.py läser filen med node och plockar ut exakt samma strängar som appen
   talar, så varje mening får en mp3-fil. Lgr22 KE.7-9.2.1. */
(function () {
  var G = (typeof window !== 'undefined') ? window : globalThis;

  var nivaer = [
    {
      namn: 'Går frågan att undersöka?',
      scen: 'bord',
      intro: 'Nivå 1. Går frågan att undersöka? En undersökning kräver något du kan mäta eller räkna.',
      fel1: 'Inte riktigt. Fråga dig om du kan mäta svaret och få ett tal. En åsikt går inte att mäta.',
      uppgifter: [
        { q: 'Vilken fråga går att undersöka med ett experiment?',
          svar: ['Vilket papper suger upp mest vatten?', 'Vilket papper är vackrast?', 'Vem har hittat på papper?'], ratt: 0,
          bra: 'Rätt! Du kan väga papperen före och efter att de legat i vatten. Då får du ett tal att jämföra, och frågan går att undersöka.',
          fel2: 'Frågan om uppsugning går att undersöka: väg papperen före och efter. De andra två går inte att mäta.' },
        { q: 'Vilken fråga går att undersöka med ett experiment?',
          svar: ['Vid vilken temperatur smälter en isbit snabbast?', 'Är is roligt?', 'Vem gjorde den första isbiten?'], ratt: 0,
          bra: 'Rätt! Du kan lägga lika stora isbitar i vatten av olika temperatur och ta tiden. Tiden är ett tal du kan jämföra.',
          fel2: 'Frågan om temperaturen går att undersöka: ta tiden tills isbiten smält. De andra två handlar om tycke och historia.' },
        { q: 'Vilken fråga går att undersöka med ett experiment?',
          svar: ['Hur många gram socker löser sig i en deciliter vatten av tjugo grader?', 'Smakar socker gott?', 'Varifrån kommer ordet socker?'], ratt: 0,
          bra: 'Rätt! Du kan väga sockret och röra ner det tills det inte löses mer. Antalet gram är ett svar du kan mäta.',
          fel2: 'Frågan om antalet gram går att undersöka: väg sockret och rör tills det slutar lösa sig. De andra två går inte att mäta.' },
        { q: 'Vilken fråga går att undersöka med ett experiment?',
          svar: ['Vilket tvättmedel tar bort mest fett från en trasa?', 'Vilket tvättmedel luktar godast?', 'Vilket tvättmedel har snyggast flaska?'], ratt: 0,
          bra: 'Rätt! Du kan smeta lika mycket fett på lika stora trasor och tvätta dem lika länge. Sedan jämför du hur mycket fett som är kvar.',
          fel2: 'Frågan om fettet går att undersöka: lika mycket fett, lika stora trasor, lika lång tvätt. Lukt och flaskor är tycke.' },
        { q: 'Vilken fråga går att undersöka med ett experiment?',
          svar: ['Hur många bubblor syre bildar en vattenväxt på en timme i starkt ljus?', 'Är vattenväxter vackra?', 'Vad tycker du bäst om för växt?'], ratt: 0,
          bra: 'Rätt! Du kan räkna bubblorna som stiger upp från växten under en timme. Antalet är ett svar du kan jämföra mellan olika ljus.',
          fel2: 'Frågan om bubblorna går att undersöka: räkna dem under en timme. De andra två handlar om vad någon tycker.' }
      ]
    },
    {
      namn: 'Rättvist test',
      scen: 'tva',
      intro: 'Nivå 2. Rättvist test. I ett rättvist test ändrar du bara en sak och håller allt annat lika.',
      fel1: 'Inte riktigt. Tänk på vad du vill jämföra: det är den enda saken som får skilja mellan försöken.',
      uppgifter: [
        { q: 'Du vill veta om socker löses snabbare i varmt vatten. Vad ska vara lika i båda glasen?',
          svar: ['Lika mycket vatten och lika många sockerbitar', 'Temperaturen på vattnet', 'Hur många fönster rummet har'], ratt: 0,
          prov: ['20 °C', '60 °C'],
          bra: 'Rätt! Mängden vatten och socker ska vara lika, för det är temperaturen du jämför. Annars vet du inte vad som gjorde skillnaden.',
          fel2: 'Mängden vatten och socker ska vara lika. Temperaturen är det du ändrar, och fönstren har inget med försöket att göra.' },
        { q: 'Du testar om salt gör att järn rostar snabbare. Vad ska vara lika i båda burkarna?',
          svar: ['Samma sorts spik, lika mycket vatten och lika lång tid', 'Mängden salt i vattnet', 'Hur många fönster rummet har'], ratt: 0,
          prov: ['utan salt', 'med salt'],
          bra: 'Rätt! Samma spik, samma vattenmängd och samma tid. Då är saltet det enda som skiljer, och du kan säga vad saltet gjorde.',
          fel2: 'Samma spik, samma vattenmängd och samma tid ska vara lika. Mängden salt är det du ändrar.' },
        { q: 'Du testar om ljus behövs för att en vattenväxt ska bilda syre. Vad ska vara lika?',
          svar: ['Samma växt, samma vatten och samma temperatur', 'Hur mycket ljus växten får', 'Vilken färg krukan har'], ratt: 0,
          prov: ['mörkt', 'ljust'],
          bra: 'Rätt! Samma växt, samma vatten och samma temperatur. Bara ljuset skiljer, så det är ljuset du kan uttala dig om.',
          fel2: 'Samma växt, samma vatten och samma temperatur ska vara lika. Ljuset är det du ändrar.' },
        { q: 'Du testar om varmt vatten löser mer salt än kallt. Vad är det du ändrar?',
          svar: ['Temperaturen på vattnet', 'Mängden vatten', 'Mängden salt'], ratt: 0,
          prov: ['20 °C', '60 °C'],
          bra: 'Rätt! Temperaturen är det enda du ändrar. Mängden vatten och salt håller du lika, annars blir testet inte rättvist.',
          fel2: 'Du ändrar temperaturen. Mängden vatten och salt ska vara lika i båda glasen.' },
        { q: 'Du ska mäta hur mycket vatten en svamp suger upp. Vad behöver du mäta?',
          svar: ['Svampens massa före och efter', 'Svampens färg före och efter', 'Hur mjuk svampen känns'], ratt: 0,
          prov: ['torr', 'blöt'],
          bra: 'Rätt! Väg svampen torr och väg den igen efteråt. Skillnaden i massa är ungefär så mycket vatten den sög upp.',
          fel2: 'Väg svampen före och efter. Skillnaden i massa visar hur mycket vatten den sög upp.' }
      ]
    },
    {
      namn: 'Vad säger resultatet?',
      scen: 'tabell',
      intro: 'Nivå 3. Vad säger resultatet? Läs tabellen och välj den slutsats som siffrorna stöder.',
      fel1: 'Inte riktigt. Jämför raderna i tabellen: vilken siffra är störst, minst, och vad skiljer försöken?',
      uppgifter: [
        { q: 'Vilken slutsats stämmer med tabellen?',
          svar: ['Papper B sög upp mest vatten', 'Papper A sög upp mest vatten', 'Alla papper sög upp lika mycket'], ratt: 0,
          tab: { rubrik: 'Vatten som papperen sög upp (ml)', rader: [['Papper A', '18'], ['Papper B', '45'], ['Papper C', '29']] },
          bra: 'Rätt! Papper B sög upp 45 milliliter, mer än de andra. Tabellen visar tydligt att B är störst.',
          fel2: 'Papper B sög upp 45 milliliter. Det är mer än 29 och 18, så B sög upp mest.' },
        { q: 'Vilken slutsats stämmer med tabellen?',
          svar: ['Ju varmare vattnet är, desto mer salt löses det', 'Kallt vatten löser mest salt', 'Temperaturen spelar ingen roll'], ratt: 0,
          tab: { rubrik: 'Salt som löstes i 1 dl vatten (g)', rader: [['20 °C', '18'], ['40 °C', '27'], ['60 °C', '36']] },
          bra: 'Rätt! 18, 27 och 36 gram: ju varmare vatten, desto mer salt löses det. Siffrorna ökar hela tiden.',
          fel2: 'Siffrorna ökar från 18 till 36 gram när temperaturen stiger. Varmare vatten löser alltså mer salt.' },
        { q: 'Vilken slutsats stämmer med tabellen?',
          svar: ['Både vatten och salt behövs för att järnet ska rosta mycket', 'Torr luft rostar järnet mest', 'Salt skyddar järnet mot rost'], ratt: 0,
          tab: { rubrik: 'Rost på spikarna efter fem dagar', rader: [['Torr luft', 'Ingen rost'], ['Vatten', 'Lite rost'], ['Saltvatten', 'Mycket rost']] },
          bra: 'Rätt! I torr luft hände inget, i vatten kom lite rost och i saltvatten mycket. Både vatten och salt påskyndar rosten.',
          fel2: 'Torr luft gav ingen rost, vatten lite och saltvatten mycket. Salt skyddar inte: det gör rosten värre.' },
        { q: 'Vilken slutsats stämmer med tabellen?',
          svar: ['Växten bildar syre bara när den får ljus', 'Växten bildar mest syre i mörker', 'Ljuset spelar ingen roll för växten'], ratt: 0,
          tab: { rubrik: 'Bubblor syre från växten per minut', rader: [['Starkt ljus', '24'], ['Svagt ljus', '9'], ['Mörker', '0']] },
          bra: 'Rätt! 24 bubblor i starkt ljus, 9 i svagt och 0 i mörker. Växten bildar syre bara när den får ljus.',
          fel2: 'I mörker blev det 0 bubblor och i starkt ljus 24. Ljuset behövs för att växten ska bilda syre.' },
        { q: 'Vilken slutsats stämmer med tabellen?',
          svar: ['Citronsaften är sur och tvålvattnet är basiskt', 'Tvålvattnet är surast av de tre', 'Alla tre vätskorna är neutrala'], ratt: 0,
          tab: { rubrik: 'pH i tre vätskor', rader: [['Citronsaft', '2'], ['Rent vatten', '7'], ['Tvålvatten', '10']] },
          bra: 'Rätt! pH 2 är surt, pH 7 är neutralt och pH 10 är basiskt. Citronsaften är surast och tvålvattnet basiskt.',
          fel2: 'Under pH 7 är surt och över pH 7 är basiskt. Citronsaft ligger på 2 och tvålvattnet på 10.' }
      ]
    }
  ];

  var FRASER = {
    start: 'Försöksbordet. Läs frågan och tryck på svaret som stämmer. Du får en ledtråd om du väljer fel.',
    klarniva: 'Snyggt! Nu går vi vidare till nästa nivå.',
    klar: 'Alla nivåer är klara! Nu kan du planera ett rättvist experiment och läsa av resultatet.'
  };

  G.FB = { nivaer: nivaer, FRASER: FRASER, ANTAL: 15 };
})();
