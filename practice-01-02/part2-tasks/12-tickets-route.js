function getRoute(tickets                   , start        )           {
  const byFrom = Object.fromEntries(tickets.map((t) => [t.from, t]));
  const route           = [];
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
