// Quotes voor de aftelkalender (15 december 2026 t/m 6 januari 2027).
// Eén quote per dag, op volgorde. `feest` geeft een speciaal effect op die dag.

export type Feest = 'kerst' | 'oud' | 'nieuw' | 'weerzien';

export interface DagQuote {
  datum: string; // YYYY-MM-DD (Nederlandse tijd)
  tekst: string;
  feest?: Feest;
}

export const START = '2026-12-15';
export const EIND = '2027-01-06';

export const quotes: DagQuote[] = [
  {
    datum: '2026-12-15',
    tekst:
      'Dag één. Ik zit nog niet eens in het vliegtuig en jij bent al aan het aftellen. Ik zeg niks. (Ik zeg alles.)',
  },
  {
    datum: '2026-12-16',
    tekst:
      'Ik hang nu ergens boven de wolken, tussen twee tijdzones in. Precies op de plek waar ik jou het slechtst kan bereiken en het meest aan je denk.',
  },
  {
    datum: '2026-12-17',
    tekst:
      'Geland. Ik loop hier tien uur op je voor, dus ik heb jouw dag al gezien: hij wordt prima. Iets minder leuk dan mét mij, maar prima.',
  },
  {
    datum: '2026-12-18',
    tekst:
      'Vrijdag. Normaal sta ik nu bij je bureau met een verhaal dat net iets te lang duurt. Geniet van de stilte. Ik weet dat je hem stiekem haat.',
  },
  {
    datum: '2026-12-19',
    tekst:
      'Het is weekend, dus eigenlijk zouden we elkaar nu ook niet zien. Toch voelt het anders. Een gewoon weekend weet dat er een maandag komt. Ik mis je, gewoon.',
  },
  {
    datum: '2026-12-20',
    tekst:
      'Vandaag een wombat gezien. Rond, licht chagrijnig en vooral bezig met niet gestoord worden. Ik moest meteen aan jou denken. Op maandagochtend dan.',
  },
  {
    datum: '2026-12-21',
    tekst:
      'Maandag zonder mij. Je moet koffie halen met mensen die níet weten hoe jij hem drinkt en die je grapjes niet snappen. Zwaar. Ik leef met je mee, vanaf een terras in de zon.',
  },
  {
    datum: '2026-12-22',
    tekst:
      'Hier is het zomer en de dagen duren eindeloos. Toch zou ik er zo een paar inruilen voor één grijze dinsdag naast jou.',
  },
  {
    datum: '2026-12-23',
    tekst:
      'Vandaag gaan de koffers weer de auto in. Nieuwe plek, nieuw uitzicht, zelfde probleem: jij zit er niet bij.',
  },
  {
    datum: '2026-12-24',
    feest: 'kerst',
    tekst:
      'Kerstavond. Bij jou is het donker, koud en gezellig. Bij mij is het 25 graden en voelt het toch niet helemaal compleet. Steek een kaarsje aan en doe alsof ik naast je zit. Ik doe hetzelfde, maar dan met zonnebrand.',
  },
  {
    datum: '2026-12-25',
    feest: 'kerst',
    tekst:
      'Vrolijk kerstfeest! Je cadeau is onderweg, alleen een beetje vertraagd. Verwachte bezorging: woensdag 6 januari. Niet retourneren, geen bon.',
  },
  {
    datum: '2026-12-26',
    feest: 'kerst',
    tekst:
      'Tweede kerstdag: de dag waarop iedereen te veel heeft gegeten en niemand dat toegeeft. Leg die laatste kerstkransjes even neer en denk aan mij. Of eet ze op en denk aan mij. Allebei goed. O ja: we zijn precies halverwege.',
  },
  {
    datum: '2026-12-27',
    tekst:
      'Soms zie ik iets moois en draai ik me om om het jou te laten zien. Dan sta je er niet. Ik bewaar ze allemaal, die momenten. Je krijgt ze straks in één keer.',
  },
  {
    datum: '2026-12-28',
    tekst:
      'Stiekem hoop ik dat jij mij nét iets meer mist dan ik jou. Puur zodat ik dat straks kan inwrijven. Ik vrees alleen dat het gelijkspel wordt.',
  },
  {
    datum: '2026-12-29',
    tekst:
      'Weer een hele dag onderweg. Uren in de auto, eindeloze bochten, één playlist. Ik heb de hele rit bedacht wat ik als eerste tegen je ga zeggen. Het is nog niet goed genoeg. Gelukkig heb ik nog acht dagen.',
  },
  {
    datum: '2026-12-30',
    tekst:
      'Er zit nu bijna 17.000 kilometer tussen ons. Ik heb het uitgerekend: als ik nu ga lopen, ben ik er ergens in 2028. Ik neem toch maar het vliegtuig.',
  },
  {
    datum: '2026-12-31',
    feest: 'oud',
    tekst:
      'Oudejaarsdag! Om twee uur ’s middags jouw tijd knalt hier het nieuwe jaar al. Dan proost ik op jou. Jij hebt daarna nog tien uur voor oliebollen en goede voornemens. Tip voor nummer één: mij vaker zien.',
  },
  {
    datum: '2027-01-01',
    feest: 'nieuw',
    tekst:
      'Gelukkig nieuwjaar! Ik heb 2027 tien uur eerder getest dan jij: hij werkt. Mijn goede voornemen is minder tijd zonder jou. Ik begin woensdag.',
  },
  {
    datum: '2027-01-02',
    tekst:
      'Statusupdate uit het verre zuiden: bruiner, uitgerust, ietsje ronder. Dat uitgeruste gaat over zodra ik terug ben. Jij bent namelijk geen rustgevend mens. Gelukkig maar.',
  },
  {
    datum: '2027-01-03',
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
      'Nog één nacht slapen. Ik waarschijnlijk niet, door de jetlag. Jij hopelijk ook niet, om heel andere redenen. Je krijgt me morgen in de onbewerkte versie: gebroken, wazig en blij. Vind me toch maar leuk.',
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
