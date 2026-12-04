import { defineAdapter, plain, ts, type AdapterContext } from '../../core/adapter.ts';
import type { CityEvent } from '../../../../shared/model.ts';
import { matchVenue } from './_venues.ts';

/** Tralee Warriors — the town's National League basketball club (men's Super League and women's
 *  Division 1 play out of the Kerry Sports Academy, Castleisland and Mercy Mounthawk).
 *  WordPress REST: match reports and club news, pinned to the Kerry Sports Academy. */
const POSTS = 'https://www.traleewarriors.com/wp-json/wp/v2/posts?per_page=12&_fields=id,date,link,title,excerpt';

interface Post { id: number; date: string; link: string; title: { rendered: string }; excerpt: { rendered: string } }

export default defineAdapter({
  id: 'warriors',
  intervalMs: 45 * 60e3,
  async poll(ctx: AdapterContext) {
    const posts = await ctx.json<Post[]>(POSTS, { timeoutMs: 25e3 });
    if (!Array.isArray(posts)) throw new Error('unexpected payload');
    const now = Date.now(), v = matchVenue('kerry sports academy') ?? matchVenue('tralee');
    const ev: CityEvent[] = posts.map((p): CityEvent => {
      const t = ts(p.date) ?? now;
      return {
        id: `warriors:${p.id}`,
        kind: 'sports',
        source: 'warriors',
        basis: 'observed',
        title: plain(p.title?.rendered, 110),
        detail: plain(p.excerpt?.rendered, 220) || undefined,
        lat: v?.lat,
        lon: v?.lon,
        place: 'Tralee Warriors',
        t,
        severity: 0,
        url: p.link,
        expires: t + 30 * 864e5,
        props: { club: 'Tralee Warriors', league: 'Basketball Ireland' },
      };
    }).filter((e) => e.title);
    if (!ev.length) throw new Error('no posts');
    ctx.setEvents(ev);
    ctx.log(`warriors: ${ev.length} club items`);
  },
});
