import { getJson } from "../easy/06-get-json.js";
const JP = "https://jsonplaceholder.typicode.com", RM = "https://rickandmortyapi.com/api";
async function countFirstPostComments(userId) {
  try {
    const user = await getJson(`${JP}/users/${userId}`);
    const posts = await getJson(`${JP}/posts?userId=${user.id}`);
    const comments = await getJson(`${JP}/comments?postId=${posts[0].id}`);
    return comments.length;
  } catch (error) {
    console.error("Не удалось:", error.message);
    return 0;
  }
}

export { countFirstPostComments };
