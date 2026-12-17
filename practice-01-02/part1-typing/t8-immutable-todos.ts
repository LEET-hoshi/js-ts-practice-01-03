interface Todo {
  readonly id: number;
  title: string;
  done: boolean;
}

function addTodo(todos: readonly Todo[], title: string): Todo[] {
  const id = todos.length > 0 ? Math.max(...todos.map((t) => t.id)) + 1 : 1;
  return [...todos, { id, title, done: false }];
}

function toggleTodo(todos: readonly Todo[], id: number): Todo[] {
  return todos.map((t) => (t.id === id ? { ...t, done: !t.done } : t));
}

export { addTodo, toggleTodo };
