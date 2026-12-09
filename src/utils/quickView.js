// Event that opens the quick view window for one product.
export const QUICK_VIEW_EVENT = 'shop-quick-view';

export function openQuickView(productId) {
  window.dispatchEvent(new CustomEvent(QUICK_VIEW_EVENT, { detail: productId }));
}
