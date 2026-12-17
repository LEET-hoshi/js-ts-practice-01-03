import { getJson } from "../easy/06-get-json.js";
async function getCharacterNames(ids) {
  const characters = await Promise.all(
    ids.map((id) => getJson(`https://rickandmortyapi.com/api/character/${id}`)),
  );
  return characters.map((c) => c.name);
}

// Одним запросом: id через запятую — сервер вернёт массив
// getJson(`https://rickandmortyapi.com/api/character/${ids.join(",")}`)

async function compareNames(ids) {
  const start = Date.now();
  const parallel = await getCharacterNames(ids);
  const mid = Date.now();
  const sequential = [];
  for (const id of ids) sequential.push(...await getCharacterNames([id]));
  const end = Date.now();
  const batch = ids.length ? await getJson("https://rickandmortyapi.com/api/character/" + ids.join(",")) : [];
  return {parallel, sequential, batch: [].concat(batch).map(c => c.name), parallelMs: mid-start, sequentialMs: end-mid};
}

export { getCharacterNames, compareNames };
