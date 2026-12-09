import { useEffect, useState } from 'react';
import { getProducts } from '../../api/productsApi.js';
import { CART_ADDED_EVENT, openCart } from '../../utils/cart.js';

const SHOW_TIME = 4000;

// Notice at the bottom of the screen after "В корзину" (instead of alert()).
// It hides itself after 4 seconds.
export default function CartNotice() {
  const [title, setTitle] = useState('');

  // Wait for the event from AddToCartButton and find the product name
  useEffect(() => {
    function handleAdded(event) {
      getProducts()
        .then((products) => {
          const product = products.find((item) => item.id === event.detail);
          setTitle(product ? product.title : 'Товар');
        })
        .catch(() => setTitle('Товар'));
    }

    window.addEventListener(CART_ADDED_EVENT, handleAdded);
    return () => window.removeEventListener(CART_ADDED_EVENT, handleAdded);
  }, []);

  // The timer starts again for every new product
  useEffect(() => {
    if (!title) {
      return;
    }
    const timer = setTimeout(() => setTitle(''), SHOW_TIME);
    return () => clearTimeout(timer);
  }, [title]);

  function goToCart() {
    setTitle('');
    openCart();
  }

  // The live region is always on the page, so screen readers read the new text
  return (
    <div className="cart-notice" role="status">
      {title && (
        <div className="cart-notice__box">
          <p className="cart-notice__text">«{title}» добавлен в корзину</p>
          <button className="button button--primary cart-notice__button" type="button" onClick={goToCart}>
            Перейти в корзину
          </button>
          <button className="cart-notice__close" type="button" aria-label="Закрыть уведомление" onClick={() => setTitle('')}>
            &times;
          </button>
        </div>
      )}
    </div>
  );
}
