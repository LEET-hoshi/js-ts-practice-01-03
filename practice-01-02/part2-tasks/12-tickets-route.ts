interface Ticket { from: string; to: string }
function getRoute(tickets: readonly Ticket[], start: string): Ticket[] {
  const byFrom = Object.fromEntries(tickets.map((t) => [t.from, t]));
  const route: Ticket[] = [];
  let current = byFrom[start];
  while (Object.hasOwn(byFrom, route.at(-1)?.to ?? start)) {
    delete byFrom[current.from];
    route.push(current);
    current = byFrom[current.to];
  }
  if (route.length !== tickets.length) throw new Error("Маршрут не удалось построить");
  return route;
}

export { getRoute };
