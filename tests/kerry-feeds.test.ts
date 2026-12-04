import { describe, expect, it } from 'vitest';
import { gaaDate, parseFixtures, toEvents } from '../server/src/adapters/culture/kerry-gaa.ts';
import { parseMeeting } from '../server/src/adapters/culture/greyhounds.ts';
import { startupSchedule } from '../server/src/core/runtime.ts';
import { localTime } from '../server/src/core/adapter.ts';
import { parseNotices } from '../server/src/adapters/culture/rip-deaths.ts';
import { dublinDay, massBlurb, nextMasses, parseMassTimes } from '../server/src/adapters/culture/parishes.ts';

/** Markup copied from kerrygaa.ie/fixtures-results/ (4 Dec 2026), trimmed to the fields the parser reads. */
const GAA = `
<div class="data_data" id="fixtures-list">
 <h3 class="fix_res_date py-2 text-center mb-0">Friday 4th Dec 2026</h3>
 <div class="competition">
  <div class="d-flex"><div class="competition-name flex-fill text-center p-2">
    <a href="/fixtures-results/football/club/senior/x/">County Senior Football League - Final</a></div></div>
  <div class="d-flex comp_details">
   <div class="home_team col"><a class="ajax-listing-link" href="/x/">Austin Stacks</a></div>
   <div class="home_score rounded">1-12</div>
   <div class="time rounded">19:30</div>
   <div class="away_score rounded">0-9</div>
   <div class="away_team col"><a href="/y/">Kerins O'Rahillys</a></div>
  </div>
  <div class="more_info text-center pb-2"><p><strong>Venue:</strong>
    <a href="/fixtures-results/venue/austin-stack-park/1/">Austin Stack Park</a>
    <span class="ml-2"><strong>Referee:</strong> TBC</span></p></div>
 </div>
 <h3 class="fix_res_date py-2 text-center mb-0">Sunday 6th Dec 2026</h3>
 <div class="competition">
  <div class="d-flex"><div class="competition-name flex-fill text-center p-2">
    <a href="/fixtures-results/hurling/club/junior/x/">Junior Hurling Championship</a></div></div>
  <div class="d-flex comp_details">
   <div class="home_team col"><a href="/z/">Ballyduff</a></div>
   <div class="home_score rounded">0-0</div>
   <div class="time rounded">TBC</div>
   <div class="away_score rounded">0-0</div>
   <div class="away_team col"><a href="/w/">Causeway</a></div>
  </div>
  <div class="more_info"><p><strong>Venue:</strong> <a href="/v/">Ballyduff</a></p></div>
 </div>
</div>`;

/** Markup copied from grireland.ie results for Tralee (28 Nov 2025). */
const DOGS = `
<h3>28-Nov-25 Results for Tralee:</h3>
<h4>Race 1 - F&aacute;ilte Go Dt&iacute; Staid Na gCon Tr&aacute; L&iacute; 525&nbsp;&nbsp;(Grade : A9/10) Flat 525</h4>
<table class='igb-tbl' border=0>
 <tr><th scope="col">Pos.</th><th scope="col">Trap</th><th scope="col">Greyhound</th></tr>
 <tr><td align=center>1.</td ><td align=center><img src="t1.png"></td ><td align=left>CAPE LIBERTY</td ><td align=left>DEERJET SYDNEY</td ><td align=left>FAIREST STREET</td ><td align=left>&euro;500.00</td ><td align=left>78</td ><td align=left>29.68</td ></tr>
 <tr><td align=center>2.</td ><td align=center><img src="t2.png"></td ><td align=left>MILLRIDGE AREIL</td ><td align=left>BROADSTRAND BONO</td ><td align=left>MILLRIDGE ALLIE</td ><td align=left>&euro;100.00</td ><td align=left>58</td ><td align=left>30.13</td ></tr>
</table>
<h4>Race 2 - RCETS Traceability App Stakes Heat 1&nbsp;(Grade : ON2) Flat 525</h4>
<table class='igb-tbl'><tr><th>Pos.</th></tr>
 <tr><td>1.</td ><td></td ><td>ARDFERT SAM</td ><td>BALLYMAC CASHOUT</td ><td>ARDFERT JOSIE</td ><td>&euro;300.00</td ><td>69</td ><td>28.96</td ></tr>
</table>`;

describe('Kerry GAA fixtures parser', () => {
  it('reads the date headings', () => {
    expect(gaaDate('Friday 4th Dec 2026')).toBe('2026-12-04');
    expect(gaaDate('Sunday 22nd November 2026')).toBe('2026-11-22');
    expect(gaaDate('no date here')).toBeUndefined();
  });

  it('extracts teams, competition, score, time and venue', () => {
    const f = parseFixtures(GAA);
    expect(f).toHaveLength(2);
    expect(f[0]).toMatchObject({
      date: '2026-12-04', competition: 'County Senior Football League - Final',
      home: 'Austin Stacks', away: "Kerins O'Rahillys", time: '19:30', score: '1-12', venue: 'Austin Stack Park',
    });
    expect(f[1]).toMatchObject({ date: '2026-12-06', home: 'Ballyduff', away: 'Causeway', time: 'TBC', venue: 'Ballyduff' });
  });

  it('turns fixtures into map events pinned to the venue', () => {
    const now = Date.parse('2026-12-04T12:00:00Z');
    const ev = toEvents(parseFixtures(GAA), { now });
    expect(ev.length).toBe(2);
    expect(ev[0].source).toBe('kerry-gaa');
    expect(ev[0].title).toBe('Austin Stacks v Kerins O\'Rahillys');
    expect(ev[0].place).toBe('Austin Stack Park');
    expect(ev[0].lat).toBeCloseTo(52.2738, 2);
    expect(ev[0].severity).toBe(1);            // a final
    expect(ev[0].detail).toContain('1-12');
  });

  it('drops fixtures that are long past or far out', () => {
    const ev = toEvents(parseFixtures(GAA), { now: Date.parse('2027-06-01T00:00:00Z') });
    expect(ev).toHaveLength(0);
  });
});

describe('greyhound results parser', () => {
  it('reads the meeting and each race winner', () => {
    const races = parseMeeting(DOGS);
    expect(races).toHaveLength(2);
    expect(races[0]).toMatchObject({ n: 1, dog: 'CAPE LIBERTY', time: '29.68' });
    expect(races[0].name).toContain('Staid Na gCon');
    expect(races[1]).toMatchObject({ n: 2, dog: 'ARDFERT SAM', time: '28.96' });
  });
});

describe('cold-start stagger', () => {
  const mk = (id: string, extra: any = {}) => ({ id, intervalMs: 600e3, ...extra }) as any;

  it('connects streams immediately and spreads polling adapters across the window', () => {
    const list = [mk('a'), mk('stream1', { stream: async () => {} }), mk('b'), mk('c'), mk('d')];
    const d = startupSchedule(list, 90_000, []);
    expect(d[1]).toBeLessThanOrEqual(4000);                 // the stream
    const polls = [d[0], d[2], d[3], d[4]];
    expect(Math.min(...polls)).toBe(0);
    expect(Math.max(...polls)).toBe(90_000);
    expect(polls.every((x, i) => i === 0 || x >= polls[i - 1])).toBe(true);
  });

  it('holds the heavy pages to the back of the window', () => {
    const list = [mk('heavy'), mk('b'), mk('c'), mk('d'), mk('e')];
    const d = startupSchedule(list, 90_000, ['heavy']);
    expect(d[0]).toBeGreaterThanOrEqual(54_000);
    expect(d[0]).toBeGreaterThan(d[1]);
  });

  it('respects zero spread (all at once, as before)', () => {
    const d = startupSchedule([mk('a'), mk('b'), mk('c')], 0, []);
    expect(d).toEqual([0, 0, 0]);
  });
});

describe('RIP.ie death notices', () => {
  const html = `<html><body><script id="__NEXT_DATA__" type="application/json">${
    JSON.stringify({ props: { pageProps: { deathNoticeRecentList: [
      { id: 1, firstname: 'Michael (Mick)', surname: 'Cullen', nee: '', createdAt: '2026-12-03T09:00:00.000Z', county: { name: 'Dublin' }, town: { name: 'Dublin 8' } },
      { id: 2, firstname: 'Nora', surname: 'Raymond', nee: 'O’Sullivan', createdAt: '2026-12-02T11:00:00.000Z', county: { name: 'Kerry' }, town: { name: 'Tralee' } },
      { id: 3, firstname: 'Patsy', surname: 'Lynchehan', nee: '', createdAt: '2026-12-01T18:00:00.000Z', county: { name: 'Kerry' }, town: { name: 'Listowel' } },
    ] } } })
  }</script></body></html>`;

  it('keeps only Kerry notices and reads name, town and date', () => {
    const out = parseNotices(html);
    expect(out).toHaveLength(2);
    expect(out[0]).toMatchObject({ id: 2, firstname: 'Nora', surname: 'Raymond', nee: 'O’Sullivan', town: 'Tralee' });
    expect(out[1].town).toBe('Listowel');
  });

  it('returns nothing rather than throwing on a page without the payload', () => {
    expect(parseNotices('<html></html>')).toEqual([]);
  });
});

describe('mass times parser', () => {
  const blurb = "Mass Times The following Masses are Live Streamed from St. John's Church: Monday to Friday: Mass at 8.30am, 10am and 6.10pm Saturday: 10am and 6.10pm Sunday: Mass at 9am (as Gaeilge) 10.30am and 12 noon";

  it('reads the weekday, Saturday and Sunday pattern', () => {
    const m = parseMassTimes(blurb);
    const key = (d: number, h: number, mm = 0) => m.some((x) => x.day === d && x.hh === h && x.mm === mm);
    expect(key(1, 8, 30)).toBe(true);    // Mon 8.30am
    expect(key(3, 10)).toBe(true);       // Wed 10am
    expect(key(5, 18, 10)).toBe(true);   // Fri 6.10pm
    expect(key(6, 22)).toBe(false);      // Saturday 10pm is not a mass
    expect(key(0, 12)).toBe(true);       // Sunday noon
    expect(key(0, 10, 30)).toBe(true);   // Sunday 10.30am
  });

  it('finds the next occurrences in Dublin time, skipping the one in the past', () => {
    const m = parseMassTimes(blurb);
    const now = localTime('2026-12-04T09:00:00')!;   // a Friday morning
    const next = nextMasses(m, now, 2);
    expect(next).toHaveLength(2);
    expect(next[0]).toBeGreaterThan(now);
    expect(dublinDay(next[0])).toBe(5);              // Friday 10am
    expect(new Date(next[0]).toISOString()).toBe(new Date(localTime('2026-12-04T10:00:00')!).toISOString());
  });

  it('pulls the timetable out of the parish page text', () => {
    const html = `<div><h2>Mass Times</h2><p>${blurb.replace('Mass Times ', '')}</p><h3>Parish Centre Opening Hours</h3></div>`;
    const out = massBlurb(html);
    expect(out).toContain('Monday to Friday');
    expect(out).not.toContain('Opening Hours');
  });
});
