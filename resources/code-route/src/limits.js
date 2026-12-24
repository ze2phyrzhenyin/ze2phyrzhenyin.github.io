// Speed limit along the road of the scene "zone". x in metres from the start.
/** plates top to bottom; v = limit from here on. */
export const SIGNS = [
  { id: 'town', x: 62, plates: ['EB10:VERNAY'] }, { id: 'z30', x: 150, plates: ['B30'] }, { id: 'z30end', x: 205, plates: ['B51'] }, { id: 'out', x: 270, plates: ['EB20:VERNAY'] },
  { id: 'b70', x: 296, plates: ['B14:70'] },
];
/** Out of town 80; EB10 → 50; zone 30; end of zone → 50; EB20 → 80; a lone B14 holds up to the next junction. */
export function limitAt(x) { if (x < 62) return 80; if (x < 150) return 50; if (x < 205) return 30; if (x < 270) return 50; if (x < 296) return 80; if (x < 334) return 70; return 80; }
