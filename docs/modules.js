const chapters=[
 [
  "mining",
  [
   "Bergbau",
   "Vom Stollen zum Erzlager",
   "Plane für jede Abbaustelle einen Weg zum ersten Lager. Von dort aus kann die Aufbereitung Material entnehmen, während du im Stollen weiterarbeitest.",
   "Verfolge eine einzelne Erzlieferung. Kommt sie im Lager an, aber nicht am Brecher, liegt der Engpass auf dem zweiten Teil der Strecke."
  ],
  [
   "Mining",
   "From the mine to ore storage",
   "Plan a route from each mining area to a first stockpile. Processing can draw from it while you keep working underground.",
   "Follow one delivery. If it reaches storage but never arrives at the crusher, check the second leg of the route."
  ]
 ],
 [
  "processing",
  [
   "Aufbereitung",
   "Erz für den Ofen vorbereiten",
   "Der Backenbrecher zerkleinert das Erz. Plane neben der Versorgung mit Rohmaterial auch genügend Platz für den Abtransport des gebrochenen Materials ein.",
   "Prüfe zuerst den Ausgang. Wenn das nächste Lager voll ist, hilft ein zweiter Brecher nicht weiter."
  ],
  [
   "Processing",
   "Prepare ore for the furnace",
   "A jaw crusher breaks down the ore. Leave room both for incoming raw material and for removing the crushed output.",
   "Check the output first. Adding a second crusher will not help if the next storage unit is full."
  ]
 ],
 [
  "thermal",
  [
   "Wärme",
   "Zwei Kreisläufe, ein Wärmetauscher",
   "Ein Wärmetauscher überträgt Energie zwischen zwei getrennten Kreisläufen. Die Flüssigkeiten bleiben auf ihrer jeweiligen Seite. Vergleiche Ein- und Austrittstemperatur auf beiden Seiten.",
   "Bleibt die kalte Seite kalt? Prüfe, ob beide Kreise durchströmt werden und ob die Anschlüsse für Ein- und Ausgang stimmen."
  ],
  [
   "Heat",
   "Two circuits, one heat exchanger",
   "A heat exchanger moves energy between two separate circuits. The fluids stay on their respective sides. Compare inlet and outlet temperatures on both sides.",
   "If the cold side stays cold, check that fluid flows through both circuits and that the inlet and outlet connections are correct."
  ]
 ],
 [
  "fluids",
  [
   "Rohrleitungen",
   "Ventile und Durchfluss",
   "Ein Absperrventil trennt einen Leitungsabschnitt vom restlichen Netz. Am Mischventil kommen warme und kalte Flüssigkeit zusammen, um die Zieltemperatur zu erreichen.",
   "Bei blockiertem Durchfluss die Strecke vom Tank bis zum Verbraucher prüfen. Im internen Stand 0.34.9 kannst du beim Schleichen mit dem Schraubenschlüssel per Rechtsklick Rohrseiten öffnen oder sperren."
  ],
  [
   "Pipes",
   "Valves and flow",
   "A shutoff valve isolates part of a pipe network. A mixing valve combines hot and cold fluid to reach a target temperature.",
   "Trace a blockage from the tank to the consumer. In internal build 0.34.9, sneak and right-click with the wrench to open or block individual pipe connections."
  ]
 ],
 [
  "metallurgy",
  [
   "Metallurgie",
   "Koks, Heißwind und Roheisen",
   "Die Kokerei liefert Koks, der Winderhitzer erwärmt die Luft für den Hochofen. Erz, Koks und Heißwind müssen zusammenkommen, bevor du Roheisen weiterverarbeiten kannst.",
   "Ist genug Erz vorhanden, prüfe als Nächstes Koks und Heißwind. Plane für den Abstich einen freien Weg zur Weiterverarbeitung ein."
  ],
  [
   "Metallurgy",
   "Coke, hot blast and iron",
   "The coke oven supplies coke. The hot blast stove heats air for the blast furnace. Ore, coke and hot air come together to produce iron for further processing.",
   "If ore is plentiful, check coke and the hot air supply next. Leave a clear route from the tapping point to the next stage."
  ]
 ],
 [
  "logistics",
  [
   "Logistik",
   "Was tun, wenn das Band steht?",
   "Ein Zwischenlager gleicht kurze Pausen zwischen zwei Maschinen aus. Produziert die erste Maschine dauerhaft schneller als die zweite, wird auch ein großes Lager irgendwann voll.",
   "Beginne am Ziel und gehe rückwärts. Schaffe Platz im Lager und beobachte, welcher Abschnitt zuerst wieder anläuft. So grenzt du den Stau ein."
  ],
  [
   "Logistics",
   "Why has the conveyor stopped?",
   "A buffer absorbs short pauses between machines. If the first machine consistently outpaces the second, even a large buffer eventually fills up.",
   "Start at the destination and work backwards. Free some storage space and watch which section starts moving first to locate the bottleneck."
  ]
 ],
 [
  "core",
  [
   "Kernsystem",
   "Wann ist eine Anlage formiert?",
   "Ein Multiblock besteht aus vielen Bauteilen. IR Core verwaltet ihren gemeinsamen Formierungszustand. Erst wenn die Struktur erkannt wird, kannst du sinnvoll nach Betriebsfehlern suchen.",
   "Prüfe bei einer unvollständigen Anlage zuerst den gemeldeten Block und seine Ausrichtung. Kontrolliere danach die Anschlüsse."
  ],
  [
   "Core",
   "When is a machine formed?",
   "IR Core tracks whether a collection of blocks forms a complete machine. Verify the structure before investigating operating faults.",
   "Check the indicated block and its orientation first. Then inspect the ports."
  ]
 ],
 [
  "guide",
  [
   "Handbuch",
   "Einen Bauplan lesen",
   "Das Handbuch verbindet Beschreibungen mit Bauplänen. Die räumliche Vorschau hilft dir, einzelne Schichten einer großen Maschine an der richtigen Stelle aufzubauen.",
   "Lege die Bedienseite fest, bevor du das Fundament setzt. Halte die Seite für Rohranschlüsse frei."
  ],
  [
   "Guide",
   "Read a blueprint",
   "The guide pairs instructions with build plans. A hologram helps you place the layers of a large machine in the right positions.",
   "Choose the operating side before laying the foundation. Leave clearance for pipe connections."
  ]
 ],
 [
  "recipes",
  [
   "Rezepte",
   "Von der Zutat zum Produkt",
   "In der Rezeptansicht kannst du ein Zielprodukt nachschlagen und die Zutaten prüfen. Arbeite dich vom fertigen Bauteil rückwärts bis zu den Rohstoffen vor.",
   "Fehlt eine Zutat, suche nach ihrem eigenen Rezept. Prüfe auch, an welcher Werkbank du arbeiten musst."
  ],
  [
   "Recipes",
   "From ingredient to product",
   "Look up the finished part in the recipe browser and inspect the ingredients. Trace the chain backwards until you reach raw materials.",
   "If you lack an ingredient, look up its recipe and check which workbench it needs."
  ]
 ],
 [
  "inventory",
  [
   "Inventar",
   "Einzelne Teile verschieben",
   "Die Inventarsteuerung ergänzt das Verschieben von Stapeln. Bei aktivierter Mausradfunktion kannst du einzelne Gegenstände zwischen einem Behälter und deinem Inventar bewegen.",
   "Teste das Mausrad über einem belegten Feld außerhalb des Kreativmodus. Über der Rezeptanzeige wird die Eingabe abgefangen."
  ],
  [
   "Inventory",
   "Move one item at a time",
   "Inventory controls extend stack handling. With wheel transfer enabled, move individual items between a container and your inventory.",
   "Try the wheel over an occupied slot outside creative mode. The recipe panel intercepts scrolling over its own area."
  ]
 ],
 [
  "survival",
  [
   "Überleben",
   "Eine Schicht vorbereiten",
   "Wasser, Energie und Ernährung bestimmen, wie gut du auf einen längeren Einsatz vorbereitet bist. Das Modul unterscheidet pflanzliche Nahrung, Getreide und Eiweiß.",
   "Prüfe vor einem langen Weg die Wasserversorgung. Packe verschiedene Nahrungsmittel ein und plane den Rückweg mit ein."
  ],
  [
   "Survival",
   "Prepare for a shift",
   "Water, energy and nutrition affect your readiness for an expedition. The module tracks plant foods, grain and protein separately.",
   "Check your water supply before a long trip. Pack several kinds of food and allow for the return journey."
  ]
 ],
 [
  "tools",
  [
   "Werkzeuge",
   "Ein Zahnrad herstellen",
   "An der Werkzeugbank entsteht aus einer Eisenplatte zunächst ein Rohling. Mit der Blechschere bereitest du ihn vor, mit der Metallfeile entsteht das Eisenzahnrad.",
   "Achte beim zweiten Schritt darauf, den Zahnradrohling anstelle einer weiteren Platte einzulegen."
  ],
  [
   "Tools",
   "Make a gear",
   "At the tool bench, cut an iron plate into a gear blank with sheet metal shears. Finish the blank with a metal file to make an iron gear.",
   "For the second operation, place the gear blank on the bench instead of another plate."
  ]
 ],
 [
  "worldgen",
  [
   "Weltgenerierung",
   "Das Gelände vor dem Start wählen",
   "Die Weltvorgaben bestimmen die Landschaft bei der Erzeugung. Neben Industrial Reality gibt es die Variante Industrie – Hochland.",
   "Vergleiche die Vorgaben in getrennten Testwelten mit demselben Startwert. So siehst du, wie sich das Gelände für Schienen und Fabriken eignet."
  ],
  [
   "World generation",
   "Choose the terrain",
   "World presets shape newly generated terrain. Alongside Industrial Reality, the project includes a highland preset.",
   "Compare the presets in separate worlds with the same seed. Look at how much level terrain you have for rail and factory layouts."
  ]
 ],
 [
  "nature",
  [
   "Natur",
   "Wälder und Regionen erkunden",
   "IR Nature kümmert sich um regionale Vegetation und Wälder. Beim Erkunden lohnt sich ein Blick auf die Grenzen zwischen offenen Flächen und dichtem Bewuchs.",
   "Markiere einen Zugang zum Wald und eine freie Baufläche getrennt. So bleibt der Weg für spätere Transporte übersichtlich."
  ],
  [
   "Nature",
   "Explore forests and regions",
   "IR Nature handles regional vegetation and forests. Look for boundaries between open ground and dense tree cover when scouting.",
   "Mark forest access and the building site separately to keep a clear route for later deliveries."
  ]
 ],
 [
  "resources",
  [
   "Rohstoffe",
   "Lagerstätten eingrenzen",
   "Das Rohstoffsystem verbindet Geologie, Erkundung und Bohrungen. Ein einzelner Fund zeigt dir einen Punkt, mehrere Proben helfen dir, das Vorkommen einzugrenzen.",
   "Notiere Position und Tiefe jeder Probe. Vergleiche benachbarte Bohrungen, bevor du einen Schacht anlegst."
  ],
  [
   "Resources",
   "Trace a deposit",
   "The resource system connects geology, prospecting and drilling. One find marks a point. Multiple samples help establish the extent of the deposit.",
   "Record the location and depth of every sample. Compare nearby boreholes before sinking a shaft."
  ]
 ],
 [
  "structures",
  [
   "Bauwerke",
   "Industriespuren entdecken",
   "Bei der Erkundung triffst du auf verlassene Industrieanlagen. Die Bauwerke geben dir Orientierung und Anhaltspunkte für die Suche nach Fundstücken.",
   "Setze am Eingang einen Wegpunkt. Markiere später getrennt, welche Gebäudeteile du schon durchsucht hast."
  ],
  [
   "Structures",
   "Find industrial sites",
   "Abandoned industrial sites provide landmarks and places to look for artefacts while exploring.",
   "Mark the entrance with a waypoint. Keep a separate record of which sections you have explored."
  ]
 ],
 [
  "loot",
  [
   "Fundstücke",
   "Ein Fundarchiv anlegen",
   "Tagebücher, Proben, Zeichnungen und andere Fundstücke erzählen etwas über den Ort, an dem du sie findest. Ähnliche Stücke können aus verschiedenen Anlagen stammen.",
   "Sortiere zuerst nach Fundort und danach nach Typ. So erkennst du, welche Stücke einer Anlage noch fehlen."
  ],
  [
   "Loot",
   "Build an archive",
   "Diaries, samples, drawings and other finds tell you about the site where you found them. Similar objects can come from different facilities.",
   "Sort by site first and by type second to see what is missing from each collection."
  ]
 ],
 [
  "chunks",
  [
   "Karte und Gebiete",
   "Wege und Flächen markieren",
   "Die Karte zeigt die Welt in einem Raster. Wegpunkte markieren Ziele, während das Beanspruchen einer Fläche die Nutzung eines Gebiets betrifft.",
   "Für einen Treffpunkt reicht ein Wegpunkt. Prüfe vor dem Beanspruchen, wo die Grenzen der geplanten Fabrik verlaufen."
  ],
  [
   "Map and claims",
   "Mark routes and areas",
   "The map divides the world into a grid. Waypoints identify destinations, while claiming an area concerns how land is used.",
   "Use a waypoint for a meeting place. Check the planned factory boundary before claiming land."
  ]
 ],
 [
  "construction",
  [
   "Bauwesen",
   "Fundamente und Stahlrahmen",
   "Vor dem Aufbau einer Anlage brauchst du Platz für Fundament, Tragwerk und Zugänge. Bauvorlagen geben die Anordnung der benötigten Teile vor.",
   "Plane einen freien Wartungsgang entlang der Anschlüsse ein. Prüfe vor der Montage die Ausrichtung der Vorlage."
  ],
  [
   "Construction",
   "Foundations and frames",
   "Allow room for foundations, framing and access before assembling machinery. Construction templates show where the parts belong.",
   "Reserve an access aisle along the ports. Check the orientation of the template before assembly."
  ]
 ],
 [
  "mechanics",
  [
   "Mechanik",
   "Kraft vom Wasserrad übertragen",
   "Ein mechanisches Netz verbindet Antrieb und Verbraucher. Für die Fehlersuche ist wichtig, an welcher Stelle die Bewegung nicht mehr übertragen wird.",
   "Beginne am Wasserrad und folge der Kraftübertragung bis zum Verbraucher. Prüfe jeden Übergang einzeln."
  ],
  [
   "Mechanics",
   "Transmit power from a waterwheel",
   "A mechanical network connects a drive to its consumers. When a machine stops, find where motion stops being transmitted.",
   "Start at the waterwheel and follow the drive to the consumer. Check each connection in turn."
  ]
 ],
 [
  "storage",
  [
   "Lagertechnik",
   "Das Silo als Puffer",
   "Ein Silo sammelt Schüttgut zwischen Produktion und Verbrauch. Ein voller Speicher kann die Zufuhr stoppen, ein leerer Speicher lässt die nächste Anlage warten.",
   "Vergleiche den Bestand zu zwei Zeitpunkten bei laufender Anlage. Ein sinkender Füllstand zeigt, dass mehr abgeholt als nachgeliefert wird."
  ],
  [
   "Storage",
   "Use a silo as a buffer",
   "A silo holds bulk material between production and consumption. A full silo can block deliveries, while an empty one starves the next stage.",
   "Check the stock level twice while the line runs. A falling level means that removal exceeds supply."
  ]
 ],
 [
  "teams",
  [
   "Firmen und Teams",
   "Aufgaben im Team verteilen",
   "Über das Firmensystem organisierst du Mitglieder und Rollen. Damit lässt sich festlegen, wer welche Aufgaben im Betrieb übernimmt.",
   "Wenn eine Aktion fehlt, vergleiche zuerst die Firmenzugehörigkeit und die Rolle der beteiligten Spieler."
  ],
  [
   "Companies and teams",
   "Assign responsibilities",
   "The company system organises members and roles. Use it to decide who handles each part of the operation.",
   "If an action is missing, compare company membership and roles for the players involved."
  ]
 ],
 [
  "quests",
  [
   "Aufgaben",
   "Ein Auftragsziel prüfen",
   "Das Aufgabenbuch führt dich durch Ziele und Teilschritte. Entscheidend ist die genaue Bedingung, die für den Abschluss verlangt wird.",
   "Vergleiche Gegenstand, Menge und verlangte Handlung mit dem Auftrag. Halte bei einer Abweichung den Namen der Aufgabe fest."
  ],
  [
   "Quests",
   "Check an objective",
   "The quest book presents objectives and individual steps. The precise completion condition determines whether a step counts.",
   "Compare the item, quantity and required action with the quest. Record the quest name if progress stalls."
  ]
 ],
 [
  "research",
  [
   "Forschung",
   "Voraussetzungen verstehen",
   "An der Forschungswerkbank zeigt die Forschungskarte Kosten, Dauer, Voraussetzungen und Ergebnis. Die Feldnotizen dienen dazu, Beobachtungen zu dokumentieren.",
   "Beginne bei einem gesperrten Eintrag mit den Voraussetzungen. Prüfe dann, ob die benötigten Unterlagen vorliegen."
  ],
  [
   "Research",
   "Understand prerequisites",
   "At the research bench, the research card lists cost, duration, prerequisites and results. Field notes document observations.",
   "For a locked entry, start with the prerequisites. Then check whether you have the required documents."
  ]
 ],
 [
  "achievements",
  [
   "Fortschritte",
   "Offene Meilensteine finden",
   "Die Fortschrittsübersicht unterscheidet offene und abgeschlossene Einträge. Die Suche hilft, einen einzelnen Meilenstein zwischen vielen Zielen wiederzufinden.",
   "Wechsle bei einer erfolglosen Suche auf Alle. So findest du auch Einträge, die schon abgeschlossen sind."
  ],
  [
   "Achievements",
   "Find unfinished milestones",
   "The achievement board distinguishes open and completed entries. Search helps locate a milestone among many objectives.",
   "If a search comes up empty, switch to All to include completed entries."
  ]
 ],
 [
  "administration",
  [
   "Verwaltung",
   "Änderungen nachvollziehen",
   "Die Verwaltungsoberfläche bündelt Einstellungen und ein Protokoll für berechtigte Personen. Bei wichtigen Aktionen gibt es eine Bestätigungsstufe.",
   "Prüfe vor dem Bestätigen Ziel und Aktion. Gib in öffentlichen Fehlerberichten keine personenbezogenen Protokolle weiter."
  ],
  [
   "Administration",
   "Trace changes",
   "The administration screen brings together settings and an audit log for authorised users. Important actions include a confirmation step.",
   "Verify the target and action before confirming. Keep personal audit records out of public bug reports."
  ]
 ],
 [
  "insight",
  [
   "Maschinenanzeige",
   "Messwerte im Blick behalten",
   "IR Insight blendet Informationen zum betrachteten Objekt ein. Du kannst zwischen kompakter Ansicht, Details und ausgeschalteter Anzeige wechseln.",
   "Wenn eine Anzeige fehlt, prüfe zuerst den Anzeigemodus und danach die Position der Einblendung."
  ],
  [
   "Machine overlay",
   "Read operating data",
   "IR Insight displays information about the object you are looking at. Switch between compact, detailed and hidden views.",
   "If the overlay is missing, check its display mode and then its screen position."
  ]
 ],
 [
  "visuals",
  [
   "Oberflächen",
   "Anzeigen und Bedienelemente",
   "IR Visuals gestaltet Bildschirme, Dokumente und Statusanzeigen. Die gemeinsame Gestaltung macht Hinweise und Messwerte zwischen Maschinen wiedererkennbar.",
   "Wenn sich Texte überlagern, notiere Bildschirmauflösung, Sprache und GUI-Skalierung. Ein Bild des ganzen Fensters erleichtert die Zuordnung."
  ],
  [
   "Interface",
   "Displays and controls",
   "IR Visuals provides screens, documents and status displays. Shared visual cues help you recognise messages and readings across machines.",
   "If text overlaps, note the resolution, language and GUI scale. Include the whole window in a screenshot."
  ]
 ],
 [
  "earlywindow",
  [
   "Startfenster",
   "Die frühe Ladephase",
   "IR Early Window zeigt die Startansicht noch vor dem Hauptmenü. Die Anzeige gehört zum Ladevorgang und enthält keine Messwerte aus deiner Spielwelt.",
   "Bei einem Startproblem notiere die letzte sichtbare Meldung und ob das Hauptmenü schon erschienen ist."
  ],
  [
   "Startup window",
   "Early loading",
   "IR Early Window displays the loading screen before the main menu. Its instruments belong to the startup display and do not measure your world.",
   "For a startup issue, record the last visible message and whether the main menu appeared."
  ]
 ],
 [
  "diagnostics",
  [
   "Diagnose",
   "Messläufe vergleichen",
   "Das optionale Entwicklungsmodul prüft Maschinen und Rohrnetze unter definierten Bedingungen. Berichte helfen dem Team, zwei Testläufe zu vergleichen.",
   "Vergleiche nur Läufe mit gleichem Aufbau, gleicher Last und gleicher Dauer. Trenne dabei Bildrate und Servertickzeit."
  ],
  [
   "Diagnostics",
   "Compare test runs",
   "This optional development module tests machines and pipe networks under defined conditions. Reports help the team compare two runs.",
   "Compare runs with the same layout, load and duration. Keep client frame rate separate from server tick time."
  ]
 ]
];
