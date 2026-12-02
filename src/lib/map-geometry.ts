// Builds the coalition map once on the server (at build time) and returns plain
// SVG path strings, so the browser never downloads the map libraries or data.
// Map data: Natural Earth 110m countries (world-atlas), from the design.

import { geoNaturalEarth1, geoPath } from "d3-geo";
import type { Feature, Geometry } from "geojson";
import { feature, mesh } from "topojson-client";
import type { GeometryCollection, Topology } from "topojson-specification";
import world from "@/data/countries-110m.json";
import type { Food } from "./results";

export type MapCountry = {
  name: string;
  foods: Food[]; // foods shown on the About map filter
  marker: [number, number]; // capital, used in the food view
  centroid: [number, number]; // used in the partner-count view
};

export type MapGeometry = {
  width: number;
  height: number;
  shapes: { id: string; name: string; d: string }[];
  joinOutline: string;
  countries: MapCountry[];
};

// [name, capital lat/lon, centroid lat/lon, foods]
const COUNTRIES: [string, [number, number], [number, number], Food[]][] = [
  ["Nigeria", [9.06, 7.49], [9.6, 8.0], ["flour", "oil"]],
  ["Ethiopia", [9.03, 38.75], [9.1, 39.6], ["oil", "flour"]],
  ["Kenya", [-1.29, 36.82], [0.6, 37.9], ["flour", "oil"]],
  ["Tanzania", [-6.16, 35.74], [-6.6, 34.6], ["flour", "oil"]],
  ["Pakistan", [30.37, 69.35], [30.0, 68.6], ["flour"]],
  ["India", [20.59, 78.96], [22.0, 79.0], ["oil", "rice"]],
  ["Bangladesh", [23.81, 90.41], [23.9, 90.3], ["rice", "flour"]],
  ["Indonesia", [-2.55, 118.01], [-2.5, 118.0], ["flour", "oil"]],
];

const NAME_MAP: Record<string, string> = { "United Republic of Tanzania": "Tanzania" };

// India and Pakistan are filled separately but share one outer outline
const JOINED = ["India", "Pakistan"];

const W = 800;
const H = 400;

let cache: MapGeometry | null = null;

export function getMapGeometry(): MapGeometry {
  if (cache) return cache;

  const topo = world as unknown as Topology<{ countries: GeometryCollection<{ name: string }> }>;
  const projection = geoNaturalEarth1().center([55, 8]).scale(270).translate([W / 2, H / 2]);
  const path = geoPath(projection).digits(1);

  const collection = feature(topo, topo.objects.countries);
  // Keep only countries that appear inside the visible map area
  const visible = (f: Feature<Geometry, { name: string }>) => {
    const [[x0, y0], [x1, y1]] = path.bounds(f);
    return x1 >= 0 && x0 <= W && y1 >= 0 && y0 <= H;
  };
  const shapes = collection.features
    .map((f: Feature<Geometry, { name: string }>, i) => ({ f, i }))
    .filter(({ f }) => visible(f))
    .map(({ f, i }) => {
      const raw = f.properties?.name ?? "";
      return { id: String(f.id ?? i), name: NAME_MAP[raw] ?? raw, d: path(f) ?? "" };
    });

  const joinGeoms = topo.objects.countries.geometries.filter((g) =>
    JOINED.includes((g.properties as { name?: string } | undefined)?.name ?? ""),
  );
  const joinOutline =
    path(mesh(topo, { type: "GeometryCollection", geometries: joinGeoms }, (a, b) => a === b)) ??
    "";

  const project = ([lat, lon]: [number, number]) => {
    const p = projection([lon, lat]) ?? [0, 0];
    return [Math.round(p[0] * 10) / 10, Math.round(p[1] * 10) / 10] as [number, number];
  };

  cache = {
    width: W,
    height: H,
    shapes,
    joinOutline,
    countries: COUNTRIES.map(([name, capital, centroid, foods]) => ({
      name,
      foods,
      marker: project(capital),
      centroid: project(centroid),
    })),
  };
  return cache;
}
