import { useLocalStorage } from '../../hooks/useLocalStorage.js';
import { CART_KEY } from '../../storageKeys.js';
import { addItem, notifyAdded, openCart } from '../../utils/cart.js';

// "В корзину" button. If the product is already in the cart,
// the button opens the cart panel.
export default function AddToCartButton({ productId, isAvailable = true }) {
  const [cart, setCart] = useLocalStorage(CART_KEY, []);
  const cartItem = cart.find((item) => item.id === productId);

  if (!isAvailable) {
    return (
      <button className="button button--primary" type="button" disabled>
        Нет в наличии
      </button>
    );
  }

  if (cartItem) {
    return (
      <button className="button button--secondary" type="button" onClick={openCart}>
        В корзине: {cartItem.quantity} шт.
      </button>
    );
  }

  function handleAdd() {
    setCart((items) => addItem(items, productId));
    notifyAdded(productId);
  }

  return (
    <button className="button button--primary" type="button" onClick={handleAdd}>
      В корзину
    </button>
  );
}
