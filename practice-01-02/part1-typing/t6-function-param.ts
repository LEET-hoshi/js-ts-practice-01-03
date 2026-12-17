type NumberTransform = (n: number) => number;

function applyToAll(numbers: readonly number[], fn: NumberTransform): number[] {
  return numbers.map(fn);
}

export { applyToAll };
