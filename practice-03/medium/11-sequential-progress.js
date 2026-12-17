async function processSequentially(items, fn, skipErrors = false) {
  const results = [];
  for (const [i, item] of items.entries()) {
    try { results.push(await fn(item)); } catch (e) {
      if (!skipErrors) throw e;
      console.error(e.message);
      results.push(null);
    }
    console.log(`Готово ${i + 1} из ${items.length}`);
  }
  return results;
}

// Дополнительно 1: внутри цикла
//   try { results.push(await fn(item)); }
//   catch (error) { console.log(`Ошибка на ${item}: ${error.message}`); results.push(null); }

// Дополнительно 2: «классический» вариант до async/await
function processWithReduce(items, fn) {
  return items.reduce(
    (chain, item) => chain.then((results) => fn(item).then((r) => [...results, r])),
    Promise.resolve([]),
  );
}

export { processSequentially, processWithReduce };
