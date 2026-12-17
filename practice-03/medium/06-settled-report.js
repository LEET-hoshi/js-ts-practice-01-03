import { getJson } from "../easy/06-get-json.js";
async function loadUsersReport(ids) {
  const results = await Promise.allSettled(
    ids.map((id) => getJson(`https://jsonplaceholder.typicode.com/users/${id}`)),
  );

  const report = { loaded: [], failed: [] };
  results.forEach((result, i) => {
    if (result.status === "fulfilled") report.loaded.push(result.value.name);
    else report.failed.push(ids[i]);
  });
  return report;
}

export { loadUsersReport };
