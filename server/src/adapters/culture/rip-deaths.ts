import { defineAdapter, plain, type AdapterContext } from '../../core/adapter.ts';
import { CENTER, type CityEvent } from '../../../../shared/model.ts';
import { matchVenue, townCoord } from './_venues.ts';

/** Death notices for County Kerry from RIP.ie, the notice board most Irish families actually use.
 *  The site is Next.js: the rendered page carries the whole recent list as __NEXT_DATA__, so one
 *  request gets every county and we filter to Kerry here (no build-id or API key to break). */
const PAGE = 'https://rip.ie/death-notice/recent';
const COUNTY = 'Kerry';

export interface Notice {
  id: number;
  firstname: string;
  surname: string;
  nee?: string;
  createdAt: string;
  town?: string;
}

export function parseNotices(html: string, county = COUNTY): Notice[] {
  const m = /<script id="__NEXT_DATA__" type="application\/json">([\s\S]*?)<\/script>/.exec(html);
  if (!m) return [];
  let data: any;
  try { data = JSON.parse(m[1]); } catch { return []; }
  const list: any[] = data?.props?.pageProps?.deathNoticeRecentList ?? [];
  return list
    .filter((n) => String(n?.county?.name ?? '').toLowerCase() === county.toLowerCase())
    .map((n) => ({
      id: Number(n.id),
      firstname: String(n.firstname ?? '').trim(),
      surname: String(n.surname ?? '').trim(),
      nee: n.nee ? String(n.nee).trim() : undefined,
      createdAt: String(n.createdAt ?? ''),
      town: n.town?.name ? String(n.town.name).trim() : undefined,
    }))
    .filter((n) => n.firstname || n.surname);
}

export default defineAdapter({
  id: 'rip-deaths',
  intervalMs: 60 * 60e3,
  async poll(ctx: AdapterContext) {
    const html = await ctx.text(PAGE, { timeoutMs: 35e3, maxBytes: 4e6 });
    const notices = parseNotices(html);
    if (!notices.length) throw new Error('no Kerry notices parsed');
    const now = Date.now();
    const ev: CityEvent[] = notices.slice(0, 40).map((n) => {
      const t = Date.parse(n.createdAt) || now;
      const v = townCoord(n.town) ?? matchVenue(n.town) ?? matchVenue('tralee');
      const name = `${n.firstname} ${n.surname}`.trim();
      return {
        id: `rip-deaths:${n.id}`,
        kind: 'news',
        source: 'rip-deaths',
        basis: 'observed',
        title: n.nee ? `${name} (née ${n.nee})` : name,
        detail: ['Death notice', n.town ? `${n.town}, Co. Kerry` : 'Co. Kerry'].join(' · '),
        lat: v?.lat ?? CENTER.lat,
        lon: v?.lon ?? CENTER.lon,
        place: n.town ? `${n.town}, Co. Kerry` : 'Co. Kerry',
        t,
        severity: 0,
        url: 'https://rip.ie/death-notice/county/kerry',
        expires: t + 30 * 864e5,
        props: { county: COUNTY, town: n.town, notice: n.id },
      };
    });
    ctx.setEvents(ev);
    ctx.log(`rip-deaths: ${ev.length} Kerry notices`);
  },
});
