function get(obj: unknown, path: string, defaultValue?: unknown): unknown {
  let current: any = obj;
  for (const key of path.split(".")) {
    current = current?.[key];
    if (current === undefined) return defaultValue;
  }
  return current;
}

export { get };
