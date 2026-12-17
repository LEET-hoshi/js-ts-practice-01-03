function isPalindrome(text: string): boolean {
  const clean = text.toLowerCase().replace(/[^a-zа-яё0-9]/g, "");
  return clean === clean.split("").reverse().join("");
}

export { isPalindrome };
