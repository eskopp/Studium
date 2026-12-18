export type Dokument = { art: 'skript' | 'lernskript' | 'lernzettel'; href: string; datei: string; seiten: number | null; kb: number };

export const dokumenttypen = {
  skript: {
    name: 'Langfassung',
    zweck: 'Die ganze Stunde zum Nachlesen, mit Herleitungen, Fotos von Tafel und Folien und Übungen.',
    farbe: 'border-[var(--merke-line)] bg-[var(--merke-bg)]',
    marke: 'text-[var(--merke-line)]',
    symbol: 'M4 5a2 2 0 0 1 2-2h12v16H6a2 2 0 0 0-2 2V5Zm4 3h6M8 11h6',
  },
  lernskript: {
    name: 'Lernskript',
    zweck: 'Der Stoff zum Lernen: Lernziele, Selbsttests, Übungsaufgaben mit Lösungen.',
    farbe: 'border-[var(--ergaenzung-line)] bg-[var(--ergaenzung-bg)]',
    marke: 'text-[var(--ergaenzung-line)]',
    symbol: 'M3 9l9-5 9 5-9 5-9-5Zm4 3v4c0 1.5 2.2 3 5 3s5-1.5 5-3v-4',
  },
  lernzettel: {
    name: 'Lernzettel',
    zweck: 'Wenige Seiten für die letzten Tage vor der Klausur: Formeln, Merksätze, typische Fehler.',
    farbe: 'border-[var(--wichtig-line)] bg-[var(--wichtig-bg)]',
    marke: 'text-[var(--wichtig-line)]',
    symbol: 'M6 3h9l4 4v14H6V3Zm9 0v4h4M9 12h7M9 16h7',
  },
} as const;

export const dokumentInfo = (dokument: Dokument) => {
  const groesse = dokument.kb >= 1024 ? `${(dokument.kb / 1024).toFixed(1).replace('.', ',')} MB` : `${dokument.kb} KB`;
  return dokument.seiten ? `${dokument.seiten} Seiten, ${groesse}` : groesse;
};
