// Delivery rules and the promo code. Earlier they were in the order dialog
// on the home page, now the products are ordered through the cart.
export const COURIER_PRICE = 300;
export const FREE_DELIVERY_FROM = 5000;
export const PROMO_CODE = 'SHOP10';
export const PROMO_DISCOUNT = 10;

// Event that asks the cart panel to open (it can be sent from any component).
export const OPEN_CART_EVENT = 'shop-open-cart';

export function openCart() {
  window.dispatchEvent(new Event(OPEN_CART_EVENT));
}

// Event after "В корзину": the notice at the bottom of the screen shows it.
export const CART_ADDED_EVENT = 'shop-cart-added';

export function notifyAdded(productId) {
  window.dispatchEvent(new CustomEvent(CART_ADDED_EVENT, { detail: productId }));
}

// Cart in localStorage: [{ id, quantity }]. Here it is joined with the products.
export function getCartLines(cart, products) {
  return cart
    .map((item) => ({ ...item, product: products.find((product) => product.id === item.id) }))
    .filter((line) => line.product);
}

// Total number of items, for the counter in the header.
export function countItems(cart) {
  return cart.reduce((sum, item) => sum + item.quantity, 0);
}

// Cost of the products: price × quantity for every line.
export function sumLines(lines) {
  return lines.reduce((sum, line) => sum + line.product.price * line.quantity, 0);
}

export function getDeliveryPrice(goodsSum, delivery) {
  return delivery === 'courier' && goodsSum < FREE_DELIVERY_FROM ? COURIER_PRICE : 0;
}

// Discount in rubles: 10% of the products with the promo code.
export function getDiscount(goodsSum, promo) {
  return promo === PROMO_CODE ? Math.round(goodsSum * PROMO_DISCOUNT / 100) : 0;
}

// Add one item; a product that is already in the cart gets +1.
export function addItem(cart, id) {
  if (cart.some((item) => item.id === id)) {
    return cart.map((item) => (item.id === id ? { ...item, quantity: item.quantity + 1 } : item));
  }
  return [...cart, { id, quantity: 1 }];
}

// Set the quantity from 1 to 10.
export function changeQuantity(cart, id, quantity) {
  const safeQuantity = Math.min(Math.max(quantity, 1), 10);
  return cart.map((item) => (item.id === id ? { ...item, quantity: safeQuantity } : item));
}

export function removeItem(cart, id) {
  return cart.filter((item) => item.id !== id);
}
