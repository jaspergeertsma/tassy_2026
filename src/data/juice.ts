// The Daily Juice: korte updates voor de thuisblijvers op /juice.
//
// Nieuw bericht? Zet het BOVENAAN de lijst (volgorde maakt niet uit, de pagina sorteert zelf,
// maar zo blijft het overzichtelijk). Push naar main en binnen ~2 minuten staat het online.
//
// - wanneer: lokale tijd in Tasmanië, 'JJJJ-MM-DD UU:MM'. (Tijdens de reis is het daar UTC+11.)
// - tekst:   het verhaal. Een lege regel (\n\n) begint een nieuwe alinea.
// - titel:   optioneel, korte kop.
// - plek:    optioneel, waar je bent.
// - foto:    optioneel, bestandsnaam in public/juice/ (bijv. 'wombat.jpg').
// - level:   optioneel, hoe sappig: 1 = weetje, 2 = lekker, 3 = HOT. Standaard 1.
// - voorbeeld: alleen zichtbaar bij `npm run dev`, nooit op de echte site.

export type JuiceLevel = 1 | 2 | 3;

export interface JuiceBericht {
  wanneer: string;
  tekst: string;
  titel?: string;
  plek?: string;
  foto?: string;
  level?: JuiceLevel;
  voorbeeld?: boolean;
}

export const berichten: JuiceBericht[] = [
  {
    voorbeeld: true,
    wanneer: '2026-12-18 19:45',
    titel: 'Wombat 1 – Toeristen 0',
    plek: 'Cradle Mountain',
    level: 3,
    tekst:
      'Voorbeeldbericht! Zo ziet een sappige update eruit: met kop, plek en drie juicepakjes.\n\nEen lege regel in de tekst maakt een nieuwe alinea.',
  },
  {
    voorbeeld: true,
    wanneer: '2026-12-17 09:10',
    plek: 'Launceston',
    tekst: 'Ook een voorbeeld: een kort weetje zonder kop. Geland, koffie gevonden, alles goed.',
  },
];
