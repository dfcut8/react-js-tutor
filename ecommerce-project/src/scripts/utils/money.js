export function displayMoney(amount) {
  return Math.round(amount / 100).toFixed(2);
}