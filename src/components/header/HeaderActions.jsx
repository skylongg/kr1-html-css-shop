import { useLocalStorage } from '../../hooks/useLocalStorage.js';
import { FAVORITES_KEY, USER_KEY } from '../../storageKeys.js';
import { HeartIcon, UserIcon } from '../icons.jsx';
import { plural } from '../../utils/format.js';

// Icon links in the header.
export default function HeaderActions() {
  const [user] = useLocalStorage(USER_KEY, null);
  const [favorites] = useLocalStorage(FAVORITES_KEY, []);

  const accountLabel = user ? 'Личный кабинет: ' + user.name : 'Войти в личный кабинет';
  const favoritesLabel = 'Избранное: ' + favorites.length + ' ' + plural(favorites.length, 'товар', 'товара', 'товаров');

  return (
    <>
      <a className="header-actions__link" href="account.html" aria-label={accountLabel} title={accountLabel}>
        <UserIcon />
      </a>
      <a className="header-actions__link" href="account.html#/favorites" aria-label={favoritesLabel} title={favoritesLabel}>
        <HeartIcon />
        {favorites.length > 0 && <span className="header-actions__count" aria-hidden="true">{favorites.length}</span>}
      </a>
    </>
  );
}
