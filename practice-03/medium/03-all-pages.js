import { getJson } from "../easy/06-get-json.js";
async function getAllPages(url) {
  const all = [];
  let next = url;
  while (next) {
    const page = await getJson(next);
    all.push(...page.results);
    next = page.info.next;
  }
  return all;
}

export { getAllPages };
