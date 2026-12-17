function formatPrice(price: number, currency: string = "₽"): string {
  return `${price.toFixed(2)} ${currency}`;
}

function isAdult(age: number): boolean {
  return age >= 18;
}

function greet(name: string, greeting?: string): string {
  return `${greeting ?? "Привет"}, ${name}!`;
}

export { formatPrice, isAdult, greet };
