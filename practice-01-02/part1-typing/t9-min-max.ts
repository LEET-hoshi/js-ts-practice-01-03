function minMax(numbers: readonly number[]): [number, number] {
  if (numbers.length === 0) throw new Error("Пустой массив");
  return [Math.min(...numbers), Math.max(...numbers)];
}

export { minMax };
