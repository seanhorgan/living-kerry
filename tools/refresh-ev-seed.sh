#!/usr/bin/env bash
# Refresh the build-time EV charger snapshot used when Overpass is unavailable.
# Overpass 502s when its queue is full and the public mirrors are currently broken, so the app
# ships a snapshot (server/src/adapters/roads/kerry-ev-seed.json) and retries live on every boot.
# Run this occasionally (chargers do not change often) and commit the result.
set -euo pipefail
cd "$(dirname "$0")/.."
python3 - <<'PY'
import json, time, urllib.parse, urllib.request

Q = ('[out:json][timeout:90];'
     '(node["amenity"="charging_station"](51.57,-10.53,52.58,-9.02);'
     'way["amenity"="charging_station"](51.57,-10.53,52.58,-9.02););out center;')
FIELDS = ("name", "operator", "brand", "network", "capacity", "fee", "opening_hours")

data = None
for attempt in range(8):
    try:
        req = urllib.request.Request(
            "https://overpass-api.de/api/interpreter",
            data=urllib.parse.urlencode({"data": Q}).encode(),
            headers={"User-Agent": "living-kerry/1.0",
                     "Content-Type": "application/x-www-form-urlencoded"})
        data = json.loads(urllib.request.urlopen(req, timeout=180).read())
        break
    except Exception as e:
        print(f"  attempt {attempt + 1} failed: {e}")
        time.sleep(20)
if not data:
    raise SystemExit("Overpass unavailable; snapshot left unchanged")

keep = []
for el in data.get("elements", []):
    lat = el.get("lat") or (el.get("center") or {}).get("lat")
    lon = el.get("lon") or (el.get("center") or {}).get("lon")
    if lat is None:
        continue
    tags = el.get("tags") or {}
    keep.append({"id": el["id"], "type": el["type"], "lat": lat, "lon": lon,
                 "tags": {k: tags[k] for k in FIELDS if k in tags}})

out = {"generatedAt": time.strftime("%Y-%m-%dT%H:%M:%SZ", time.gmtime()),
       "source": "OpenStreetMap via Overpass, ODbL", "elements": keep}
path = "server/src/adapters/roads/kerry-ev-seed.json"
with open(path, "w") as f:
    json.dump(out, f, indent=0, ensure_ascii=False)
print(f"wrote {len(keep)} chargers to {path}")
PY
