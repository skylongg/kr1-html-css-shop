// Price with spaces and currency: 2500 -> "2 500 руб."
export function formatPrice(price) {
  return price.toLocaleString('ru-RU') + ' руб.';
}

// Word form for a number: 1 товар, 2 товара, 5 товаров.
export function plural(count, one, few, many) {
  const lastTwo = count % 100;
  const last = count % 10;

  if (lastTwo >= 11 && lastTwo <= 14) {
    return many;
  }
  if (last === 1) {
    return one;
  }
  if (last >= 2 && last <= 4) {
    return few;
  }
  return many;
}
