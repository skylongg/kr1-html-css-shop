import { useEffect, useRef, useState } from 'react';
import { useLocalStorage } from '../../hooks/useLocalStorage.js';
import { useProducts } from '../../hooks/useProducts.js';
import { CART_KEY, ORDERS_KEY, PROMO_KEY } from '../../storageKeys.js';
import {
  FREE_DELIVERY_FROM, OPEN_CART_EVENT,
  changeQuantity, getCartLines, getDeliveryPrice, getDiscount, removeItem, sumLines,
} from '../../utils/cart.js';
import { formatPrice } from '../../utils/format.js';
import CartItem from './CartItem.jsx';
import CheckoutForm from './CheckoutForm.jsx';
import PromoField from './PromoField.jsx';

// Imitation of sending the order: the backend is not connected yet.
const SENDING_DELAY = 1200;

// Cart panel on the right side of the screen.
// <dialog> with showModal() keeps the focus inside and closes on Esc.
export default function CartDrawer() {
  const [isOpen, setIsOpen] = useState(false);
  const dialogRef = useRef(null);

  // Any component can open the cart with the openCart() event.
  useEffect(() => {
    function handleOpen() {
      setIsOpen(true);
    }

    window.addEventListener(OPEN_CART_EVENT, handleOpen);
    return () => window.removeEventListener(OPEN_CART_EVENT, handleOpen);
  }, []);

  // Show or hide the dialog when the state changes.
  useEffect(() => {
    const dialog = dialogRef.current;

    if (isOpen && !dialog.open) {
      dialog.showModal();
    }
    if (!isOpen && dialog.open) {
      dialog.close();
    }
  }, [isOpen]);

  // A click on the dark background closes the panel.
  function handleClick(event) {
    if (event.target === dialogRef.current) {
      setIsOpen(false);
    }
  }

  return (
    <dialog
      className="cart-drawer"
      ref={dialogRef}
      aria-labelledby="cart-title"
      onClose={() => setIsOpen(false)}
      onClick={handleClick}
    >
      {/* The content (and the products request) appears only in the open panel */}
      {isOpen && <CartPanel onClose={() => setIsOpen(false)} />}
    </dialog>
  );
}

function CartPanel({ onClose }) {
  const [cart, setCart] = useLocalStorage(CART_KEY, []);
  const [, setOrders] = useLocalStorage(ORDERS_KEY, []);
  const [promo, setPromo] = useLocalStorage(PROMO_KEY, '');
  const { products, isLoading, error } = useProducts();
  // Step of the panel: 'cart', 'checkout' or 'done'.
  const [step, setStep] = useState('cart');
  const [delivery, setDelivery] = useState('pickup');
  const [lastOrder, setLastOrder] = useState(null);
  // Contact details of the order that is being sent now.
  const [sendingContact, setSendingContact] = useState(null);

  const lines = getCartLines(cart, products);
  const goodsSum = sumLines(lines);
  const deliveryPrice = getDeliveryPrice(goodsSum, delivery);
  const discount = getDiscount(goodsSum, promo);
  const total = goodsSum + deliveryPrice - discount;

  function placeOrder(contact) {
    const order = {
      id: Date.now(),
      date: new Date().toISOString(),
      items: lines.map((line) => ({
        id: line.product.id,
        title: line.product.title,
        price: line.product.price,
        quantity: line.quantity,
      })),
      goodsSum,
      deliveryPrice,
      promo,
      discount,
      total,
      delivery,
      ...contact,
    };

    setOrders((orders) => [order, ...orders]);
    setCart([]);
    setPromo('');
    setLastOrder(order);
    setStep('done');
  }

  // "Отправляем заказ…" for 1.2 s, then the order is saved.
  // If the panel is closed during sending, the timer is cleared and the cart stays.
  useEffect(() => {
    if (!sendingContact) {
      return;
    }
    const timer = setTimeout(() => {
      placeOrder(sendingContact);
      setSendingContact(null);
    }, SENDING_DELAY);
    return () => clearTimeout(timer);
  }, [sendingContact]);

  let body;
  if (step === 'done') {
    body = (
      <div className="cart-drawer__done" role="status">
        <p className="success-message">
          {lastOrder.name}, заказ № {String(lastOrder.id).slice(-6)} на сумму {formatPrice(lastOrder.total)} оформлен.
          Менеджер позвонит по номеру {lastOrder.phone} в течение рабочего дня.
        </p>
        <a className="button button--secondary" href="account.html#/orders">Мои заказы</a>
      </div>
    );
  } else if (isLoading) {
    body = <p role="status">Загрузка корзины…</p>;
  } else if (error) {
    body = <p role="alert">{error}</p>;
  } else if (lines.length === 0) {
    body = (
      <div className="cart-drawer__empty">
        <p>Корзина пуста. Добавьте товары из каталога.</p>
        <a className="button button--primary" href="catalog.html">Перейти в каталог</a>
      </div>
    );
  } else if (step === 'checkout') {
    body = (
      <CheckoutForm
        delivery={delivery}
        onDeliveryChange={setDelivery}
        isSending={sendingContact !== null}
        onSubmit={setSendingContact}
        onBack={() => setStep('cart')}
      />
    );
  } else {
    body = (
      <ul className="cart-drawer__list">
        {lines.map((line) => (
          <CartItem
            key={line.id}
            line={line}
            onQuantityChange={(id, quantity) => setCart((items) => changeQuantity(items, id, quantity))}
            onRemove={(id) => setCart((items) => removeItem(items, id))}
          />
        ))}
      </ul>
    );
  }

  const showTotal = step !== 'done' && lines.length > 0;

  return (
    <div className="cart-drawer__inner">
      <div className="cart-drawer__head">
        <h2 className="cart-drawer__title" id="cart-title">Корзина</h2>
        <button className="order-dialog__close" type="button" aria-label="Закрыть корзину" onClick={onClose}>
          &times;
        </button>
      </div>

      <div className="cart-drawer__body">{body}</div>

      {showTotal && (
        <div className="cart-drawer__footer">
          {goodsSum < FREE_DELIVERY_FROM && (
            <p className="cart-drawer__hint">
              До бесплатной доставки курьером: {formatPrice(FREE_DELIVERY_FROM - goodsSum)}
            </p>
          )}
          {step === 'cart' && <PromoField promo={promo} onApply={setPromo} />}
          <dl className="order-total">
            <div className="order-total__row">
              <dt>Товары</dt>
              <dd>{formatPrice(goodsSum)}</dd>
            </div>
            <div className="order-total__row">
              <dt>Доставка</dt>
              <dd>{formatPrice(deliveryPrice)}</dd>
            </div>
            {discount > 0 && (
              <div className="order-total__row">
                <dt>Скидка по промокоду {promo}</dt>
                <dd>−{formatPrice(discount)}</dd>
              </div>
            )}
            <div className="order-total__row order-total__row--main">
              <dt>Итого</dt>
              <dd>{formatPrice(total)}</dd>
            </div>
          </dl>

          {/* Different keys: React creates a new button instead of changing
              type="button" to "submit" during the click (it would send the form at once) */}
          {step === 'cart' ? (
            <button key="next" className="button button--primary cart-drawer__main" type="button" onClick={() => setStep('checkout')}>
              Оформить заказ
            </button>
          ) : (
            <button key="submit" className="button button--primary cart-drawer__main" type="submit" form="cart-checkout-form"
              disabled={sendingContact !== null}>
              {sendingContact ? 'Отправляем заказ…' : 'Подтвердить заказ'}
            </button>
          )}
        </div>
      )}

      {step === 'done' && (
        <div className="cart-drawer__footer">
          <button className="button button--primary cart-drawer__main" type="button" onClick={onClose}>
            Продолжить покупки
          </button>
        </div>
      )}
    </div>
  );
}
