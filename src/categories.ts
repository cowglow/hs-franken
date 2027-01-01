export interface Category {
  /** Value of the `af` filter on the source site. */
  code: string
  slug: string
  name: string
  level: 'hauptstelle' | 'bereich' | 'bezirk'
}

export const CATEGORIES: readonly Category[] = [
  { code: 'h-0-', slug: 'hauptstelle-franken', name: 'Hauptstelle Franken', level: 'hauptstelle' },
  { code: 'r-1-', slug: 'bereich-mittelfranken', name: 'Bereich Mittelfranken', level: 'bereich' },
  { code: 'r-2-', slug: 'bereich-regnitz', name: 'Bereich Regnitz', level: 'bereich' },
  { code: 'z-4-', slug: 'bezirk-ars-leonis', name: 'Bezirk Ars Leonis', level: 'bezirk' },
  { code: 'z-1-', slug: 'bezirk-bruecke', name: 'Bezirk Brücke', level: 'bezirk' },
  { code: 'z-5-', slug: 'bezirk-erlangen', name: 'Bezirk Erlangen', level: 'bezirk' },
  { code: 'z-6-', slug: 'bezirk-mainblick', name: 'Bezirk Mainblick', level: 'bezirk' },
  { code: 'z-3-', slug: 'bezirk-nord-oberfranken', name: 'Bezirk Nord-Oberfranken', level: 'bezirk' },
  { code: 'z-2-', slug: 'bezirk-sternentor', name: 'Bezirk Sternentor', level: 'bezirk' },
]
