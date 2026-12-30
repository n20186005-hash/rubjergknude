import type { AppLocale } from '@/i18n/config';

export const routeMapPath = '/travel-map';

export const routes = [
  {
    id: 'heritage', area: 'Hjørring', color: '#8b2d47', dash: '9 5',
    label: [277, 338],
    stops: ['vendsyssel-kunstmuseum', 'vendsyssel-historiske-museum', 'sankt-catharinae-kirke'],
    points: [[331, 320], [350, 299], [333, 279]],
    sources: [['Vendsyssel Kunstmuseum', 'https://vkm.dk/besoeg/find-vej/'], ['Vendsyssel Historiske Museum', 'https://vhm.dk/aabningstider/'], ['Hjørring Bykirker', 'https://www.hjorringbykirker.dk/sct-catharina-kirke/om-kirken']],
  },
  {
    id: 'nature', area: 'Uggerby · Tversted', color: '#266247', dash: '3 5',
    label: [566, 86],
    stops: ['uggerby-klitplantage', 'tversted-strand', 'tverstedsoeerne'],
    points: [[536, 155], [609, 111], [679, 125]],
    sources: [['Naturstyrelsen — Uggerby', 'https://naturstyrelsen.dk/vildere-natur/planer-for-naturen/driftsplaner/vendsyssel/arealbeskrivelser'], ['Naturstyrelsen — Tverstedsøerne', 'https://naturstyrelsen.dk/kontakt-os-lokalt/lokale-nyheder/2022/december/tverstedsoeerne-staar-klar-til-juleferien']],
  },
  {
    id: 'coast', area: 'Tornby · Hirtshals · Kjul', color: '#1b5e8a', dash: '12 4 2 4',
    label: [260, 110],
    stops: ['tornby-strand', 'husmoderstranden', 'kjul-strand'],
    points: [[229, 217], [276, 154], [379, 143]],
    sources: [['VisitNordvestkysten — Tornby · Hirtshals', 'https://www.visitnordvestkysten.dk/nordvestkysten/feriesteder/naturoplevelser-i-hirtshals-tornby-tversted'], ['VisitNordvestkysten — Kjul Strand', 'https://www.visitnordvestkysten.dk/nordvestkysten/planlaeg-din-tur/kjul-strand-gdk640662']],
  },
  {
    id: 'family', area: 'Løkken', color: '#88500f', dash: '6 4',
    label: [111, 446],
    stops: ['loekken-miniby', 'loekken-mole', 'action-house-loekken'],
    points: [[159, 494], [121, 475], [177, 451]],
    sources: [['Løkken Miniby', 'https://www.loekkenminiby.dk/'], ['VisitNordvestkysten — Løkken Strand', 'https://www.visitnordvestkysten.dk/nordvestkysten/planlaeg-din-tur/loekken-strand-gdk738248'], ['Action House', 'https://actionhouse.dk/kontakt/']],
  },
  {
    id: 'rural', area: 'Sindal · Mosbjerg', color: '#654392', dash: '14 6',
    label: [541, 322],
    stops: ['sindal-gl-kirke', 'sindal-moelle', 'mosbjerg-landbrugsmuseum'],
    points: [[530, 274], [567, 299], [647, 247]],
    sources: [['Sindal-Astrup Pastorat', 'https://www.sindal-sogn.dk/kirker-og-kirkegaarde/sindal-gl-kirke'], ['VisitNordvestkysten — Sindal Mølle', 'https://www.visitnordvestkysten.dk/nordvestkysten/planlaeg-din-tur/sindal-moelle-sindal-gdk643249'], ['Vendsyssel Historiske Museum — Mosbjerg', 'https://vhm.dk/museerne/landskabs-og-landbrugsmuseet/']],
  },
] as const;

type RouteCopy = {
  name: string;
  plan: string;
  stops: [string, string, string];
  tip: string;
};

type MapCopy = {
  title: string;
  description: string;
  intro: string;
  map: string;
  mapHelp: string;
  sea: string;
  north: string;
  sources: string;
  directory: string;
  faqTitle: string;
  parking: string;
  tractor: string;
  faq: [string, string][];
  routes: Record<(typeof routes)[number]['id'], RouteCopy>;
};

export const routeMapCopy: Record<AppLocale, MapCopy> = {
  en: {
    title: 'Rubjerg Knude travel map: five routes in Northwest Jutland',
    description: 'Choose a half-day around Rubjerg Knude. Compare five mapped routes, 15 stops, travel times and transport before setting out.',
    intro: 'Pick one area for the time and weather you have. Walk between museums in Hjørring, head for the woods in Uggerby, or use the coast, Løkken and Sindal routes for three different half-days. The lighthouse is marked as a reference point.',
    map: 'Five routes at a glance',
    mapHelp: 'Scroll the map sideways to explore. The numbered lines show stop order. Use the linked stop guides for entrances and directions.',
    sea: 'North Sea', north: 'N', sources: 'Official visitor information', directory: 'Nearby places', faqTitle: 'Planning questions',
    parking: 'Parking and the dune walk', tractor: 'Seasonal tractor',
    faq: [
      ['Which route works best without a car?', 'Take the train to Hjørring and walk the heritage route. Check your outward and return trains in Rejseplanen. For the coastal and rural routes, check each separate leg before deciding to go without a car.'],
      ['Which plan works if the weather turns?', 'Plan around one open museum in Hjørring or a confirmed indoor slot at Action House. Cut the exposed pier or shore stop first when it is windy.'],
      ['Can I combine a route with the lighthouse?', 'Pick just one or two stops if you also want the lighthouse that day. Budget for the separate sandy walk from Rubjergvej, and verify the seasonal tractor schedule before relying on a ride.'],
      ['Are the lines suitable for navigation?', 'The map is schematic. Use the access directions in each stop guide. Drive between the three coastal entrances and check local signs on arrival.'],
    ],
    routes: {
      heritage: { name: 'Heritage', plan: 'Hjørring town centre · 2½–3½ hours · on foot from the station', stops: [
        'Walk about 5–10 minutes from the station. Give one exhibition 45–60 minutes. Check admission and opening before choosing your start time.',
        'Walk 5–10 minutes. Allow 45–60 minutes for the Hjørring branch. Check the museum’s opening and ticket information for this branch.',
        'Walk 5–10 minutes. Allow 15–25 minutes for the brick exterior and churchyard. Check parish access before planning to go inside.',
      ], tip: 'Start at the museum that opens first on your date. Leave time for a café break and the walk back to the station.' },
      nature: { name: 'Woodland and lakes', plan: 'Uggerby to the Tversted lakes · 3–4 hours · car and short walks', stops: [
        'Start in the morning at a signed woodland entrance. Allow 45–60 minutes on marked trails. Check the agency map before choosing a parking area.',
        'Drive 10–20 minutes to the village beach access. Allow 20–30 minutes at the dune opening and shore. Read the local beach and vehicle signs.',
        'Drive 10–15 minutes to the signed lake access. Set aside 45–60 minutes. Shorten the walk to the first lake if the paths are wet.',
      ], tip: 'Use the forest as your main walk and treat the beach as a short stop in strong wind. Check official trail notices before departure.' },
      coast: { name: 'Three coastal approaches', plan: 'Tornby to Kjul via Hirtshals · 2½–3½ hours · car and short walks', stops: [
        'Start at the signed access and spend 25–40 minutes on one stretch of beach. Watch for vehicles wherever signs allow them.',
        'Drive 10–20 minutes to Hirtshals. Approach on foot via the waterfront promenade and allow 20–30 minutes. Stay clear of harbour structures.',
        'Drive 10–20 minutes to the public approach at Peter Hermansensvej. Allow 30–45 minutes for a shore walk and views back towards the harbour.',
      ], tip: 'Use separate road approaches. Fit a break in Hirtshals into the middle of the route and follow site signs and closures at each beach.' },
      family: { name: 'Family outing', plan: 'Løkken · 3–4 hours · walk or drive across town for the final stop', stops: [
        'Spend 30–45 minutes at the outdoor miniature town on Søndergade. Entry is free. Check display hours before leaving. Most models are covered in winter. The workshop has a separate address and schedule.',
        'Allow 15–25 minutes to walk to the waterfront. Spend 20–30 minutes watching from the shore. Skip the exposed pier in rough conditions.',
        'Allow 20–30 minutes on foot or 5–10 minutes by car from the waterfront. Reserve 60–90 minutes for one activity and check prices, age rules and slots directly.',
      ], tip: 'Book the indoor activity first if you need a fixed time. Leave a break for food and head directly there if outdoor conditions deteriorate.' },
      rural: { name: 'Rural heritage', plan: 'Sindal to Mosbjerg · 2½–3½ hours · car', stops: [
        'Start at the old church on Astrupvej and spend 15–25 minutes outside. Check parish access and services if you hope to enter.',
        'Drive 5–10 minutes to Møllebakken and spend 15–25 minutes at the mill exterior. Ask the local visitor desk about any interior opening.',
        'Drive 10–20 minutes to Mosbjerg and allow 60–90 minutes for the farm landscape and available displays. Check the museum’s building hours before you set out.',
      ], tip: 'Time the trip around Mosbjerg if you want to see inside. Bring shoes for uneven ground and leave a break for the return drive.' },
    },
  },
  da: {
    title: 'Rubjerg Knude på kortet: fem ruter på Nordvestkysten',
    description: 'Vælg en halvdagstur ved Rubjerg Knude. Sammenlign fem ruter og 15 stop med køretider, gåture og praktiske råd.',
    intro: 'Vælg ét område efter vejret og den tid, du har. Gå mellem museerne i Hjørring, søg læ i Uggerby, eller vælg en halvdag ved kysten, i Løkken eller på landet. Fyret er markeret som pejlemærke.',
    map: 'Fem ruter på kortet',
    mapHelp: 'Rul kortet til siden. De nummererede linjer viser rækkefølgen. Brug links til stoppene for at finde indgange og vejvisning.',
    sea: 'Vesterhavet', north: 'N', sources: 'Officiel besøgsinformation', directory: 'Oplevelser i nærheden', faqTitle: 'Spørgsmål før turen',
    parking: 'Parkering og gåturen i klitten', tractor: 'Sæsonens traktor',
    faq: [
      ['Hvilken rute er bedst uden bil?', 'Tag toget til Hjørring og gå kulturhistorieruten. Søg ud- og hjemrejse i Rejseplanen. Undersøg hver strækning særskilt, hvis du vil tage kyst- eller landruten uden bil.'],
      ['Hvad kan vi gøre, hvis vejret vender?', 'Vælg et åbent museum i Hjørring eller en bekræftet tid i Action House. Spring først molen eller strandstoppet over, hvis det blæser kraftigt.'],
      ['Kan jeg kombinere en rute med fyret?', 'Vælg ét eller to stop, hvis du vil nå fyret samme dag. Sæt særskilt tid af til turen gennem sandet fra Rubjergvej, og tjek sæsonens traktorafgange, før du regner med en tur.'],
      ['Kan jeg navigere efter stregerne?', 'Kortet er skematisk. Se adgangsvejledningen ved hvert stop. Kør ad vejen mellem de tre strandadgange, og følg skiltene på stedet.'],
    ],
    routes: {
      heritage: { name: 'Kulturhistorie', plan: 'Hjørring centrum · 2½–3½ timer · til fods fra stationen', stops: [
        'Gå 5–10 minutter fra stationen. Brug 45–60 minutter på én udstilling. Se entré og åbningstid, før du vælger starttidspunkt.',
        'Gå 5–10 minutter. Afsæt 45–60 minutter til afdelingen i Hjørring, og tjek åbning og billetter for netop den afdeling.',
        'Gå 5–10 minutter. Brug 15–25 minutter på kirkens murværk og kirkegården. Se sognets oplysninger, hvis du vil ind.',
      ], tip: 'Begynd på det museum, der åbner først den dag. Afsæt tid til en kaffepause og til at gå tilbage til stationen.' },
      nature: { name: 'Skov og søer', plan: 'Uggerby til Tverstedsøerne · 3–4 timer · bil og korte gåture', stops: [
        'Begynd om formiddagen ved en skiltet indgang. Brug 45–60 minutter på afmærkede stier. Find en parkeringsplads på Naturstyrelsens kort.',
        'Kør 10–20 minutter til landsbyens strandadgang. Brug 20–30 minutter ved klitåbningen og vandet. Læs lokale strand- og trafikskilte.',
        'Kør 10–15 minutter til den skiltede søadgang. Afsæt 45–60 minutter. Nøjes med den første sø, hvis stierne er våde.',
      ], tip: 'Gør skoven til hovedturen, og hold strandstoppet kort i hård vind. Tjek meddelelser om stierne inden afgang.' },
      coast: { name: 'Tre strandadgange', plan: 'Tornby til Kjul via Hirtshals · 2½–3½ timer · bil og korte gåture', stops: [
        'Start ved den skiltede adgang, og brug 25–40 minutter på en del af stranden. Hold øje med biler, hvor kørsel er tilladt.',
        'Kør 10–20 minutter til Hirtshals. Gå ad promenaden, og brug 20–30 minutter her. Hold afstand til havneanlæggene.',
        'Kør 10–20 minutter til den offentlige adgang ved Peter Hermansensvej. Afsæt 30–45 minutter til stranden og udsigten mod havnen.',
      ], tip: 'Brug de særskilte vejadgange. Læg en pause i Hirtshals midt på turen, og følg skilte og afspærringer ved hver strand.' },
      family: { name: 'Med børn', plan: 'Løkken · 3–4 timer · gå eller kør gennem byen til sidste stop', stops: [
        'Brug 30–45 minutter på friluftsudstillingen i Søndergade. Der er fri entré. Tjek åbningstiden. Om vinteren er de fleste modeller tildækket. Værkstedet har en anden adresse og egne tider.',
        'Afsæt 15–25 minutter til at gå mod vandet. Brug 20–30 minutter på at kigge fra stranden. Spring molen over i hårdt vejr.',
        'Fra stranden tager det 20–30 minutter til fods eller 5–10 minutter i bil. Afsæt 60–90 minutter til én aktivitet, og se priser, alder og ledige tider hos stedet.',
      ], tip: 'Bestil indendørsaktiviteten først, hvis tidspunktet er vigtigt. Afsæt tid til mad, og kør direkte dertil, hvis vejret bliver dårligt.' },
      rural: { name: 'Landsbyliv og landbrug', plan: 'Sindal til Mosbjerg · 2½–3½ timer · bil', stops: [
        'Start ved den gamle kirke på Astrupvej, og brug 15–25 minutter udenfor. Se sognets adgangs- og gudstjenesteoplysninger, hvis du vil ind.',
        'Kør 5–10 minutter til Møllebakken, og afsæt 15–25 minutter til møllen udefra. Spørg turistinformationen om adgang indenfor.',
        'Kør 10–20 minutter til Mosbjerg, og brug 60–90 minutter på landskabet og de udstillinger, der er åbne. Tjek bygningernes åbningstid før afgang.',
      ], tip: 'Læg turen efter Mosbjergs åbningstid, hvis du vil ind. Tag sko til ujævnt terræn, og afsæt tid til en pause og hjemturen.' },
    },
  },
  de: {
    title: 'Rubjerg Knude Reisekarte: fünf Routen in Nordwestjütland',
    description: 'Wählen Sie einen Halbtagesausflug rund um Rubjerg Knude. Vergleichen Sie fünf Routen, 15 Stopps, Wege und Fahrzeiten.',
    intro: 'Wählen Sie ein Gebiet passend zu Zeit und Wetter. In Hjørring liegen die Museen nah beieinander, in Uggerby finden Sie Waldwege. Drei weitere Routen führen an die Küste, nach Løkken und ins Hinterland. Der Leuchtturm dient zur Orientierung.',
    map: 'Fünf Routen im Überblick',
    mapHelp: 'Die Karte lässt sich seitlich verschieben. Die Nummern zeigen die Reihenfolge. Hinweise zu Anfahrt und Eingängen stehen in den verlinkten Ortsführern.',
    sea: 'Nordsee', north: 'N', sources: 'Offizielle Besucherinformationen', directory: 'Ziele in der Nähe', faqTitle: 'Fragen zur Planung',
    parking: 'Parken und Fußweg zur Düne', tractor: 'Saisonaler Traktor',
    faq: [
      ['Welche Route eignet sich ohne Auto?', 'Fahren Sie mit dem Zug nach Hjørring und gehen Sie die Kulturroute zu Fuß. Prüfen Sie Hin- und Rückfahrt in Rejseplanen. Für Küste und Hinterland prüfen Sie jede Verbindung einzeln.'],
      ['Was tun bei einem Wetterumschwung?', 'Planen Sie mit einem geöffneten Museum in Hjørring oder einer bestätigten Indoor-Buchung im Action House. Bei starkem Wind lassen Sie zuerst Mole und Strand aus.'],
      ['Lässt sich eine Route mit dem Leuchtturm verbinden?', 'Wählen Sie dafür nur ein oder zwei Stopps. Rechnen Sie den separaten Sandweg ab Rubjergvej ein und prüfen Sie vorher den saisonalen Traktorfahrplan.'],
      ['Kann ich nach den Linien navigieren?', 'Die Karte ist schematisch. Nutzen Sie die Zugangshinweise beim jeweiligen Stopp. Fahren Sie zwischen den drei Strandzugängen über die Straße und beachten Sie die Beschilderung.'],
    ],
    routes: {
      heritage: { name: 'Kulturgeschichte', plan: 'Hjørring Zentrum · 2½–3½ Stunden · zu Fuß ab Bahnhof', stops: [
        '5–10 Minuten Fußweg ab Bahnhof. Planen Sie 45–60 Minuten für eine Ausstellung ein. Prüfen Sie Eintritt und Öffnungszeiten.',
        '5–10 Minuten zu Fuß. Nehmen Sie sich 45–60 Minuten für den Standort Hjørring. Prüfen Sie Öffnung und Eintritt für genau diesen Standort.',
        '5–10 Minuten zu Fuß. Nehmen Sie sich 15–25 Minuten für Backsteinbau und Kirchhof. Prüfen Sie beim Pfarramt, wann Einlass möglich ist.',
      ], tip: 'Beginnen Sie im Museum, das an Ihrem Besuchstag zuerst öffnet. Planen Sie eine Kaffeepause und den Rückweg zum Bahnhof ein.' },
      nature: { name: 'Wald und Seen', plan: 'Uggerby bis zu den Tversted-Seen · 3–4 Stunden · Auto und kurze Spaziergänge', stops: [
        'Starten Sie vormittags an einem ausgeschilderten Zugang. Nehmen Sie sich 45–60 Minuten auf markierten Wegen. Wählen Sie den Parkplatz anhand der Behördenkarte.',
        '10–20 Minuten Fahrt zum Strandzugang des Ortes. Bleiben Sie 20–30 Minuten am Dünenübergang und Strand. Beachten Sie Bade- und Verkehrsschilder.',
        '10–15 Minuten Fahrt zum ausgeschilderten Seezugang. Planen Sie 45–60 Minuten ein. Bei nassen Wegen reicht der erste See.',
      ], tip: 'Planen Sie den längsten Spaziergang im Wald und halten Sie den Strandbesuch bei starkem Wind kurz. Prüfen Sie vorher die aktuellen Weghinweise.' },
      coast: { name: 'Drei Strandzugänge', plan: 'Tornby bis Kjul über Hirtshals · 2½–3½ Stunden · Auto und kurze Spaziergänge', stops: [
        'Beginnen Sie am ausgeschilderten Zugang. Gehen Sie 25–40 Minuten am Strand. Achten Sie auf Fahrzeuge, wo diese zugelassen sind.',
        '10–20 Minuten Fahrt nach Hirtshals. Gehen Sie über die Uferpromenade und bleiben Sie 20–30 Minuten. Halten Sie Abstand zu Hafenanlagen.',
        '10–20 Minuten Fahrt zum öffentlichen Zugang am Peter Hermansensvej. Planen Sie 30–45 Minuten für den Strand und die Sicht zurück zum Hafen ein.',
      ], tip: 'Nutzen Sie die einzelnen Zufahrten. Legen Sie in Hirtshals eine Pause ein und beachten Sie Schilder und Sperrungen an jedem Strand.' },
      family: { name: 'Mit Kindern', plan: 'Løkken · 3–4 Stunden · zum letzten Stopp zu Fuß oder mit dem Auto', stops: [
        'Verbringen Sie 30–45 Minuten in der Freiluftausstellung an der Søndergade. Der Eintritt ist frei. Prüfen Sie die Öffnung. Im Winter sind die meisten Modelle abgedeckt. Die Werkstatt hat eine eigene Adresse und andere Zeiten.',
        'Zum Ufer gehen Sie 15–25 Minuten. Nehmen Sie sich 20–30 Minuten für den Blick vom Strand. Lassen Sie die Mole bei rauem Wetter aus.',
        'Vom Ufer sind es 20–30 Minuten zu Fuß oder 5–10 Minuten mit dem Auto. Rechnen Sie 60–90 Minuten für eine Aktivität und prüfen Sie Preise, Altersgrenzen und freie Termine.',
      ], tip: 'Reservieren Sie die Indoor-Aktivität zuerst, wenn Sie eine feste Zeit brauchen. Planen Sie eine Essenspause ein und fahren Sie bei schlechtem Wetter direkt zum Anbieter.' },
      rural: { name: 'Dorf und Landwirtschaft', plan: 'Sindal bis Mosbjerg · 2½–3½ Stunden · Auto', stops: [
        'Beginnen Sie an der alten Kirche am Astrupvej. Nehmen Sie sich 15–25 Minuten für den Außenbereich. Prüfen Sie bei der Gemeinde Zugang und Gottesdienstzeiten.',
        '5–10 Minuten Fahrt zum Møllebakken. Nehmen Sie sich 15–25 Minuten für die Außenansicht der Mühle. Fragen Sie bei der Tourist-Information nach dem Zugang.',
        '10–20 Minuten Fahrt nach Mosbjerg. Planen Sie 60–90 Minuten für die Agrarlandschaft und zugängliche Ausstellungen ein. Prüfen Sie vorab die Öffnung der Gebäude.',
      ], tip: 'Richten Sie die Tour nach den Öffnungszeiten in Mosbjerg, wenn Sie hineinmöchten. Tragen Sie Schuhe für unebene Wege und planen Sie Pause und Rückfahrt ein.' },
    },
  },
  nl: {
    title: 'Rubjerg Knude reiskaart: vijf routes in Noordwest-Jutland',
    description: 'Kies een halve dag rond Rubjerg Knude. Vergelijk vijf routes, 15 stops, reistijden en praktische tips voor vertrek.',
    intro: 'Kies één gebied dat past bij het weer en de tijd die je hebt. Wandel langs musea in Hjørring of zoek beschutting in het bos van Uggerby. De kust, Løkken en het binnenland bieden elk een ander dagdeel. De vuurtoren staat als herkenningspunt op de kaart.',
    map: 'Vijf routes op de kaart',
    mapHelp: 'Schuif de kaart zijwaarts. De nummers geven de volgorde aan. Open de gids bij een stop voor de route naar de ingang.',
    sea: 'Noordzee', north: 'N', sources: 'Officiële bezoekersinformatie', directory: 'Plekken in de buurt', faqTitle: 'Vragen voor vertrek',
    parking: 'Parkeren en wandelen door de duinen', tractor: 'Seizoenstractor',
    faq: [
      ['Welke route lukt het best zonder auto?', 'Neem de trein naar Hjørring en loop de cultuurroute. Zoek de heen- en terugreis op in Rejseplanen. Controleer voor de kust en het binnenland elke verbinding afzonderlijk.'],
      ['Wat als het weer omslaat?', 'Kies een geopend museum in Hjørring of bevestig een binnenactiviteit bij Action House. Laat de pier of het strand bij harde wind als eerste vallen.'],
      ['Kan ik een route combineren met de vuurtoren?', 'Kies dan één of twee stops. Reken apart tijd voor de zandwandeling vanaf Rubjergvej en controleer de dienstregeling van de seizoenstractor als je wilt meerijden.'],
      ['Kan ik navigeren met de lijnen?', 'De kaart is schematisch. Gebruik de aanwijzingen bij elke stop. Rij over de weg tussen de drie strandopgangen en volg de plaatselijke borden.'],
    ],
    routes: {
      heritage: { name: 'Cultuur en erfgoed', plan: 'Centrum van Hjørring · 2½–3½ uur · lopend vanaf het station', stops: [
        'Loop 5–10 minuten vanaf het station. Neem 45–60 minuten voor één tentoonstelling en controleer entree en openingstijden.',
        'Loop 5–10 minuten. Trek 45–60 minuten uit voor de vestiging in Hjørring. Controleer de openingstijden en tickets van deze vestiging.',
        'Loop 5–10 minuten. Neem 15–25 minuten voor het metselwerk en het kerkhof. Raadpleeg de parochie als je ook naar binnen wilt.',
      ], tip: 'Begin bij het museum dat die dag het eerst opengaat. Houd tijd vrij voor koffie en de wandeling terug naar het station.' },
      nature: { name: 'Bos en meren', plan: 'Uggerby tot de meren van Tversted · 3–4 uur · auto en korte wandelingen', stops: [
        'Begin in de ochtend bij een aangegeven bosopgang. Wandel 45–60 minuten op gemarkeerde paden. Zoek parkeerplaatsen op de kaart van de natuurbeheerder.',
        'Rij 10–20 minuten naar de strandopgang vanuit het dorp. Neem 20–30 minuten voor de duindoorgang en het strand. Lees de borden over zwemmen en verkeer.',
        'Rij 10–15 minuten naar de aangegeven toegang tot de meren. Trek 45–60 minuten uit. Beperk de wandeling bij natte paden tot het eerste meer.',
      ], tip: 'Maak de langste wandeling in het bos en houd het strandbezoek kort bij harde wind. Bekijk vooraf de meldingen over de paden.' },
      coast: { name: 'Drie strandopgangen', plan: 'Tornby naar Kjul via Hirtshals · 2½–3½ uur · auto en korte wandelingen', stops: [
        'Begin bij de aangegeven opgang en wandel 25–40 minuten over een stuk strand. Let op verkeer waar voertuigen zijn toegestaan.',
        'Rij 10–20 minuten naar Hirtshals. Loop via de boulevard, trek 20–30 minuten uit en blijf uit de buurt van de havenwerken.',
        'Rij 10–20 minuten naar de openbare opgang bij Peter Hermansensvej. Neem 30–45 minuten voor het strand en het uitzicht op de haven.',
      ], tip: 'Gebruik de afzonderlijke toegangswegen. Neem halverwege pauze in Hirtshals en volg bij elk strand de borden en afsluitingen.' },
      family: { name: 'Met kinderen', plan: 'Løkken · 3–4 uur · lopend of met de auto naar de laatste stop', stops: [
        'Neem 30–45 minuten voor de openluchttentoonstelling aan Søndergade en controleer de openingstijden. De toegang is gratis. In de winter zijn de meeste modellen afgedekt. De werkplaats heeft een eigen adres en rooster.',
        'Loop in 15–25 minuten naar zee. Trek 20–30 minuten uit om vanaf het strand te kijken. Sla de pier bij onstuimig weer over.',
        'Vanaf het strand is het 20–30 minuten lopen of 5–10 minuten rijden. Plan 60–90 minuten voor één activiteit en controleer prijzen, leeftijden en vrije tijden.',
      ], tip: 'Boek de binnenactiviteit eerst als je een vast tijdstip wilt. Plan tijd om iets te eten en ga bij slecht weer rechtstreeks naar het activiteitencentrum.' },
      rural: { name: 'Dorpen en landbouw', plan: 'Sindal tot Mosbjerg · 2½–3½ uur · auto', stops: [
        'Begin bij de oude kerk aan Astrupvej en kijk 15–25 minuten rond. Controleer bij de parochie de toegang en diensten als je naar binnen wilt.',
        'Rij 5–10 minuten naar Møllebakken. Neem 15–25 minuten voor de buitenkant van de molen. Vraag bij de toeristeninformatie of je naar binnen kunt.',
        'Rij 10–20 minuten naar Mosbjerg en neem 60–90 minuten voor het boerenlandschap en de toegankelijke exposities. Controleer vooraf wanneer de gebouwen open zijn.',
      ], tip: 'Stem de dag af op de openingstijden in Mosbjerg als je naar binnen wilt. Draag schoenen voor ongelijke paden en reken tijd voor een pauze en de terugrit.' },
    },
  },
  zh: {
    title: 'Rubjerg Knude 旅游地图：北日德兰五条主题路线',
    description: '按地图挑一条 Rubjerg Knude 周边半日路线。比较五个主题、15 个停靠点、接驳时间和出行提示。',
    intro: '按当天的天气和时间挑一个片区。可以在约灵步行逛馆，到乌格比走林间小径，也可以选海边、洛肯亲子或辛达尔乡野线。地图上的灯塔用于辨认方位。',
    map: '五条路线总览',
    mapHelp: '可横向滚动地图。编号表示停靠顺序，具体入口和走法请打开各站的同语攻略。',
    sea: '北海', north: '北', sources: '官方游览信息', directory: '周边景点目录', faqTitle: '出发前常见问题',
    parking: '停车与沙丘步行', tractor: '季节观光车',
    faq: [
      ['不租车最适合走哪条？', '搭火车到约灵，从车站步行走人文线。在 Rejseplanen 查好去程和返程。若要无车走滨海或乡野线，出发前逐段核对接驳。'],
      ['天气变差怎么调整？', '可以改去约灵当天开放的博物馆，或确认 Action House 的室内活动时段。风浪大时先取消码头或海滩停留。'],
      ['能和灯塔安排在同一天吗？', '可以，从其中一条路线选一至两站即可。单独预留从 Rubjergvej 停车点走沙地到灯塔的时间。如果计划乘季节观光车，先核实当日班次。'],
      ['可以按图上的线导航吗？', '这是示意图。请以每个点位攻略里的入口指引为准。滨海线三个入口之间走公路，到场后遵守现场标识。'],
    ],
    routes: {
      heritage: { name: '人文线', plan: '约灵市中心 · 2.5–3.5 小时 · 从火车站步行', stops: [
        '从车站走约 5–10 分钟。选一档展览看 45–60 分钟，先查开放时间和门票再定出发时间。',
        '步行约 5–10 分钟。预留 45–60 分钟，查清历史博物馆约灵馆址的开放及票务安排。',
        '步行约 5–10 分钟。留 15–25 分钟看砖墙和教堂墓园。想进教堂，先查堂区的开放安排。',
      ], tip: '当天哪家博物馆先开门就先去哪家，另留喝咖啡和走回车站的时间。' },
      nature: { name: '生态线', plan: '乌格比至特韦斯泰兹湖群 · 3–4 小时 · 自驾加短步行', stops: [
        '上午到有标识的林区入口，沿标记步道走 45–60 分钟。出发前用自然管理局地图选停车点。',
        '开车约 10–20 分钟到村里的海滩入口。留 20–30 分钟看沙丘通道和海岸，留意海滩交通及下水告示。',
        '开车约 10–15 分钟到有标识的湖区入口。预留 45–60 分钟，步道湿滑时可缩短至第一个湖。',
      ], tip: '把主要步行留给林区，大风时缩短海边一站。出发前查看管理方的步道通知。' },
      coast: { name: '滨海线', plan: '托恩比经希茨海尔斯至 Kjul · 2.5–3.5 小时 · 自驾加短步行', stops: [
        '从有标识的入口到海边，沿一段沙滩走 25–40 分钟。允许车辆通行的路段留意来车。',
        '开车约 10–20 分钟到希茨海尔斯，再沿海滨步道步行前往，留 20–30 分钟。与港口设施保持距离。',
        '开车约 10–20 分钟到 Peter Hermansensvej 一侧的公共入口。留 30–45 分钟散步，回望港口。',
      ], tip: '用各自的公路入口衔接，途中可在希茨海尔斯休息。各海滩分别看现场标识和封闭安排。' },
      family: { name: '亲子线', plan: '洛肯 · 3–4 小时 · 最后一站可步行或开车', stops: [
        '在 Søndergade 的露天微缩镇留 30–45 分钟，免费入场，出发前查开放时间。冬季大部分模型会盖起来。模型工坊另有地址和开放时段。',
        '步行约 15–25 分钟到海滨。留 20–30 分钟从岸上看海，风浪大时跳过外露码头。',
        '从海滨步行约 20–30 分钟，或开车约 5–10 分钟。选一项活动安排 60–90 分钟，直接向运营方查价格、年龄要求及空位。',
      ], tip: '需要固定时段时先订室内活动，另外预留吃饭时间。天气转差可直接前往室内场馆。' },
      rural: { name: '乡野线', plan: '辛达尔至莫斯比约 · 2.5–3.5 小时 · 自驾', stops: [
        '先到 Astrupvej 的老教堂，留 15–25 分钟看外部。若想入内，先查堂区开放及礼拜时间。',
        '开车约 5–10 分钟到 Møllebakken，留 15–25 分钟看风车外部。室内开放可向当地游客咨询点查询。',
        '开车约 10–20 分钟到莫斯比约，留 60–90 分钟看农地景观与当天可进的展区。出发前查馆舍开放安排。',
      ], tip: '想进馆就按莫斯比约的开放时间倒排。穿适合不平路面的鞋，并留出休息与返程时间。' },
    },
  },
};
