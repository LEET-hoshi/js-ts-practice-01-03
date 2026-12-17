function intersection(arr1: readonly number[], arr2: readonly number[]): number[] {
  const result = arr1.filter((x, i) => arr2.includes(x) && arr1.indexOf(x) === i);
  if (result.length === 0) throw new Error("There is no intersection");
  return result;
}

export { intersection };
