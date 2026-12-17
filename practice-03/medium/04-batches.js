import { delay } from "../easy/01-print-with-delay.js";
import { getJson } from "../easy/06-get-json.js";
async function loadInBatches(ids, size, pauseMs) {
  if (!Number.isInteger(size) || size < 1) throw new RangeError("Некорректный размер пачки");
  const result = [];
  for (let i = 0; i < ids.length; i += size) {
    const batch = ids.slice(i, i + size);
    console.log("Загружаю пачку:", batch.join(", "));
    const items = await Promise.all(
      batch.map((id) => getJson(`https://rickandmortyapi.com/api/character/${id}`)),
    );
    result.push(...items);
    if (i + size < ids.length) await delay(pauseMs);
  }
  return result;
}

export { loadInBatches };
