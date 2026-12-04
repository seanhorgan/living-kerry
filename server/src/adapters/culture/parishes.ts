import { defineAdapter, localDate, localTime, plain, type AdapterContext } from '../../core/adapter.ts';
import { CENTER, type CityEvent } from '../../../../shared/model.ts';
import { matchVenue } from './_venues.ts';

/** Mass times for the Tralee pastoral area, from the Diocese of Kerry's parish pages.
 *  The diocese exposes parishes as a WordPress post type, and each page carries its mass timetable
 *  as prose ("Monday to Friday: Mass at 8.30am, 10am and 6.10pm …"). No timetable API exists, so the
 *  prose is parsed into a weekly pattern and the next two masses per parish are published. */
const LIST = 'https://www.dioceseofkerry.ie/wp-json/wp/v2/parish?per_page=50&_fields=id,slug,title,link,class_list';
const AREA = 'pastoral_area-tralee';
const DAYS: Record<string, number> = { sunday: 0, monday: 1, tuesday: 2, wednesday: 3, thursday: 4, friday: 5, saturday: 6 };

export interface Mass { day: number; hh: number; mm: number }

/** Parse a mass-timetable blurb into a weekly pattern. Tolerant by design: unknown shapes just yield fewer masses. */
export function parseMassTimes(text: string): Mass[] {
  const out: Mass[] = [];
  const seen = new Set<string>();
  const dayRe = /(monday\s+to\s+friday|mondays?|tuesdays?|wednesdays?|thursdays?|fridays?|saturdays?|sundays?)\s*:/gi;
  const marks = [...text.matchAll(dayRe)];
  for (let i = 0; i < marks.length; i++) {
    const label = marks[i][1].toLowerCase().replace(/s$/, '');
    const days = label === 'monday to friday' ? [1, 2, 3, 4, 5] : [DAYS[label.replace(/\s+/g, '')] ?? -1];
    if (days[0] === undefined || days[0] < 0) continue;
    const seg = text.slice(marks[i].index! + marks[i][0].length, marks[i + 1]?.index ?? text.length);
    const timeRe = /\b(\d{1,2})(?:[.:](\d{2}))?\s*(am|pm)\b|\b(12)\s*noon\b/gi;
    for (const t of seg.matchAll(timeRe)) {
      let hh: number, mm = 0;
      if (t[4]) { hh = 12; }
      else {
        hh = Number(t[1]); mm = Number(t[2] ?? 0);
        const pm = (t[3] ?? '').toLowerCase() === 'pm';
        if (pm && hh < 12) hh += 12;
        if (!pm && hh === 12) hh = 0;
      }
      if (hh > 23 || mm > 59) continue;
      for (const d of days) {
        const key = `${d}-${hh}-${mm}`;
        if (seen.has(key)) continue;
        seen.add(key);
        out.push({ day: d, hh, mm });
      }
    }
  }
  return out.sort((a, b) => a.day - b.day || a.hh - b.hh || a.mm - b.mm);
}

/** Dublin weekday (0 = Sunday) for an epoch. */
export function dublinDay(t: number): number {
  const wd = new Intl.DateTimeFormat('en-IE', { timeZone: 'Europe/Dublin', weekday: 'short' }).format(new Date(t));
  return { Sun: 0, Mon: 1, Tue: 2, Wed: 3, Thu: 4, Fri: 5, Sat: 6 }[wd] ?? 0;
}

/** The next `n` occurrences of a weekly pattern, as epoch ms. */
export function nextMasses(pattern: Mass[], now: number, n = 2): number[] {
  const out: number[] = [];
  for (let off = 0; off <= 8 && out.length < n; off++) {
    const date = localDate(now + off * 864e5);
    for (const m of pattern) {
      const at = localTime(`${date}T${String(m.hh).padStart(2, '0')}:${String(m.mm).padStart(2, '0')}`);
      if (at === undefined || at <= now + 5 * 60e3) continue;
      if (dublinDay(at) !== m.day) continue;
      out.push(at);
      if (out.length >= n) break;
    }
  }
  return out.sort((a, b) => a - b).slice(0, n);
}

interface Parish { slug: string; title: { rendered: string }; link: string; class_list?: string[] }

/** Pull the mass-times sentence out of a parish page's text. */
export function massBlurb(html: string): string {
  const text = plain(html, 20000);
  const i = text.search(/mass times/i);
  if (i < 0) return '';
  const tail = text.slice(i, i + 900);
  const end = tail.search(/parish centre|opening hours|visit our website|newsletter|baptisms?|weddings?|contact/i);
  return (end > 40 ? tail.slice(0, end) : tail).trim();
}

/** Parish sites the diocese page links to (their own timetable lives there, not on the diocese stub). */
export function parishSiteLinks(html: string): string[] {
  const skip = /dioceseofkerry|facebook|twitter|x\.com|youtube|instagram|google|wordpress|w3\.org|gstatic|paypal|payzone|churchservices|churchmedia|cookiedatabase|gmpg|gravatar/i;
  const urls = [...html.matchAll(/href="(https?:\/\/[^"]+)"/g)].map((m) => m[1]).filter((u) => !skip.test(u));
  return [...new Set(urls)].filter((u) => !/\.(png|jpe?g|webp|gif|svg|pdf|mp3|mp4)$/i.test(u));
}

/** Try the page, then its /mass-times/ sibling, for a parseable timetable. */
export async function findTimetable(ctx: AdapterContext, html: string, link: string): Promise<{ blurb: string; pattern: Mass[] } | null> {
  const direct = massBlurb(html);
  const fromDirect = parseMassTimes(direct);
  if (fromDirect.length) return { blurb: direct, pattern: fromDirect };

  for (const site of parishSiteLinks(html).slice(0, 2)) {
    const origin = (() => { try { return new URL(site).origin; } catch { return ''; } })();
    for (const url of [site, origin ? `${origin}/mass-times/` : '']) {
      if (!url) continue;
      try {
        const page = await ctx.text(url, { timeoutMs: 20e3 });
        const blurb = massBlurb(page);
        const pattern = parseMassTimes(blurb);
        if (pattern.length) return { blurb, pattern };

        // the site's own "Mass Times" link is more reliable than guessing a path
        const anchor = /<a[^>]+href="([^"]+)"[^>]*>[^<]*mass\s*times/i.exec(page);
        if (anchor) {
          const next = (() => { try { return new URL(anchor[1], url).toString(); } catch { return ''; } })();
          if (next && next !== url) {
            const sub = await ctx.text(next, { timeoutMs: 20e3 });
            const b2 = massBlurb(sub);
            const p2 = parseMassTimes(b2);
            if (p2.length) return { blurb: b2, pattern: p2 };
          }
        }
      } catch { /* try the next candidate */ }
    }
  }
  return null;
}

export default defineAdapter({
  id: 'parishes',
  intervalMs: 6 * 3600e3,
  async poll(ctx: AdapterContext) {
    const list = await ctx.json<Parish[]>(LIST, { timeoutMs: 25e3 });
    if (!Array.isArray(list)) throw new Error('unexpected parish payload');
    const tralee = list.filter((p) => (p.class_list ?? []).some((c) => c.includes(AREA))).slice(0, 6);
    const now = Date.now(), ev: CityEvent[] = [];

    for (const p of tralee) {
      const name = plain(p.title?.rendered, 60);
      let html = '';
      try { html = await ctx.text(p.link, { timeoutMs: 25e3 }); } catch { continue; }
      const found = await findTimetable(ctx, html, p.link);
      if (!name || !found) continue;
      const { blurb, pattern } = found;
      const v = matchVenue(name) ?? matchVenue('tralee');
      const times = nextMasses(pattern, now, 2);
      if (!times.length) continue;
      const hhmm = (t: number) => new Date(t).toLocaleTimeString('en-IE', { timeZone: 'Europe/Dublin', hour: '2-digit', minute: '2-digit', hour12: false });
      ev.push({
        id: `parishes:${p.slug}`,
        kind: 'community',
        source: 'parishes',
        basis: 'observed',
        title: `Mass at ${name} — ${hhmm(times[0])}`,
        detail: blurb.replace(/^mass times\s*/i, '').replace(/see our latest newsletter\s*click here\s*/i, '').slice(0, 200),
        lat: v?.lat ?? CENTER.lat,
        lon: v?.lon ?? CENTER.lon,
        place: name,
        t: now,
        start: times[0],
        end: times[0] + 60 * 60e3,
        severity: 0,
        url: p.link,
        expires: times[0] + 3 * 3600e3,
        props: { parish: name, next: times.map(hhmm), weeklyMasses: pattern.length },
      });
    }
    if (!ev.length) throw new Error('no mass times parsed');
    ctx.setEvents(ev);
    ctx.log(`parishes: ${ev.length} parishes with mass times`);
  },
});
