function intersection(arr1                   , arr2                   )           {
  const result = arr1.filter((x, i) => arr2.includes(x) && arr1.indexOf(x) === i);
  if (result.length === 0) throw new Error("There is no intersection");
  return result;
}

export { intersection };
