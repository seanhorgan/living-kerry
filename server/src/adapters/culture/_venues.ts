/** Curated County Kerry landmarks, stadiums, arts venues, parks, beaches and civic sites (OSM coordinates).
 *  Columns: key, name, kind, capacity (0 = not applicable/unknown), lat, lon, name aliases, street address, town initial. */
type Row = [string, string, string, number, number, number, string, string, string];
const ROWS: Row[] = [
  // ---- Tralee ----
  ['austin-stack-park', 'Austin Stack Park', 'stadium', 12000, 52.2738, -9.6968, 'austin stack park|stack park|tralee gaa', 'john joe sheehy rd', 'T'],
  ['mounthawk-park', 'Mounthawk Park (Kerry FC)', 'stadium', 1200, 52.2836, -9.7219, 'mounthawk park|kerry fc|kerry football club', 'mounthawk', 'T'],
  ['kingdom-greyhound-stadium', 'Kingdom Greyhound Stadium', 'stadium', 0, 52.2749, -9.7002, 'kingdom greyhound stadium|greyhound stadium|the dogs|tralee track|staid na gcon', 'oakpark', 'T'],
  ['tralee-sports-complex', 'Tralee Sports Complex', 'arena', 1200, 52.2756, -9.6942, 'tralee sports complex|tralee warriors|kerry sports academy', 'oakpark rd', 'T'],
  ['siamsa-tire', 'Siamsa Tíre', 'theater', 355, 52.2683, -9.7069, 'siamsa tire|siamsa tíre|national folk theatre', 'town park', 'T'],
  ['kerry-county-museum', 'Kerry County Museum (Ashe Memorial Hall)', 'museum', 0, 52.2679, -9.7058, 'kerry county museum|ashe memorial hall', 'denny st', 'T'],
  ['tralee-town-park', 'Tralee Town Park & Rose Garden', 'park', 0, 52.2673, -9.7082, 'tralee town park|town park|rose garden|rose of tralee', 'denny st', 'T'],
  ['the-square-tralee', 'The Square, Tralee', 'plaza', 0, 52.2709, -9.7016, 'the square tralee|island of geese|denny street', 'the square', 'T'],
  ['blennerville-windmill', 'Blennerville Windmill', 'landmark', 0, 52.2577, -9.7385, 'blennerville windmill|blennerville', 'blennerville', 'T'],
  ['tralee-bay-wetlands', 'Tralee Bay Wetlands Eco & Activity Park', 'park', 0, 52.2618, -9.7136, 'tralee bay wetlands|wetlands park', 'ballyard rd', 'T'],
  ['aqua-dome', 'Tralee Aqua Dome', 'attraction', 0, 52.2649, -9.7115, 'aqua dome|tralee aqua dome', 'dan spring rd', 'T'],
  ['mtu-kerry-north', 'MTU Kerry (North Campus)', 'campus', 0, 52.2858, -9.6736, 'mtu kerry|munster technological university|it tralee|dromtacker|kerry sports academy', 'dromtacker', 'T'],
  ['mtu-kerry-south', 'MTU Kerry (South Campus)', 'campus', 0, 52.2662, -9.6879, 'mtu kerry south|clash campus', 'clash', 'T'],
  ['aras-an-chontae', 'Áras an Chontae (Kerry County Council)', 'civic', 0, 52.2666, -9.6928, 'aras an chontae|kerry county council|rathass', 'rathass', 'T'],
  ['tralee-courthouse', 'Tralee Courthouse', 'civic', 0, 52.2689, -9.7012, 'tralee courthouse|ashe street', 'ashe st', 'T'],
  ['kerry-county-library', 'Kerry County Library, Tralee', 'library', 0, 52.2689, -9.6987, 'kerry county library|tralee library|moyderwell', 'moyderwell', 'T'],
  ['uhk', 'University Hospital Kerry', 'civic', 0, 52.2654, -9.6889, 'university hospital kerry|uhk|tralee general', 'rathass', 'T'],
  ['st-johns-tralee', "St. John's Church, Tralee", 'landmark', 0, 52.2695, -9.6989, 'st johns church tralee|st johns parish', 'castle st', 'T'],
  ['holy-cross-tralee', 'Holy Cross Dominican Church', 'landmark', 0, 52.2712, -9.7058, 'holy cross dominican|dominican church tralee', 'day pl', 'T'],
  ['rose-hotel', 'The Rose Hotel', 'hotel', 0, 52.2647, -9.7130, 'rose hotel|the rose hotel', 'dan spring rd', 'T'],
  ['ballyseedy-woods', 'Ballyseedy Woods', 'park', 0, 52.2564, -9.6352, 'ballyseedy woods|ballyseedy', 'ballyseedy', 'T'],
  // ---- Coast & North Kerry ----
  ['fenit-harbour', 'Fenit Harbour & Pier', 'landmark', 0, 52.2712, -9.8644, 'fenit harbour|fenit pier|fenit marina|fenit', 'fenit', 'F'],
  ['fenit-lighthouse', 'Little Samphire Lighthouse (Fenit)', 'landmark', 0, 52.2704, -9.8812, 'fenit lighthouse|little samphire', 'fenit', 'F'],
  ['banna-strand', 'Banna Strand', 'park', 0, 52.3412, -9.8355, 'banna strand|banna beach|banna', 'banna', 'T'],
  ['ardfert-cathedral', 'Ardfert Cathedral', 'landmark', 0, 52.3271, -9.7824, 'ardfert cathedral|ardfert', 'ardfert', 'T'],
  ['ballyheigue-beach', 'Ballyheigue Strand & Castle', 'park', 0, 52.3878, -9.8355, 'ballyheigue|kerry head', 'ballyheigue', 'T'],
  ['listowel-racecourse', 'Listowel Racecourse', 'stadium', 10000, 52.4398, -9.4926, 'listowel racecourse|listowel races|harvest festival', 'listowel', 'L'],
  ['st-johns-listowel', "St. John's Theatre & Arts Centre", 'theater', 200, 52.4446, -9.4856, 'st johns theatre listowel|listowel writers week|kerry writers museum', 'the square', 'L'],
  // ---- Mid Kerry, Killarney & Dingle ----
  ['kerry-airport', 'Kerry Airport (Farranfore)', 'landmark', 0, 52.1809, -9.5238, 'kerry airport|farranfore airport|eiky', 'farranfore', 'K'],
  ['fitzgerald-stadium', 'Fitzgerald Stadium, Killarney', 'stadium', 38000, 52.0664, -9.5078, 'fitzgerald stadium|killarney gaa', 'lewis rd', 'K'],
  ['gleneagle-inec', 'Gleneagle INEC Arena, Killarney', 'concert hall', 4142, 52.0434, -9.4998, 'inec|gleneagle inec|gleneagle arena', 'muckross rd', 'K'],
  ['ross-castle', 'Ross Castle & Lough Leane', 'landmark', 0, 52.0414, -9.5313, 'ross castle|lough leane', 'ross rd', 'K'],
  ['muckross-house', 'Muckross House & Killarney National Park', 'museum', 0, 52.0185, -9.5038, 'muckross house|killarney national park|torc', 'muckross', 'K'],
  ['castleisland', 'Castleisland (An Ríocht)', 'arena', 0, 52.2300, -9.4644, 'castleisland|an riocht|crag cave', 'castleisland', 'C'],
  ['killorglin', 'Killorglin (Puck Fair)', 'plaza', 0, 52.1066, -9.7845, 'killorglin|puck fair', 'killorglin', 'G'],
  ['dingle-harbour', 'Dingle Harbour & Oceanworld', 'attraction', 0, 52.1394, -10.2731, 'dingle|dingle harbour|oceanworld|other voices|st james church dingle', 'dingle', 'D'],
  ['castlegregory', 'Castlegregory & Maharees', 'park', 0, 52.2555, -10.0218, 'castlegregory|maharees|brandon bay', 'castlegregory', 'D'],
];

export interface Venue { key: string; name: string; kind: string; capacity?: number; lat: number; lon: number; aliases: string[]; address: string; city: string }
export const VENUES: Venue[] = ROWS.map(([key, name, kind, cap, lat, lon, a, address, c]) => ({
  key, name, kind, capacity: cap || undefined, lat, lon, aliases: a.split('|').filter(Boolean), address,
  city: { T: 'tralee', F: 'fenit', L: 'listowel', K: 'killarney', C: 'castleisland', G: 'killorglin', D: 'dingle' }[c] ?? 'tralee',
}));
export const venue = (key: string) => VENUES.find((v) => v.key === key);

const norm = (s: string) => s.toLowerCase().normalize('NFD').replace(/[\u0300-\u036f]/g, '').replace(/<[^>]+>/g, ' ').replace(/&amp;|&/g, ' and ').replace(/&#?\w+;|['’]/g, '').replace(/[^a-z0-9]+/g, ' ').trim();
const AREA = new Set(['plaza', 'park', 'campus']);
const TOWNS = ['tralee', 'fenit', 'blennerville', 'banna', 'ardfert', 'ballyheigue', 'abbeydorney', 'listowel', 'castleisland', 'farranfore', 'castlemaine', 'killorglin', 'killarney', 'castlegregory', 'dingle'];

/** Match free text to a known Tralee/Kerry venue. No match → undefined. */
export function matchVenue(text: string | undefined | null, city?: string): Venue | undefined {
  if (!text) return undefined;
  const t = ` ${norm(String(text))} `, named = city ? [norm(city)] : TOWNS.filter((c) => t.includes(` ${c} `));
  let best: Venue | undefined, score = 0;
  for (const v of VENUES) {
    for (const a of v.aliases) if (t.includes(` ${norm(a)} `)) { const s = a.length + (AREA.has(v.kind) ? 0 : 100); if (s > score) { score = s; best = v; } }
    if (v.address && t.includes(` ${v.address} `) && (named.includes(v.city) || (v.city === 'tralee' && !named.length && !!city))) { const s = v.address.length + (AREA.has(v.kind) ? 0 : 60); if (s > score) { score = s; best = v; } }
  }
  return best;
}

/** Town centres for county-wide feeds that only publish a placename (death notices, fixtures). */
export const TOWN_COORDS: Record<string, { lat: number; lon: number }> = {
  abbeydorney: { lat: 52.3506, lon: -9.6856 },
  annascaul: { lat: 52.1511, lon: -10.0555 },
  ardfert: { lat: 52.3233, lon: -9.7836 },
  asdee: { lat: 52.5519, lon: -9.5601 },
  ballinskelligs: { lat: 51.8249, lon: -10.2742 },
  ballybunion: { lat: 52.5112, lon: -9.6701 },
  ballydavid: { lat: 52.1906, lon: -10.3748 },
  ballyduff: { lat: 52.3692, lon: -9.6631 },
  ballyferriter: { lat: 52.1663, lon: -10.4061 },
  ballyheigue: { lat: 52.3903, lon: -9.8277 },
  ballylongford: { lat: 52.55, lon: -9.4833 },
  ballymacelligott: { lat: 52.2714, lon: -9.5587 },
  beaufort: { lat: 52.069, lon: -9.6366 },
  blennerville: { lat: 52.2567, lon: -9.7353 },
  brandon: { lat: 52.2674, lon: -10.1622 },
  brosna: { lat: 52.312, lon: -9.2662 },
  caherdaniel: { lat: 51.7697, lon: -10.0994 },
  cahersiveen: { lat: 51.9472, lon: -10.2238 },
  cahirciveen: { lat: 51.9472, lon: -10.2238 },
  camp: { lat: 52.2209, lon: -9.9087 },
  castlegregory: { lat: 52.2556, lon: -10.0216 },
  castleisland: { lat: 52.2312, lon: -9.4637 },
  castlemaine: { lat: 52.1686, lon: -9.7012 },
  cloghane: { lat: 52.1305, lon: -10.3472 },
  cordal: { lat: 52.2182, lon: -9.3865 },
  derrynane: { lat: 51.7574, lon: -10.1427 },
  dingle: { lat: 52.1409, lon: -10.2686 },
  duagh: { lat: 52.4142, lon: -9.3899 },
  dunquin: { lat: 52.1337, lon: -10.454 },
  farranfore: { lat: 52.1705, lon: -9.5498 },
  fenit: { lat: 52.2885, lon: -9.8743 },
  firies: { lat: 52.1705, lon: -9.5979 },
  glenbeigh: { lat: 52.0561, lon: -9.9394 },
  kenmare: { lat: 51.8791, lon: -9.584 },
  kerry: { lat: 52.2713, lon: -9.7016 },
  kilcummin: { lat: 52.0986, lon: -9.4712 },
  kilgarvan: { lat: 51.9037, lon: -9.4399 },
  killarney: { lat: 52.0599, lon: -9.5044 },
  killorglin: { lat: 52.1062, lon: -9.7868 },
  knocknagoshel: { lat: 52.3233, lon: -9.3827 },
  lispole: { lat: 52.1425, lon: -10.1603 },
  listowel: { lat: 52.4446, lon: -9.4856 },
  lixnaw: { lat: 52.4097, lon: -9.6186 },
  milltown: { lat: 52.1453, lon: -9.7172 },
  moyvane: { lat: 52.5014, lon: -9.3707 },
  portmagee: { lat: 51.8857, lon: -10.366 },
  rathmore: { lat: 52.0852, lon: -9.218 },
  scartaglin: { lat: 52.1804, lon: -9.407 },
  sneem: { lat: 51.8391, lon: -9.8986 },
  tarbert: { lat: 52.5726, lon: -9.3745 },
  tralee: { lat: 52.2713, lon: -9.7016 },
  tuosist: { lat: 51.8044, lon: -9.756 },
  ventry: { lat: 52.1325, lon: -10.3594 },
  waterville: { lat: 51.8271, lon: -10.1718 },
};

export function townCoord(name?: string): { lat: number; lon: number } | undefined {
  if (!name) return undefined;
  const key = name.toLowerCase().replace(/[,.]/g, ' ').replace(/\s+/g, ' ').trim();
  if (TOWN_COORDS[key]) return TOWN_COORDS[key];
  const hit = Object.keys(TOWN_COORDS).sort((a, b) => b.length - a.length).find((k) => key.includes(k));
  return hit ? TOWN_COORDS[hit] : undefined;
}
