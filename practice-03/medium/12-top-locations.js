import { getAllPages } from "../medium/03-all-pages.js";
import { getJson } from "../easy/06-get-json.js";
async function topLocations(n) {
  const { results } = await getJson("https://rickandmortyapi.com/api/location");
  return results
    .toSorted((a, b) => b.residents.length - a.residents.length)
    .slice(0, n)
    .map((location) => `${location.name} — ${location.residents.length}`);
}

// Дополнительно: группировка по измерению
async function allLocationStats() {
const all = await getAllPages("https://rickandmortyapi.com/api/location");
const byDimension = all.reduce((acc, location) => {
  acc[location.dimension] = (acc[location.dimension] ?? 0) + 1;
  return acc;
}, {});
  const top = all.toSorted((a,b) => b.residents.length - a.residents.length).slice(0,5).map(l => l.name + " — " + l.residents.length);
  return {top, byDimension};
}

export { topLocations, allLocationStats };
