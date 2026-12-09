import { useLocalStorage } from '../../hooks/useLocalStorage.js';
import { CART_KEY, FAVORITES_KEY, USER_KEY } from '../../storageKeys.js';
import { countItems, openCart } from '../../utils/cart.js';
import { plural } from '../../utils/format.js';
import { CartIcon, HeartIcon, UserIcon } from '../icons.jsx';

// Icon links in the header.
export default function HeaderActions() {
  const [user] = useLocalStorage(USER_KEY, null);
  const [favorites] = useLocalStorage(FAVORITES_KEY, []);
  const [cart] = useLocalStorage(CART_KEY, []);
  const cartCount = countItems(cart);

  const accountLabel = user ? 'Личный кабинет: ' + user.name : 'Войти в личный кабинет';
  const favoritesLabel = 'Избранное: ' + favorites.length + ' ' + plural(favorites.length, 'товар', 'товара', 'товаров');
  const cartLabel = 'Корзина: ' + cartCount + ' ' + plural(cartCount, 'товар', 'товара', 'товаров');

  return (
    <>
      <a className="header-actions__link header-actions__link--account" href="account.html" aria-label={accountLabel} title={accountLabel}>
        <UserIcon />
      </a>
      <a className="header-actions__link" href="catalog.html?favorites=1" aria-label={favoritesLabel} title={favoritesLabel}>
        <HeartIcon />
        {favorites.length > 0 && <span className="header-actions__count" aria-hidden="true">{favorites.length}</span>}
      </a>
      <button className="header-actions__link" type="button" aria-label={cartLabel} title={cartLabel} onClick={openCart}>
        <CartIcon />
        {cartCount > 0 && <span className="header-actions__count" aria-hidden="true">{cartCount}</span>}
      </button>
    </>
  );
}
