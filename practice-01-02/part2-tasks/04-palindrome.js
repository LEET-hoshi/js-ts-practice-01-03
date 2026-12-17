function isPalindrome(text        )          {
  const clean = text.toLowerCase().replace(/[^a-zа-яё0-9]/g, "");
  return clean === clean.split("").reverse().join("");
}

export { isPalindrome };
