function countWords(text        )                         {
  const words = text.toLowerCase().split(/[^a-zа-яё]+/).filter(Boolean);
  return words.reduce                        ((acc, word) => {
    acc[word] = (Object.hasOwn(acc, word) ? acc[word] : 0) + 1;
    return acc;
  }, {});
}

export { countWords };
