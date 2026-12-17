const LETTERS = "ABCDEFGHIJKLMNOPQRSTUVWXYZ".split("");

function pangram(text        )          {
  const upper = text.toUpperCase();
  return LETTERS.every((letter) => upper.includes(letter));
}

export { pangram };
