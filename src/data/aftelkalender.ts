// Quotes voor de aftelkalender (15 december 2026 t/m 6 januari 2027).
// Eén quote per dag, op volgorde. `feest` geeft een speciaal effect op die dag.

export type Feest = 'kerst' | 'oud' | 'nieuw' | 'weerzien';

export interface DagQuote {
  datum: string; // YYYY-MM-DD (Nederlandse tijd)
  tekst: string;
  bijschrift?: string;
  feest?: Feest;
}

export const START = '2026-12-15';
export const EIND = '2027-01-06';

export const quotes: DagQuote[] = [
  {
    datum: '2026-12-15',
    bijschrift:
      'Surprise! Misschien verras ik je op sommige dagen ook nog wel met een foto die ik tijdens de vakantie heb gemaakt. En dit is de primeur en meteen een testje of het werkt 🥳',
    tekst:
      "Dag één. Jouw collega's zien je vandaag gewoon. Ik hoop dat ze beseffen wat voor geluk ze hebben. Ik ga 23 uur rawdoggend naar een schermpje staren met maar één gedachte. Welke zeg ik lekker niet.",
  },
  {
    datum: '2026-12-16',
    bijschrift:
      'Party like its 1999 🥳🥳 Fijne dag vandaag! ❤️😍😘😘',
    tekst:
      'Ik hang nu ergens boven de wolken, tussen twee tijdzones in. Precies op de plek waar ik jou het slechtst kan bereiken en het meest aan je denk.',
  },
  {
    datum: '2026-12-17',
    bijschrift:
      'Deze wonderlijke Chinese hapjes ingeslagen voor de eerste bonte avond! 🫣😅 Kippenvoetjes, gedroogde inktvis en iets waarvan ik niet weet wat het is🤢🥳',
    tekst:
      'Geland. Ik loop hier tien uur op je voor, dus ik heb jouw dag al gezien: hij wordt best prima. Iets minder leuk dan mét mij, maar best prima.',
  },
  {
    datum: '2026-12-18',
    bijschrift:
      'Ho Ho Ho! 🎅 Selfie met de kerstman bij 24 graden ☀️ en jij gaat bijna naar de sneeuw! Dinsdag zelfs een zonnige dag in Saalbach zag ik?! ❤️🥳',
    tekst:
      'Vrijdagochtend, padeltraining. Vandaag mag je ongestraft elke bal keihard in het net smashen en er net zo hard achteraan vloeken. Ik ben er toch niet. Het afleren begint weer als ik terug ben. Geniet ervan: dit is de enige vrijdag waarop je gegarandeerd ongeslagen blijft.',
  },
  {
    datum: '2026-12-19',
    bijschrift:
      'Hi allerliefste 🥰 Als je dit leest heb ik bij 25 graden ☀️een strandwandelingetje gemaakt en ben jij onderweg naar de sneeuw ❄️ 🏂 Ik wens je een hele goede reis en een fijne vakantie!❤️😘 doe een dansje voor de cam dan kijk ik! ❤️🥰',
    tekst:
      'Zaterdag, eerste dag op de piste. Jij in je geliefde Saalbach, ik aan de andere kant van de wereld. Jij in de sneeuw, ik in de zon. Precies tegenovergesteld, en toch missen we hetzelfde. Ik mis je, gewoon.',
  },
  {
    datum: '2026-12-20',
    bijschrift:
      'Ik heb vandaag kangoeroes eten gegeven en hier is het bewijs 😁 En daarna net iets te pittig gegeten bij de Indiër.. het risico van iets willen nemen wat je niet kent 😩🥵 Pluk ik op wc morgen waarschijnlijk de vruchten van! 😭😂 Fijne smakelijke update 🫣 heb je genoten van je eerste afdalingen vandaag? 🥳🎿',
    tekst:
      'Vandaag een Tasmaanse duivel gezien. Klein maar een enorme mond en als er iets tegenzit krijst hij zo hysterisch dat het halve bos mee moet luisteren. Ik moest meteen aan jou denken. Dont ask why 🫣😂 Bij de après-ski ofzo.🤣',
  },
  {
    datum: '2026-12-21',
    bijschrift:
      'Hoppa! Deze twee hebben een wandeling gemaakt naar watervallen en onderweg konden we dippen in het water 💦 🥳 Hup, stiekem in onze onderbroekies gaan met die banaan 🫣🙂',
    tekst:
      'Maandag. Kleine vraag: hoe vaak heb je al op je billen gezeten? Eerlijk zijn. Ik zie het straks toch aan de blauwe plekken. En aan hoe je gaat zitten.',
  },
  {
    datum: '2026-12-22',
    bijschrift:
      'Vandaag een hele lange dag in touw geweest! Mooiste plekje met een bijzondere naam: Suïcide beach 😵‍💫 Spelen in de golven 🌊',
    tekst:
      'Hier is het zomer en de dagen duren eindeloos. Jij staat tussen de sneeuw en de bergen. Allebei op een prachtige plek, en toch zou ik het zo inruilen voor één grijze dinsdag naast jou.',
  },
  {
    datum: '2026-12-23',
    bijschrift:
      'Vandaag gewandeld naar Wineglass Bay 🍷 Zo te zien begint mijn koekjesdieet zijn vruchten af te werpen! 🍪💪😂 Eigenlijk te warm maar gelukkig in de schaduw en niet al te zwaar en lang.. Weer een dag voorbij en dichter bij de 6e 🫰',
    tekst:
      'Jij zit nu vast in een gondel met zes vreemden in skipak, allemaal net te dichtbij. Ik zit in de auto, ingeklemd tussen mijn koffers. We hebben allebei het verkeerde gezelschap.',
  },
  {
    datum: '2026-12-24',
    bijschrift:
      'Vandaag is de hele kudde met veel commotie 2 uur zuidelijker verplaatst 🚐 Een hele operatie (😵‍💫) en vanmiddag geen plannen dus de reisleider (in grijze trui) neemt het er even van 😴',
    feest: 'kerst',
    tekst:
      'Kerstavond. Bij jou sneeuw, berghutten en waarschijnlijk één glühwein te veel. Bij mij 25 graden. Klinkt allebei goed, maar het voelt niet helemaal compleet. Steek een kaarsje aan en doe alsof ik naast je zit. Ik doe hetzelfde, maar dan met zonnebrand.',
  },
  {
    datum: '2026-12-25',
    bijschrift: 'Ik wens je een hele fijne kerst in de sneeuw, liefste 🥰 ❤️',
    feest: 'kerst',
    tekst:
      'Vrolijk kerstfeest, daar in de sneeuw! Je cadeau is onderweg, alleen een beetje vertraagd. Vanaf woensdag 6 januari kun je hem afhalen bij je favoriete pakketpunt in Uddel. Niet retourneren, geen bon.',
  },
  {
    datum: '2026-12-26',
    bijschrift:
      'Kijk mij shinen in de botanische tuin🌞met het (zielige) boompje dat mijn naam draagt. Toch trots 🥹',
    feest: 'kerst',
    tekst:
      'Tweede kerstdag. Jij staat vanavond vast weer op een tafel in een après-skihut mee te brüllen met liedjes waarvan je de tekst niet kent. Ik zie het voor me en ik mis het nu al. Goed nieuws: we zijn precies halverwege.',
  },
  {
    datum: '2026-12-27',
    bijschrift:
      'Salamanca Market met een nieuwe smaakbeleving: Burrito Wallaby 😅 Vlees uit eigen tuin 🫣 Vandaag ben je onderweg naar huis.. nu ik nog 😏😘',
    tekst:
      'Soms zie ik iets moois en draai ik me om om het jou te laten zien. Dan sta je er niet. Ik bewaar ze allemaal, die momenten. Je krijgt ze straks in één keer.',
  },
  {
    datum: '2026-12-28',
    bijschrift:
      'Geen nieuwe foto gemaakt die je nog niet hebt gekregen dus een oudje maar wel eentje waarbij ik mijn element ben 🥰😋😂 Als je dit leest heb je je eigen bed weer gevonden 🤤 Goed geslapen? 😘',
    tekst:
      'Stiekem hoop ik dat jij mij nét iets meer mist dan ik jou. Puur zodat ik dat straks kan inwrijven. Ik vrees alleen dat het gelijkspel wordt.',
  },
  {
    datum: '2026-12-29',
    bijschrift:
      'Vandaag Bruny island! Eerst nog een beetje bewolkt maar later op de dag een zonnetje op de boot 🛥️ ☀️ Hoe is het in Harderwijk? 🫣😘',
    tekst:
      'Weer een hele dag onderweg. Uren in de auto, eindeloze bochten, één playlist. Ik heb de hele rit bedacht wat ik als eerste tegen je ga zeggen. Het is nog niet goed genoeg. Gelukkig heb ik nog acht dagen.',
  },
  {
    datum: '2026-12-30',
    bijschrift: 'Naar de laatste stop van deze vakantie! Het aftellen is nu écht begonnen 🥳',
    tekst:
      'Er zit nu bijna 17.000 kilometer tussen ons. Ik heb het uitgerekend: als ik nu ga lopen, ben ik er ergens in 2028. Ik neem toch maar het vliegtuig.',
  },
  {
    datum: '2026-12-31',
    bijschrift: 'Oudejaarsdag! Geen thema foto vandaag want de oliebollen worden pas morgen gebakken en we komen net terug van een bezoekje aan m’n broertje z’n huis.. Ik kijk terug op het jaar en denk dan alleen maar aan dingen die aan jou gerelateerd zijn.. 🥰 Wat een bijzonder jaar ❤️ Heeel veel plezier op deze laatste dag van het jaar! 🥳',
    feest: 'oud',
    tekst:
      'Oudejaarsdag! Om twee uur ’s middags jouw tijd knalt hier het nieuwe jaar al. Dan proost ik op jou, en op 2027. Ik heb het gevoel dat de tijd ons dit jaar wat meer van zijn plannen gaat laten zien. Ik ben benieuwd. Jij toch ook?',
  },
  {
    datum: '2027-01-01',
    bijschrift: '2027 is aan! 🎆 En hoe het ook allemaal zal gaan: ik geniet intens van je en je doet er echt zoveel toe voor mij. 😍 ik hoop dat we het ook in 2027 weer geweldig gaan hebben samen. Dat we weer veel zullen lachen, gek doen, knijpen, rebelleren, verliefd zijn, serieuze gesprekken voeren, zoenen, en nog meer zoenen 😋.. alles met jou 🫠🥰\n\nIk wens je echt een geweldig 2027 toe🥰❤️🎆',
    feest: 'nieuw',
    tekst:
      'Gelukkig nieuwjaar. Ik was tien uur eerder in 2027 dan jij, en mijn eerste wens ging over jou. Ik vertel hem niet, anders komt hij niet uit. Woensdag kom ik hem in het echt brengen.',
  },
  {
    datum: '2027-01-02',
    bijschrift: 'De dag van de nieuwjaarsduik! 💦🥳 Wat afzien hier zeg! 🫣',
    tekst:
      'Statusupdate uit het verre zuiden: bruiner, uitgerust, ietsje ronder. Dat uitgeruste gaat over zodra ik terug ben. We hebben een hoop bila’s in te plannen om alle verloren tijd in te halen.',
  },
  {
    datum: '2027-01-03',
    bijschrift: 'Hoogtepuntje én laatste activiteit vandaag! 🥳 Wandelingetje gemaakt en op 4 verschillende plekken even dippen in het bergmeer 😋 En jij wil natuurlijk bewijs, nou hier is het bewijs! Tot woensdag! ❤️🥰',
    tekst:
      'Laatste dagen hier. Ik merk dat ik in mijn hoofd al aan het inpakken ben. Niet omdat het hier niet mooi is, maar omdat het daar leuker is. Daar ben jij.',
  },
  {
    datum: '2027-01-04',
    tekst:
      'Koffers dicht. Vanaf nu brengt elke kilometer me een stukje dichter bij jou. Bijna 17.000 te gaan, en ik tel ze allemaal.',
  },
  {
    datum: '2027-01-05',
    tekst:
      'Nog één nacht slapen. Ik waarschijnlijk niet, door de jetlag. Jij hopelijk ook niet, om heel andere redenen. Je krijgt me morgen in de onbewerkte versie: gebroken, wazig, maar blij en enthousiast. Vind me toch maar leuk.',
  },
  {
    datum: '2027-01-06',
    feest: 'weerzien',
    tekst:
      'Vandaag. Geen quote, geen afstand, geen tijdsverschil. Gewoon ik, in het echt. Je mag stoppen met aftellen. En ja, ik heb jou ook gemist.',
  },
];

// Wat je te zien krijgt als je aan een deur trekt die nog dicht moet blijven.
export const plaagjes = [
  'Nieuwsgierig aagje.',
  'Nee. Geduld is ook een deugd.',
  'Stiekem gluren is valsspelen.',
  'Haha. Nee.',
  'Jij wil ook altijd alles meteen, hè?',
  'Deze deur zit op slot. Net als mijn geheimen.',
  'Netjes wachten. Ik doe het ook.',
  'Probeer het morgen nog eens. Of overmorgen. Of…',
];
