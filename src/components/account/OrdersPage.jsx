import { useLocalStorage } from '../../hooks/useLocalStorage.js';
import { CART_KEY, ORDERS_KEY } from '../../storageKeys.js';
import { addItem, openCart } from '../../utils/cart.js';
import { formatPrice } from '../../utils/format.js';

// Orders section: orders made in the cart panel.
export default function OrdersPage() {
  const [orders] = useLocalStorage(ORDERS_KEY, []);
  const [, setCart] = useLocalStorage(CART_KEY, []);

  // Put the products of an old order into the cart again.
  function repeatOrder(order) {
    setCart((cart) => {
      let newCart = cart;
      order.items.forEach((item) => {
        for (let i = 0; i < item.quantity; i++) {
          newCart = addItem(newCart, item.id);
        }
      });
      return newCart;
    });
    openCart();
  }

  if (orders.length === 0) {
    return (
      <div className="account-card">
        <h2 className="account-card__title">Мои заказы</h2>
        <p>Заказов пока нет. Добавьте товары в корзину и оформите заказ.</p>
        <a className="button button--primary" href="catalog.html">Перейти в каталог</a>
      </div>
    );
  }

  return (
    <section>
      <h2 className="account-card__title">Мои заказы ({orders.length})</h2>
      <ul className="orders-list">
        {orders.map((order) => (
          <li className="account-card order-card" key={order.id}>
            <div className="order-card__head">
              <h3 className="order-card__title">Заказ № {String(order.id).slice(-6)}</h3>
              <span className="order-card__status">Принят</span>
            </div>
            <p className="order-card__date">
              {new Date(order.date).toLocaleString('ru-RU', { day: 'numeric', month: 'long', year: 'numeric', hour: '2-digit', minute: '2-digit' })}
              {' · '}
              {order.delivery === 'courier' ? 'курьер' : 'самовывоз'}
            </p>
            <ul className="order-card__items">
              {order.items.map((item) => (
                <li key={item.id}>
                  {item.title} × {item.quantity} — {formatPrice(item.price * item.quantity)}
                </li>
              ))}
            </ul>
            {order.discount > 0 && <p>Скидка по промокоду {order.promo}: −{formatPrice(order.discount)}</p>}
            <p className="order-card__total">Итого: {formatPrice(order.total)}</p>
            <button className="button button--secondary" type="button" onClick={() => repeatOrder(order)}>
              Повторить заказ
            </button>
          </li>
        ))}
      </ul>
    </section>
  );
}
