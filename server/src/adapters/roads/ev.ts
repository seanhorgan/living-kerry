import { readFileSync } from 'node:fs';
import { defineAdapter, plain, ts } from '../../core/adapter.ts';
import { BOUNDS, inBounds, type Entity } from '../../../../shared/model.ts';
import { DAY, HOUR } from './_util.ts';

/** Public EV charging stations across County Kerry from OpenStreetMap (ESB ecars, EasyGo, Ionity, Tesla, Lidl). */
const MIRRORS = ['https://overpass-api.de/api/interpreter'];

/** Overpass 502s when its queue is full, and the public mirrors currently ship a broken database
 *  ("open64: no such file /opt/osm/db"), so a build-time snapshot carries the list across a cold
 *  start. Regenerate with tools/refresh-ev-seed.sh when the county's chargers change materially. */
function seedElements(): any[] {
  try {
    const raw = readFileSync(new URL('./kerry-ev-seed.json', import.meta.url), 'utf8');
    return (JSON.parse(raw).elements ?? []) as any[];
  } catch { return []; }
}

const osmEv = defineAdapter({
  id: 'kerry-ev',
  intervalMs: 12 * HOUR,
  async poll(ctx) {
    const kept = ctx.cacheGet<Entity[]>('list');
    if (kept) return ctx.setEntities(kept);
    const q = `[out:json][timeout:25];(node["amenity"="charging_station"](${BOUNDS.south},${BOUNDS.west},${BOUNDS.north},${BOUNDS.east});way["amenity"="charging_station"](${BOUNDS.south},${BOUNDS.west},${BOUNDS.north},${BOUNDS.east}););out center;`;
    let elements: any[] | null = null, lastErr: unknown;
    for (const base of MIRRORS) {
      try { elements = ((await ctx.json<any>(`${base}?data=` + encodeURIComponent(q), { timeoutMs: 45e3 }))?.elements) ?? []; break; }
      catch (e) { lastErr = e; }
    }
    const live = !!elements?.length;
    if (!live) {
      elements = seedElements();
      if (!elements.length) throw lastErr instanceof Error ? lastErr : new Error('no EV chargers');
      ctx.log(`kerry-ev: Overpass unavailable (${String(lastErr).slice(0, 60)}); using ${elements.length}-charger snapshot`);
    }
    const now = Date.now(), out: Entity[] = [];
    for (const el of elements!) {
      const lat = el.lat ?? el.center?.lat, lon = el.lon ?? el.center?.lon, t = el.tags ?? {};
      if (!inBounds(lat, lon)) continue;
      const op = t.operator || t.brand || t.network;
      const label = plain(t.name || (op ? `${op} EV Charger` : 'EV Charging Station'), 60);
      out.push({
        id: 'kerry-ev:' + el.id, kind: 'ev', source: 'kerry-ev', basis: live ? 'observed' : 'estimated', label, lat, lon, t: now,
        props: {
          network: op || undefined, capacity: t.capacity ? +t.capacity || t.capacity : undefined,
          fee: t.fee || undefined, hours: t.opening_hours || undefined,
          url: `https://www.openstreetmap.org/${el.type}/${el.id}`,
        },
      });
    }
    if (!out.length) throw new Error('no EV chargers in bounds');
    // only a live answer is worth caching for a day; a snapshot gets retried sooner
    if (live) ctx.cacheSet('list', out, DAY);
    ctx.setEntities(out);
  },
});

const ocm = defineAdapter({
  id: 'open-charge-map',
  intervalMs: 12 * HOUR,
  requires: ['OPENCHARGEMAP_API_KEY'],
  async poll(ctx) {
    const d = await ctx.json<any[]>(`https://api.openchargemap.io/v3/poi/?output=json&boundingbox=(${BOUNDS.south},${BOUNDS.west}),(${BOUNDS.north},${BOUNDS.east})&maxresults=400&compact=false&verbose=false&statustypeid=50,10,20`, { headers: { 'x-api-key': ctx.secret('OPENCHARGEMAP_API_KEY')! }, timeoutMs: 45e3 });
    ctx.setEntities(d.filter((s) => inBounds(s.AddressInfo?.Latitude, s.AddressInfo?.Longitude)).map((s): Entity => ({
      id: 'open-charge-map:' + s.ID, kind: 'ev', source: 'open-charge-map', basis: 'observed', label: plain(s.AddressInfo.Title, 60), lat: s.AddressInfo.Latitude, lon: s.AddressInfo.Longitude, t: ts(s.DateLastVerified) ?? ts(s.DateLastStatusUpdate) ?? Date.now(),
      props: { network: s.OperatorInfo?.Title, ports: s.NumberOfPoints ?? undefined, kW: Math.max(0, ...(s.Connections ?? []).map((c: any) => c.PowerKW ?? 0)) || undefined, status: s.StatusType?.Title, attribution: 'Open Charge Map, CC BY 4.0' },
    })));
  },
});

export default [osmEv, ocm];