import { useState } from 'react';
import { PROMO_CODE, PROMO_DISCOUNT } from '../../utils/cart.js';

const SUCCESS_TEXT = `Промокод применён: скидка ${PROMO_DISCOUNT}%.`;

// Promo code in the cart. The applied code is kept by the cart panel.
export default function PromoField({ promo, onApply }) {
  const [code, setCode] = useState(promo);
  const [message, setMessage] = useState(promo ? SUCCESS_TEXT : '');
  const [isError, setIsError] = useState(false);

  function applyCode() {
    const value = code.trim().toUpperCase();

    if (value === PROMO_CODE) {
      onApply(value);
      setMessage(SUCCESS_TEXT);
      setIsError(false);
    } else {
      onApply('');
      setMessage(value ? 'Такого промокода нет.' : 'Введите промокод.');
      setIsError(true);
    }
  }

  // Enter in the field applies the code
  function handleKeyDown(event) {
    if (event.key === 'Enter') {
      event.preventDefault();
      applyCode();
    }
  }

  return (
    <div className="cart-promo">
      <label className="order-form__label" htmlFor="cart-promo">Промокод</label>
      <div className="promo">
        <input
          className="order-form__input promo__input"
          id="cart-promo"
          type="text"
          placeholder="Например, SHOP10"
          autoComplete="off"
          value={code}
          aria-describedby="cart-promo-message"
          onChange={(event) => setCode(event.target.value)}
          onKeyDown={handleKeyDown}
        />
        <button className="button button--secondary" type="button" onClick={applyCode}>Применить</button>
      </div>
      <p
        className={'promo__message ' + (isError ? 'promo__message--error' : 'promo__message--success')}
        id="cart-promo-message"
        role="status"
      >
        {message}
      </p>
    </div>
  );
}
