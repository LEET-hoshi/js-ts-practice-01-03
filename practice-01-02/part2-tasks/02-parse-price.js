function parsePrice(input        )         {
  // удаляем всё, кроме цифр, запятой, точки и минуса; запятую → точка
  const normalized = input.replace(/[^\d,.-]/g, "").replace(",", ".");
  const price = Number(normalized);
  if (normalized === "" || Number.isNaN(price)) {
    throw new Error(`Не удалось разобрать цену: "${input}"`);
  }
  return price;
}

export { parsePrice };
