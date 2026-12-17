import { delay } from "../easy/01-print-with-delay.js";
async function pollUntil(fn, isDone, intervalMs, maxAttempts) {
  for (let i = 1; i <= maxAttempts; i++) {
    const value = await fn();
    if (isDone(value)) return value;
    if (i < maxAttempts) await delay(intervalMs);
  }
  throw new Error(`Не дождались за ${maxAttempts} попыток`);
}

export { pollUntil };
