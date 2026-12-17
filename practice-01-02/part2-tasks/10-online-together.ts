type Interval = [number, number];

function onlineTogether(user1: readonly Interval[], user2: readonly Interval[]): Interval[] {
  const result: Interval[] = [];
  for (const [start1, end1] of user1) {
    for (const [start2, end2] of user2) {
      const start = Math.max(start1, start2);
      const end = Math.min(end1, end2);
      if (start < end) result.push([start, end]);
    }
  }
  return result;
}

export { onlineTogether };
