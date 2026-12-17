import { getJson } from "../easy/06-get-json.js";
const JP = "https://jsonplaceholder.typicode.com", RM = "https://rickandmortyapi.com/api";
async function getPostTitles(userId) {
  const response = await fetch(`${JP}/posts?userId=${userId}`);
  const posts = await response.json();
  return posts.map((p) => p.title);
}

function getUserEmail(id) {
  return fetch(`${JP}/users/${id}`)
    .then((r) => r.json())
    .then((user) => console.log(user.email));   // "Sincere@april.biz"
}

async function printCharacters(ids) {
  for (const id of ids) {
    const c = await getJson(`${RM}/character/${id}`);
    console.log(c.name);
  }
  console.log("Все персонажи выведены");
}

export { getPostTitles, getUserEmail, printCharacters };
