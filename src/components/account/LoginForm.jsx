import { useState } from 'react';
import { validateProfile } from '../../utils/validation.js';
import Field from '../form/Field.jsx';

// Sign in without a password: the backend is not connected yet,
// the user data is saved only in this browser.
export default function LoginForm({ onLogin }) {
  const [values, setValues] = useState({ name: '', email: '', phone: '' });
  const [errors, setErrors] = useState({});

  function handleChange(event) {
    const { name, value } = event.target;
    setValues({ ...values, [name]: value });
    // The error disappears as soon as the user edits the field.
    setErrors({ ...errors, [name]: '' });
  }

  function handleSubmit(event) {
    event.preventDefault();
    const newErrors = validateProfile(values);
    setErrors(newErrors);

    if (Object.keys(newErrors).length === 0) {
      onLogin({ name: values.name.trim(), email: values.email.trim(), phone: values.phone.trim(), city: '' });
    }
  }

  return (
    <form className="account-card order-form" onSubmit={handleSubmit} noValidate>
      <h2 className="account-card__title">Вход в личный кабинет</h2>
      <p className="order-form__note">
        Учебный вход без пароля: данные сохраняются только в вашем браузере.
      </p>

      <Field id="login-name" label="Имя" name="name" autoComplete="given-name" required
        value={values.name} error={errors.name} onChange={handleChange} />
      <Field id="login-email" label="E-mail" name="email" type="email" autoComplete="email" required
        value={values.email} error={errors.email} onChange={handleChange} />
      <Field id="login-phone" label="Телефон" name="phone" type="tel" autoComplete="tel"
        placeholder="+7 (900) 000-00-00" value={values.phone} error={errors.phone} onChange={handleChange} />

      <button className="button button--primary" type="submit">Войти</button>
    </form>
  );
}
