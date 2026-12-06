"""Build the map's land boundaries from the pinned high-resolution province file.

Download geojson-hires.zip from https://github.com/faeldon/philippines-json-maps/releases/tag/v1.1.1
Run from the repo root with uv run --with shapely==2.2.0 scripts/generate-aklan-land.py geojson-hires.zip
"""

import hashlib
import json
import sys
from pathlib import Path
from zipfile import ZipFile

import shapely as geo
from shapely.geometry import mapping, shape
from shapely.ops import polylabel

archive = Path(sys.argv[1])
if hashlib.sha256(archive.read_bytes()).hexdigest() != "d6aedda878af0884f112d992183639df61f5e74af380cf71a589055f9437a348":
    raise ValueError("Unexpected archive. Review the source before changing the checksum.")

with ZipFile(archive) as source:
    towns = json.loads(source.read(
        "geojson/provdists/hires/municities-provdist-600400000.0.1.json"
    ))["features"]

folder = Path("src/data/geo")
expected = json.loads((folder / "municipality-centroids.json").read_text())
names = {row["name"]: row["slug"] for row in expected}
assert len(towns) == len(names) == 17
assert {t["properties"]["adm3_en"] for t in towns} == set(names)

# Simplify shared edges together so adjoining towns still meet exactly.
original = [shape(t["geometry"]) for t in towns]
assert geo.coverage_is_valid(original)
land = geo.set_precision(geo.coverage_simplify(original, 0.00045), 0.00001)
assert geo.coverage_is_valid(land)
province = geo.coverage_union_all(land)
assert province.is_valid and province.contains(geo.Point(121.924, 11.968))  # Boracay
assert len(province.geoms) == len(geo.coverage_union_all(original).geoms)

for town, before, after in zip(towns, original, land):
    name = town["properties"]["adm3_en"]
    assert after.is_valid and abs(after.area / before.area - 1) < 0.01
    # Place the name inside the largest land part, away from its edges.
    label = polylabel(max(geo.get_parts(after), key=lambda part: part.area), tolerance=0.0001)
    point = geo.set_precision(label, 0.00001)
    assert after.contains(point) and before.contains(point)
    town["properties"] = dict(slug=names[name], name=name, lat=point.y, lon=point.x)
    town["geometry"] = mapping(after)

data = dict(type="FeatureCollection", features=towns, outline=mapping(province))
(folder / "aklan-land.json").write_text(json.dumps(data, separators=(",", ":")) + "\n")
print(f"Validated {len(towns)} municipalities, {len(province.geoms)} land parts and all label points.")
