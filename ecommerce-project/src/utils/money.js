export function displayMoney(amount) {
  // could be a bug with rounding
  return (Math.round(amount, 2) / 100).toFixed(2);
}