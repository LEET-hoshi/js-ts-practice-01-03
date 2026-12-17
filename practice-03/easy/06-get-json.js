async function getJson(url) {
  const response = await fetch(url);
  if (!response.ok) {
    throw new Error(`Ошибка ${response.status}: ${url}`);
  }
  return response.json();
}

export { getJson };
