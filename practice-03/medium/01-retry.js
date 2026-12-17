import { delay } from "../easy/01-print-with-delay.js";
async function retry(fn, attempts, delayMs = 0) {
  let lastError;
  for (let i = 1; i <= attempts; i++) {
    try {
      return await fn();
    } catch (error) {
      lastError = error;
      console.log(`Попытка ${i} не удалась: ${error.message}`);
      if (i < attempts) await delay(delayMs);
    }
  }
  throw lastError;
}

export { retry };
