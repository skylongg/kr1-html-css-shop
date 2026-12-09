import { useEffect, useRef, useState } from 'react';
import { useProducts } from '../../hooks/useProducts.js';
import { formatPrice } from '../../utils/format.js';
import { QUICK_VIEW_EVENT } from '../../utils/quickView.js';
import AddToCartButton from '../cart/AddToCartButton.jsx';
import FavoriteButton from '../favorites/FavoriteButton.jsx';

// Quick view: the main information about a product in a <dialog>,
// without going to the product page. One window for the whole page.
export default function QuickView() {
  const [productId, setProductId] = useState(null);
  const dialogRef = useRef(null);

  // Any "eye" button sends the event with the product id
  useEffect(() => {
    function handleOpen(event) {
      setProductId(event.detail);
    }

    window.addEventListener(QUICK_VIEW_EVENT, handleOpen);
    return () => window.removeEventListener(QUICK_VIEW_EVENT, handleOpen);
  }, []);

  // showModal() keeps the focus inside the window, Esc closes it,
  // and after closing the browser returns the focus to the "eye" button
  useEffect(() => {
    const dialog = dialogRef.current;

    if (productId !== null && !dialog.open) {
      dialog.showModal();
    }
    if (productId === null && dialog.open) {
      dialog.close();
    }
  }, [productId]);

  // A click on the dark background closes the window
  function handleClick(event) {
    if (event.target === dialogRef.current) {
      setProductId(null);
    }
  }

  return (
    <dialog
      className="order-dialog quick-view"
      ref={dialogRef}
      aria-labelledby="quick-view-title"
      onClose={() => setProductId(null)}
      onClick={handleClick}
    >
      <div className="order-dialog__inner">
        <button className="order-dialog__close" type="button" aria-label="Закрыть быстрый просмотр" onClick={() => setProductId(null)}>
          &times;
        </button>
        {productId !== null && <QuickViewContent productId={productId} />}
      </div>
    </dialog>
  );
}

function QuickViewContent({ productId }) {
  const { products, isLoading, error } = useProducts();
  const product = products.find((item) => item.id === productId);

  if (isLoading) {
    return <p role="status">Загрузка товара…</p>;
  }
  if (error || !product) {
    return <p role="alert">Не удалось загрузить товар. Попробуйте ещё раз.</p>;
  }

  return (
    <div className="quick-view__body">
      <img className="quick-view__image" src={product.image} alt={product.alt} width="600" height="450" />

      <div className="quick-view__info">
        <p className="product-card__category">{product.category}</p>
        <h2 className="quick-view__title" id="quick-view-title">{product.title}</h2>
        <p className="product-card__rating">Рейтинг: {product.rating} из 5</p>
        <p className="quick-view__description">{product.description}</p>

        <dl className="quick-view__facts">
          <div>
            <dt>Наличие</dt>
            <dd className={product.isAvailable ? 'quick-view__stock' : 'quick-view__stock quick-view__stock--none'}>
              {product.isAvailable ? 'В наличии' : 'Нет в наличии'}
            </dd>
          </div>
          <div>
            <dt>Гарантия</dt>
            <dd>{product.warranty} мес.</dd>
          </div>
          <div>
            <dt>Доставка</dt>
            <dd>1–3 дня</dd>
          </div>
        </dl>

        <p className="quick-view__price">
          {formatPrice(product.price)}
          {product.oldPrice && <del className="product-card__old-price">{formatPrice(product.oldPrice)}</del>}
        </p>

        <div className="quick-view__actions">
          <AddToCartButton productId={product.id} isAvailable={product.isAvailable} />
          <FavoriteButton productId={product.id} withText />
          <a className="button button--secondary" href="product.html">Подробнее о товаре</a>
        </div>
      </div>
    </div>
  );
}
