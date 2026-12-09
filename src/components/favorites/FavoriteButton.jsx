import { useLocalStorage } from '../../hooks/useLocalStorage.js';
import { FAVORITES_KEY } from '../../storageKeys.js';
import { HeartIcon } from '../icons.jsx';

// Heart button: adds the product to favorites or removes it.
// aria-pressed tells a screen reader whether the button is on.
export default function FavoriteButton({ productId, withText }) {
  const [favorites, setFavorites] = useLocalStorage(FAVORITES_KEY, []);
  const isFavorite = favorites.includes(productId);

  function toggleFavorite() {
    setFavorites((ids) => (ids.includes(productId)
      ? ids.filter((id) => id !== productId)
      : [...ids, productId]));
  }

  // Round icon button or a usual button with text (product page).
  let className = withText ? 'button button--secondary favorite-text-button' : 'favorite-button';
  if (isFavorite) {
    className += withText ? ' favorite-text-button--active' : ' favorite-button--active';
  }

  return (
    <button
      className={className}
      type="button"
      aria-pressed={isFavorite}
      aria-label={withText ? undefined : 'В избранное'}
      title={isFavorite ? 'Убрать из избранного' : 'Добавить в избранное'}
      onClick={toggleFavorite}
    >
      <HeartIcon filled={isFavorite} />
      {withText && 'В избранное'}
    </button>
  );
}
