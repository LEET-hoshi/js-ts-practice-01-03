import { getJson } from "../easy/06-get-json.js";
const JP = "https://jsonplaceholder.typicode.com";

async function getUserStats(userId) {
  const [user, posts] = await Promise.all([
    getJson(`${JP}/users/${userId}`),
    getJson(`${JP}/posts?userId=${userId}`),
  ]);

  const commentLists = await Promise.all(
    posts.map((post) => getJson(`${JP}/comments?postId=${post.id}`)),
  );
  const comments = commentLists.reduce((sum, list) => sum + list.length, 0);

  return { name: user.name, posts: posts.length, comments };
}

export { getUserStats };
