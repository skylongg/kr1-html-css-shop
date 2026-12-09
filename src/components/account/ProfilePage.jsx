import { useState } from 'react';
import { validateProfile } from '../../utils/validation.js';
import Field from '../form/Field.jsx';

// Profile: the user can change the data and save it.
export default function ProfilePage({ user, onSave }) {
  const [values, setValues] = useState(user);
  const [errors, setErrors] = useState({});
  const [message, setMessage] = useState('');

  function handleChange(event) {
    const { name, value } = event.target;
    setValues({ ...values, [name]: value });
    setErrors({ ...errors, [name]: '' });
    setMessage('');
  }

  function handleSubmit(event) {
    event.preventDefault();
    const newErrors = validateProfile(values);
    setErrors(newErrors);

    if (Object.keys(newErrors).length === 0) {
      onSave(values);
      setMessage('Данные сохранены.');
    }
  }

  return (
    <form className="account-card order-form" onSubmit={handleSubmit} noValidate>
      <h2 className="account-card__title">Профиль</h2>

      <Field id="profile-name" label="Имя" name="name" autoComplete="given-name" required
        value={values.name} error={errors.name} onChange={handleChange} />
      <Field id="profile-email" label="E-mail" name="email" type="email" autoComplete="email" required
        value={values.email} error={errors.email} onChange={handleChange} />
      <Field id="profile-phone" label="Телефон" name="phone" type="tel" autoComplete="tel"
        placeholder="+7 (900) 000-00-00" value={values.phone} error={errors.phone} onChange={handleChange} />
      <Field id="profile-city" label="Город доставки" name="city" autoComplete="address-level2"
        placeholder="Например, Москва" value={values.city} onChange={handleChange} />

      <button className="button button--primary" type="submit">Сохранить</button>
      <p className="account-card__message" role="status">{message}</p>
    </form>
  );
}
