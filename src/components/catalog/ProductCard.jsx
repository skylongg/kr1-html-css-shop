import { formatPrice } from '../../utils/format.js';
import AddToCartButton from '../cart/AddToCartButton.jsx';
import CompareButton from '../compare/CompareButton.jsx';
import FavoriteButton from '../favorites/FavoriteButton.jsx';
import QuickViewButton from './QuickViewButton.jsx';

// Badge text and card modifier for each label from products.json.
const LABELS = {
  hit: { text: 'Хит', modifier: 'product-card--featured' },
  new: { text: 'Новинка', modifier: 'product-card--new' },
  sale: { text: 'Скидка', modifier: 'product-card--discount' },
};

// One product card. The same BEM classes as the static cards.
// withCompare: show the "Сравнить" checkbox (only in the catalog).
export default function ProductCard({ product, withCompare }) {
  const label = product.isAvailable ? LABELS[product.label] : null;

  let className = 'product-card';
  if (!product.isAvailable) {
    className += ' product-card--sold-out';
  } else if (label) {
    className += ' ' + label.modifier;
  }

  return (
    <article className={className}>
      <div className="product-card__favorite">
        <FavoriteButton productId={product.id} />
      </div>
      <div className="product-card__quick">
        <QuickViewButton productId={product.id} />
      </div>
      {label && <span className="product-card__badge">{label.text}</span>}
      {!product.isAvailable && <span className="product-card__badge">Нет в наличии</span>}

      <img
        className="product-card__image"
        src={product.image}
        alt={product.alt}
        width="600"
        height="450"
        loading="lazy"
      />
      <p className="product-card__category">{product.category}</p>
      <h3 className="product-card__title">{product.title}</h3>
      <p className="product-card__description">{product.description}</p>
      <p className="product-card__rating">Рейтинг: {product.rating} из 5</p>
      <p className="product-card__price">
        Цена: {formatPrice(product.price)}
        {product.oldPrice && <del className="product-card__old-price">{formatPrice(product.oldPrice)}</del>}
      </p>

      <div className="product-card__actions">
        <a className="button button--secondary" href="product.html">Подробнее</a>
        <AddToCartButton productId={product.id} isAvailable={product.isAvailable} />
      </div>
      {withCompare && <CompareButton productId={product.id} />}
    </article>
  );
}
