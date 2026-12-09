import { formatPrice } from '../../utils/format.js';

// One line in the cart: picture, name, quantity and price.
export default function CartItem({ line, onQuantityChange, onRemove }) {
  const { product, quantity } = line;

  return (
    <li className="cart-item">
      <img className="cart-item__image" src={product.image} alt={product.alt} width="80" height="60" />
      <div className="cart-item__info">
        <p className="cart-item__title">{product.title}</p>
        <p className="cart-item__price">{formatPrice(product.price)} за шт.</p>
      </div>

      <div className="quantity cart-item__quantity">
        <button
          className="button button--secondary quantity__button"
          type="button"
          aria-label={'Уменьшить количество: ' + product.title}
          disabled={quantity <= 1}
          onClick={() => onQuantityChange(product.id, quantity - 1)}
        >
          &minus;
        </button>
        <span className="cart-item__count" aria-label={'Количество: ' + quantity}>{quantity}</span>
        <button
          className="button button--secondary quantity__button"
          type="button"
          aria-label={'Увеличить количество: ' + product.title}
          disabled={quantity >= 10}
          onClick={() => onQuantityChange(product.id, quantity + 1)}
        >
          +
        </button>
      </div>

      <p className="cart-item__sum">{formatPrice(product.price * quantity)}</p>
      <button
        className="cart-item__remove"
        type="button"
        aria-label={'Удалить из корзины: ' + product.title}
        onClick={() => onRemove(product.id)}
      >
        &times;
      </button>
    </li>
  );
}
