interface Counter {
  increment(): number;
  decrement(): number;
  reset(): void;
  getValue(): number;
}

function createCounter(start: number = 0): Counter {
  let value = start;
  return {
    increment() { value += 1; return value; },
    decrement() { value -= 1; return value; },
    reset() { value = start; },
    getValue() { return value; },
  };
}

function makeIdGenerator(prefix: string): () => string {
  let id = 0;
  return () => {
    id += 1;
    return `${prefix}-${id}`;
  };
}

const nextOrderId = makeIdGenerator("order");
nextOrderId(); // "order-1"
nextOrderId(); // "order-2"

export { createCounter, makeIdGenerator };
