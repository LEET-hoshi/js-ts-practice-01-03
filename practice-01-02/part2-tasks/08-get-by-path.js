function get(obj         , path        , defaultValue          )          {
  let current      = obj;
  for (const key of path.split(".")) {
    current = current?.[key];
    if (current === undefined) return defaultValue;
  }
  return current;
}

export { get };
