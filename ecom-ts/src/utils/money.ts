export function displayMoney(amount: number): string {
  // could be a bug with rounding
  return (Math.round(amount) / 100).toFixed(2);
}
