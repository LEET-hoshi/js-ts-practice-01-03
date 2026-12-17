import { getJson } from "../easy/06-get-json.js";
function createCachedFetcher() {
  const cache = Object.create(null);
  let requests = 0;

  return {
    get(url) {
      if (!cache[url]) {
        requests += 1;
        cache[url] = getJson(url).catch((error) => {
          delete cache[url];
          throw error;
        });
      }
      return cache[url];
    },
    get requestCount() {
      return requests;
    },
  };
}

export { createCachedFetcher };
