async function searchCharacters(name, status) {
  const params = new URLSearchParams({ name });
  if (status) params.set("status", status);

  const response = await fetch(`https://rickandmortyapi.com/api/character/?${params}`);
  if (response.status === 404) return [];
  if (!response.ok) throw new Error(`Ошибка ${response.status}`);

  const data = await response.json();
  return data.results.map((c) => c.name);
}

export { searchCharacters };
