import { getJson } from "../easy/06-get-json.js";
async function countOpenTodos(userId) {
  const todos = await getJson(`https://jsonplaceholder.typicode.com/todos?userId=${userId}`);
  return todos.filter((todo) => !todo.completed).length;
}

async function getOpenTodoTitles(userId) {
  const todos = await getJson(`https://jsonplaceholder.typicode.com/todos?userId=${userId}`);
  return todos.filter((todo) => !todo.completed).map((todo) => todo.title);
}

export { countOpenTodos, getOpenTodoTitles };
