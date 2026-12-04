# Data sources

Generated 2026-12-04 06:02 UTC by `npm run registry` from `registry/*.json` and a running server. Do not edit by hand; edit the registry.

**77 sources investigated.** 48 integrated with no credentials, 17 integrated but waiting for a key, 5 baked into the city, 0 verified but not integrated, 1 restricted by terms or access, 6 unavailable, 0 rejected. At generation time 48 adapters were healthy and 0 were failing.

Classes: *live*, *near-real-time*, *scheduled*, *historical*, *static*, *simulated*. "Age" is how old the newest observation was when we last heard from the source. Full fields (endpoints, limits, licenses, caveats) are in the registry files and in the app under data sources.

## Waiting for a key

| Source | What it adds | To activate |
|---|---|---|
| Ticketmaster Ireland (Kerry venues) | Concerts and arena shows at Gleneagle INEC Killarney and across Kerry | Set TICKETMASTER_API_KEY in .env |
| Google Maps Platform Places API (New) | Live open/closed status for cultural, civic & park landmarks around Tralee | Enable Places API (New) in Google Cloud Console and set GOOGLE_MAPS_API_KEY in .env |
| OpenAQ Ireland air monitors | Reference air quality monitors near Tralee | Get a free key at explore.openaq.org and set OPENAQ_API_KEY in .env |
| Google Maps Platform Air Quality API | Local EAQI/UAQI, pollutant concentrations and health recommendations for Tralee | Enable Air Quality API in Google Cloud Console and set GOOGLE_MAPS_API_KEY in .env |
| Google Maps Platform Weather API | Hyperlocal current conditions for Tralee | Enable Weather API in Google Cloud Console and set GOOGLE_MAPS_API_KEY in .env |
| Open Charge Map EV chargers | Detailed EV charger power, connectors and operator metadata | Set OPENCHARGEMAP_API_KEY in .env |
| Google Maps Platform Routes API (Kerry corridors) | Live traffic-aware travel times & speed ratios on N22, N21, N69, N86, R558 & Tralee Bypass | Enable Routes API in Google Cloud Console and set GOOGLE_MAPS_API_KEY in .env |
| TomTom Traffic Flow | Road speeds vs free-flow across Kerry national and regional roads | Set TOMTOM_API_KEY in .env |
| TomTom Traffic Incidents | Road closures, roadworks and collisions | Set TOMTOM_API_KEY in .env |
| HERE Traffic Flow | Regional road speeds across Kerry | Set HERE_API_KEY in .env |
| HERE Traffic Incidents | Road closures and roadworks | Set HERE_API_KEY in .env |
| eBird Kerry hotspots | Recent and notable bird sightings at Tralee Bay, Blennerville & Kerry hotspots | Request a free key at ebird.org/api/keygen and set EBIRD_API_KEY in .env |
| Cloudflare Radar Ireland outages | Annotated internet outages in Ireland | Set CLOUDFLARE_RADAR_TOKEN in .env |
| Google Gemini Town Intelligence & Ask Kerry | Periodic cross-source town briefings and interactive Q&A grounded in live Kerry telemetry… | Set GEMINI_API_KEY (or GOOGLE_GENAI_USE_VERTEXAI=true and GOOGLE_CLOUD_PROJECT) in .env or Cloud Run |
| AISStream WebSocket vessels | Live streaming AIS vessel fixes | Set AISSTREAM_API_KEY in .env |
| AISHub pooled vessels | Live AIS vessels for receiver contributors | Set AISHUB_USERNAME in .env |
| TFI GTFS-Realtime buses (Bus Éireann & Local Link Kerry) | Live GPS positions of Bus Éireann & Local Link Kerry buses | Register a free account at developer.nationaltransport.ie and set TFI_GTFSR_API_KEY in .env |

## Integrated (48)

| Source | Provider | Class | State | Age | Response | License | Known limitations |
|---|---|---|---|---|---|---|---|
| [ADS-B aircraft over Kerry & Atlantic approaches](https://github.com/adsbfi/opendata) | adsb.fi / adsb.lol community receivers | live | ok | 69 s | 37703 ms | Open / ODbL (adsb.lol) | Military, police, medical and privacy-flagged aircraft are withheld. Flight routes come from community schedules. |
| [Kerry Airport (EIKY) METAR](https://aviationweather.gov/data/api/) | NOAA Aviation Weather Center / Met Éire… | near-real-time | ok | 12 h | 3101 ms | Public domain | Kerry Airport METAR reports during operating hours; Shannon/Cork provide 24h backup |
| [Kerry County Council notices](https://www.kerrycoco.ie/) | Kerry County Council | near-real-time | ok | – | 6902 ms | Public sector information (PSI Ireland) | Feed item count varies with active council announcements |
| [Kerry County Council planning applications](https://data.gov.ie/dataset/national-planning-applications) | Department of Housing, Local Government… | near-real-time | ok | 9 d | 5099 ms | CC BY 4.0 (data.gov.ie / DHLGH) | Applicant names and private details are omitted by design |
| [Austin Stacks GAA club news](https://www.austinstacks.ie/) | Austin Stacks (austinstacks.ie) | near-real-time | ok | 21 h | 22797 ms | Public RSS (headlines & links only) | News, not a fixture feed; fixtures for the club come through the Kerry GAA adapter. |
| [Kerry death notices (RIP.ie)](https://rip.ie/death-notice/county/kerry) | RIP.ie | near-real-time | ok | 10 h | 2018 ms | Public web page (RIP.ie); names and towns only, no notice b… | Reads the __NEXT_DATA__ payload of the recent-notices page (no API). Funeral details are not included, only name and town. |
| [Kerry GAA & Kerry FC](https://www.kerrygaa.ie/) | Kerry GAA / Kerry FC | near-real-time | ok | 19 h | 8899 ms | Public RSS | News and fixture announcements rather than live minute-by-minute scores |
| [Kerry GAA fixtures & results](https://www.kerrygaa.ie/fixtures-results/) | Kerry County Board (kerrygaa.ie) | near-real-time | ok | – | 8266 ms | Public web page (GMS fixtures); attribution to Kerry GAA | Server-rendered HTML, no public API: a markup change needs the parser updated. Venue names are the GAA's own, not always matching OSM. |
| [Kingdom Greyhound Stadium racing](https://www.grireland.ie/results/) | Greyhound Racing Ireland (grireland.ie) | near-real-time | ok | 5 d | 5799 ms | Public web page; attribution to Greyhound Racing Ireland | Scraped tables, no API. Only the latest meeting is summarised; live cards and sectionals need a paid feed. |
| [Mass times, Tralee pastoral area](https://www.dioceseofkerry.ie/parish/st-johns/) | Diocese of Kerry | scheduled | ok | 21 s | 5399 ms | Public web pages (Diocese of Kerry) | Timetables are prose on each parish page, so a reworded page yields fewer masses rather than errors. Holy days and Christmas schedules are … |
| [Siamsa Tíre (National Folk Theatre of Ireland)](https://www.siamsatire.com/) | Siamsa Tíre | near-real-time | ok | 9 d | 7201 ms | Public RSS | RSS publishes news and featured performances |
| [Tralee & Kerry landmarks and venues](https://www.openstreetmap.org/) | Curated from OpenStreetMap | static | ok | 18 h | – | ODbL 1.0 | Capacities are approximate published figures |
| [Tralee Today, Radio Kerry & Killarney Advertiser](https://traleetoday.ie/) | Tralee Today / Radio Kerry / Killarney … | near-real-time | ok | 17 h | 21299 ms | Public RSS (headlines & links only) | Headlines and short excerpts with links to original journalism |
| [Tralee Warriors basketball club](https://traleewarriors.com/) | Tralee Warriors | near-real-time | ok | 3 d | 6302 ms | Public WordPress REST (titles & excerpts) | News and match reports; the club's fixtures table is rendered client-side and not included. |
| [Current weather (Met Éireann Valentia, EIKY METAR & Open-Meteo)](https://www.met.ie/open-data) | Met Éireann / NOAA AWC / Open-Meteo | near-real-time | ok | 13 min | 4800 ms | CC BY 4.0 (Met Éireann / Open-Meteo) | Blends observed EIKY/Valentia synoptic readings with Open-Meteo upper-cloud and precipitation estimates for Tralee |
| [EPA Ireland Kerry bathing water quality](https://www.beaches.ie/) | Environmental Protection Agency (EPA Ir… | historical | ok | 0 s | 4598 ms | CC BY 4.0 (EPA Ireland) | Sampling runs during Ireland's official bathing season (May–September) |
| [Fenit Pier & Dingle Harbour tides](https://erddap.marine.ie/erddap/info/imiTidePrediction/index.html) | OPW WaterLevel.ie & Marine Institute Ir… | live | ok | 14 min | 3500 ms | CC BY 4.0 (OPW / Marine Institute Ireland) | Chart Datum (LAT) offset from OD Malin at Fenit is approximate (~2.65 m) |
| [Ireland precipitation radar](https://www.rainviewer.com/api.html) | RainViewer | near-real-time | ok | 8 min | 3301 ms | RainViewer public API | Zoom-6 composite tile covering Munster |
| [Kerry 1991–2020 climate normals](https://www.met.ie/climate/30-year-averages) | Met Éireann (Valentia Observatory) | historical | ok | 6 h | – | CC BY 4.0 (Met Éireann) | Monthly averages rather than daily station records |
| [Met Éireann weather & marine warnings](https://www.met.ie/open-data) | Met Éireann | live | ok | – | 2700 ms | CC BY 4.0 (Met Éireann) | Empty list when no active warnings are in force |
| [OPW Kerry river & estuarine gauges](https://waterlevel.ie/) | Office of Public Works (OPW Ireland) | live | ok | 4 min | 3402 ms | CC BY 4.0 (OPW Ireland) | Unverified real-time hydrometric telemetry; not for flood defence decisions |
| [Sensor.Community citizen air sensors](https://sensor.community/) | Sensor.Community | near-real-time | ok | – | 3901 ms | DbCL 1.0 | Citizen hardware; count in Kerry fluctuates |
| [Tralee 48-hour weather forecast](https://open-meteo.com/en/docs) | Open-Meteo | near-real-time | ok | 0 s | 10599 ms | CC BY 4.0 | Numerical weather model output |
| [Tralee air quality & UV (CAMS)](https://open-meteo.com/en/docs/air-quality-api) | Copernicus CAMS via Open-Meteo | near-real-time | ok | 59 min | 2700 ms | CC BY 4.0 | Regional CAMS assimilation model |
| [Kerry public EV chargers (OSM)](https://wiki.openstreetmap.org/wiki/Tag:amenity%3Dcharging_station) | OpenStreetMap contributors | static | ok | 0 s | 30600 ms | ODbL 1.0 | Locations only, not live stall occupancy |
| [CelesTrak satellites & ISS passes](https://celestrak.org/NORAD/documentation/gp-data-formats.php) | CelesTrak / NORAD | near-real-time | ok | 0 s | 29401 ms | Public domain (US Space Command / CelesTrak) | SGP4 propagation from orbital elements |
| [DIAS Irish National Seismic Network bulletins](https://www.insn.ie/) | Dublin Institute for Advanced Studies (… | historical | ok | 42 d | 7500 ms | DIAS public feed | Bulletins published after analyst review |
| [EMSC & USGS earthquakes](https://www.seismicportal.eu/fdsn-wsevent.html) | EMSC Euro-Med / USGS | near-real-time | ok | – | – | Open / Public domain | Ireland is seismically quiet; local events are rare |
| [Euro-Argo North Atlantic floats](https://fleetmonitoring.euro-argo.eu/) | Ifremer / Euro-Argo ERDDAP | near-real-time | ok | 39 h | 5402 ms | CC BY 4.0 (Argo) | Floats surface every ~10 days |
| [iNaturalist Kerry wildlife & flora](https://api.inaturalist.org/v2/docs/) | iNaturalist | near-real-time | ok | 18 h | 10103 ms | CC licenses; photos shown only when CC0 | Positions rounded to ~100 m; obscured threatened taxa stay obscured |
| [IODA Ireland internet reachability](https://api.ioda.inetintel.cc.gatech.edu/v2/) | Georgia Tech IODA | near-real-time | ok | 17 min | 39301 ms | Open research data | Country-level aggregation |
| [Irish National Seismic Network stations (IRIS EI)](https://service.iris.edu/fdsnws/station/1/) | DIAS / EarthScope IRIS | static | ok | 0 s | 4099 ms | Open FDSN metadata | Station inventory, not live waveforms |
| [JPL MUR satellite sea-surface temperature](https://coastwatch.pfeg.noaa.gov/erddap/griddap/jplMURSST41.html) | NASA JPL / NOAA CoastWatch | near-real-time | ok | 45 h | 6001 ms | Public domain (NASA/NOAA) | Typically 1–2 days behind real time |
| [NASA JPL near-Earth asteroid approaches](https://ssd-api.jpl.nasa.gov/doc/cad.html) | NASA JPL CNEOS | scheduled | ok | 6 h | 3102 ms | Public domain (NASA) | Size estimated from absolute magnitude H |
| [NOAA SWPC space weather & Kerry aurora forecast](https://www.swpc.noaa.gov/products/aurora-30-minute-forecast) | NOAA Space Weather Prediction Center | near-real-time | ok | 3 h | 16400 ms | Public domain (US NOAA) | Cloud cover determines actual aurora visibility from Kerry Head & Banna |
| [OpenStreetMap Kerry edits](https://wiki.openstreetmap.org/wiki/API_v0.6) | OpenStreetMap contributors | near-real-time | ok | 38 h | 19101 ms | ODbL 1.0 | Wide regional edits are filtered out |
| [RIPE Atlas Ireland probes](https://atlas.ripe.net/docs/apis/rest-api-reference/) | RIPE NCC | near-real-time | ok | 0 s | 3401 ms | CC BY 4.0 (RIPE NCC) | Counts only; probe host locations are not published |
| [RIPEstat BGP visibility (HEAnet/MTU Kerry, Eir, Vodafone, INEX)](https://stat.ripe.net/docs/02.data-api/) | RIPE NCC | near-real-time | ok | 6 h | 2900 ms | RIPEstat Terms | Backbone visibility only |
| [SondeHub weather balloons (Valentia Observatory & SW Ireland)](https://sondehub.org/) | SondeHub volunteers | live | ok | – | 1201 ms | Open community telemetry | Empty between balloon flights |
| Tralee sky almanac (sun, moon, planets, meteors, eclipses) | Computed ephemeris | scheduled | ok | 0 s | – | MIT | Approximate low-precision ephemeris (~0.02° moon) |
| [Wikipedia edits on Kerry places](https://www.mediawiki.org/wiki/API:Main_page) | Wikimedia Foundation | near-real-time | ok | – | 1199 ms | CC BY-SA 4.0 | Walks geo-tagged Kerry articles in batches of 50 |
| [WSPR shortwave propagation (SW Ireland IO52/IO62)](https://wspr.live/) | wspr.live / amateur radio volunteers | near-real-time | ok | 3 min | 3098 ms | Open amateur radio data | Totals only; no callsigns published |
| [Irish Weather Buoy Network (M3, M6, M4, M5)](https://erddap.marine.ie/erddap/info/IWBNetwork/index.html) | Marine Institute Ireland / Met Éireann | near-real-time | ok | 57 min | 16899 ms | CC BY 4.0 (Marine Institute Ireland) | Offshore buoys; coastal swell inside Tralee Bay is lower |
| [Open Waters AIS vessels](https://openwaters.io/ais/) | Open Waters / AISHub volunteers | live | ok | – | 144 ms | Open Waters personal/community terms | Coverage depends on volunteer VHF shore receivers around Fenit, Dingle and Loop Head |
| [Shannon Ferry (Tarbert – Killimer) timetable](https://www.shannonferries.com/timetables/) | Shannon Ferries | scheduled | ok | 6 h | – | Published timetable | Timetable only; does not reflect unscheduled weather cancellations (check live AIS for moving vessel) |
| [Tralee Bay & Banna Strand sea state](https://open-meteo.com/en/docs/marine-weather-api) | Open-Meteo Marine | near-real-time | ok | 12 min | 13199 ms | CC BY 4.0 | Modelled sea state rather than an in-situ wave buoy |
| [Irish Rail Kerry stations & live departures](https://api.irishrail.ie/realtime/) | Iarnród Éireann / Irish Rail | live | ok | 1 s | 2401 ms | Irish Rail Open Data / PSI | Departure boards cover next 90 minutes |
| [Irish Rail live trains](https://api.irishrail.ie/realtime/) | Iarnród Éireann / Irish Rail | live | ok | – | 165 ms | Irish Rail Open Data / PSI | Some trains report station-snapped positions rather than continuous GPS between blocks |

## Baked into the city (5)

| Source | Provider | License | Result | Limitations |
|---|---|---|---|---|
| [OpenStreetMap (Geofabrik Ireland & NI extract)](https://download.geofabrik.de/europe/ireland-and-northern-ireland.html) | OpenStreetMap contributors / Geofabrik | ODbL 1.0, attribution required | 419 MB Ireland PBF clipped to Kerry bounds with pyosmium | Building heights and lane counts estimated where untagged in OSM |
| [Overture Maps base: water](https://docs.overturemaps.org/guides/base/) | Overture Maps Foundation | ODbL 1.0 | Clipped via DuckDB to Kerry coast | Inland lakes and rivers come directly from OSM |
| [Overture Maps buildings](https://docs.overturemaps.org/guides/buildings/) | Overture Maps Foundation | ODbL 1.0 | Clipped via DuckDB httpfs/spatial to Kerry bounding box | Combined with OSM building tags; residential pitched heights are representative |
| [Terrain Tiles (Terrarium z13)](https://registry.opendata.aws/terrain-tiles/) | Mapzen / AWS Open Data | Open, attribution required | z13 elevation mosaic resampled to 31 m grid | Coarser than sub-metre LiDAR; lightly smoothed for coastal continuity |
| [Transport for Ireland static GTFS (Irish Rail, Bus Éireann, Local Link)](https://www.transportforireland.ie/transitData/PT_Data.html) | National Transport Authority (TFI) | CC BY 4.0 (TFI / NTA Ireland) | Irish Rail, Bus Éireann, and Local Link zips fetched HTTP 200 | Baked into city/shapes.json; re-run bake after timetable changes |

## Restricted (1)

| Source | Provider | Tested | Why |
|---|---|---|---|
| [parkrun Tralee & Listowel](https://www.parkrun.ie/tralee/) | parkrun Ireland | 2026-12-04: HTTP 403/405 for non-browser clients; parkrun's terms prohibit scraping and its volunteer data must not be republished | Deliberately not integrated: parkrun licenses its event data and asks that it not be harvested. Results are available by hand only. |

## Unavailable (6)

| Source | Provider | Tested | Why |
|---|---|---|---|
| [An Garda Síochána press releases](https://www.garda.ie/en/news/) | An Garda Síochána | 2026-12-04: no response (connection failed) from the fleet VM and from GCP | garda.ie does not answer non-browser clients from either network; no RSS feed exists. Would need a browser session, which a scheduled poll cannot sus… |
| [ESB Networks power outages](https://powercheck.esbnetworks.ie/) | ESB Networks | 2026-12-04: HTTP 200 but a JavaScript single-page app; the outage layer is not reachable as JSON without the app's internal API | PowerCheck renders client-side; the underlying feature service was not located. A headless browser could read it, which the runtime does not run. |
| [School closures](https://www.gov.ie/en/department-of-education/) | Department of Education | 2026-12-04: gov.ie feed endpoint 404s; closures are announced per school and via social media, with no national machine-readable … | There is no central feed. Individual school sites publish PDFs or Facebook posts; a reliable adapter would need several dozen scrapers. |
| [Uisce Éireann supply updates](https://www.water.ie/water-supply/) | Uisce Éireann (Irish Water) | 2026-12-04: HTTP 200; the supply page is a service-status UI with no feed or JSON endpoint | No per-county feed; notices are HTML pages updated by hand. Would need scraping of a page that changes shape often. |
| [Kerry FC](https://kerryfc.ie/) | Kerry FC | 2026-12-04: kerryfc.ie and kerryfc.com both fail to connect from the fleet VM and from GCP (no DNS answer / connection reset) | The club site is behind a host that refuses our IPs. Their news does surface in the local-news feeds, which is the current fallback. |
| [Tralee Harriers athletics club](https://www.traleeharriers.com/) | Tralee Harriers AC | 2026-12-04: traleeharriers.com fails to connect from both networks | The club's public presence is a Facebook page; club fixtures also appear in the kerry-gaa/athletics pages we already poll. |
