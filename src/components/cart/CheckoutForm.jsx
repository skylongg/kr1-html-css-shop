import { useState } from 'react';
import { useLocalStorage } from '../../hooks/useLocalStorage.js';
import { USER_KEY } from '../../storageKeys.js';
import { isValidPhone } from '../../utils/validation.js';
import Field from '../form/Field.jsx';

// Contact details for the order. A signed-in user gets the fields filled in.
export default function CheckoutForm({ delivery, onDeliveryChange, onSubmit, onBack }) {
  const [user] = useLocalStorage(USER_KEY, null);
  const [values, setValues] = useState({
    name: user ? user.name : '',
    phone: user ? user.phone : '',
    comment: '',
  });
  const [errors, setErrors] = useState({});

  function handleChange(event) {
    const { name, value } = event.target;
    setValues({ ...values, [name]: value });
    setErrors({ ...errors, [name]: '' });
  }

  function handleSubmit(event) {
    event.preventDefault();
    const newErrors = {};

    if (values.name.trim().length < 2) {
      newErrors.name = 'Введите имя, минимум 2 символа.';
    }
    if (!isValidPhone(values.phone)) {
      newErrors.phone = 'Введите телефон в формате +7 (900) 000-00-00.';
    }

    setErrors(newErrors);
    if (Object.keys(newErrors).length === 0) {
      onSubmit({ name: values.name.trim(), phone: values.phone.trim(), comment: values.comment.trim() });
    }
  }

  return (
    <form className="order-form cart-checkout" id="cart-checkout-form" onSubmit={handleSubmit} noValidate>
      <h3 className="cart-checkout__title">Оформление заказа</h3>

      <Field id="checkout-name" label="Имя" name="name" autoComplete="given-name" required
        value={values.name} error={errors.name} onChange={handleChange} />
      <Field id="checkout-phone" label="Телефон" name="phone" type="tel" autoComplete="tel" required
        placeholder="+7 (900) 000-00-00" value={values.phone} error={errors.phone} onChange={handleChange} />

      <fieldset className="order-form__group">
        <legend className="order-form__label">Способ получения</legend>
        <div className="choice">
          <label className="choice__item">
            <input className="choice__input" type="radio" name="delivery" value="pickup"
              checked={delivery === 'pickup'} onChange={() => onDeliveryChange('pickup')} />
            <span className="choice__text">Самовывоз <small>бесплатно</small></span>
          </label>
          <label className="choice__item">
            <input className="choice__input" type="radio" name="delivery" value="courier"
              checked={delivery === 'courier'} onChange={() => onDeliveryChange('courier')} />
            <span className="choice__text">Курьер <small>300 руб.</small></span>
          </label>
        </div>
      </fieldset>

      <Field id="checkout-comment" label="Комментарий" name="comment" multiline rows="2"
        placeholder="Например, удобное время для звонка" value={values.comment} onChange={handleChange} />

      <div className="order-form__actions">
        <button className="button button--secondary" type="button" onClick={onBack}>Назад к корзине</button>
      </div>
    </form>
  );
}
