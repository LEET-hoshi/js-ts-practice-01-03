import { getJson } from "../easy/06-get-json.js";
async function getEpisodeCast(code) {
  const { results } = await getJson(`https://rickandmortyapi.com/api/episode/?episode=${code}`);
  const episode = results[0];
  const ids = episode.characters.map((url) => url.split("/").at(-1));
  if (!ids.length) return {title: episode.name, cast: []};
  const characters = await getJson(`https://rickandmortyapi.com/api/character/${ids.join(",")}`);
  return { title: episode.name, cast: [].concat(characters).map((c) => c.name) };
}

export { getEpisodeCast };
