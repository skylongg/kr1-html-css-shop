import { useLocalStorage } from '../../hooks/useLocalStorage.js';
import { useProducts } from '../../hooks/useProducts.js';
import { FAVORITES_KEY } from '../../storageKeys.js';
import ProductList from '../catalog/ProductList.jsx';

// Favorites section: cards of the saved products.
export default function FavoritesPage() {
  const [favorites, setFavorites] = useLocalStorage(FAVORITES_KEY, []);
  const { products, isLoading, error } = useProducts();
  const favoriteProducts = products.filter((product) => favorites.includes(product.id));

  if (isLoading) {
    return <p role="status">Загрузка избранного…</p>;
  }
  if (error) {
    return <p role="alert">{error}</p>;
  }
  if (favoriteProducts.length === 0) {
    return (
      <div className="account-card">
        <h2 className="account-card__title">Избранное</h2>
        <p>В избранном пока ничего нет. Нажмите на сердечко на карточке товара, чтобы сохранить его здесь.</p>
        <a className="button button--primary" href="catalog.html">Перейти в каталог</a>
      </div>
    );
  }

  return (
    <section>
      <div className="account__section-head">
        <h2 className="account-card__title">Избранное ({favoriteProducts.length})</h2>
        <button className="button button--secondary" type="button" onClick={() => setFavorites([])}>
          Очистить избранное
        </button>
      </div>
      <ProductList products={favoriteProducts} />
    </section>
  );
}
