import { getJson } from "../easy/06-get-json.js";
async function describeCharacter(id) {
  const c = await getJson(`https://rickandmortyapi.com/api/character/${id}`);
  return `${c.name} — ${c.species}, ${c.status}`;
}

async function describeDetailed(id) {
  const c = await getJson(`https://rickandmortyapi.com/api/character/${id}`);
  return `${c.name} — ${c.species}, ${c.status}, ${c.location.name}, эпизодов: ${c.episode.length}`;
}


export { describeCharacter, describeDetailed };
