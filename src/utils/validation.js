const EMAIL_PATTERN = /^[^\s@]+@[^\s@]+\.[^\s@]+$/;
const PHONE_PATTERN = /^\+7 \(\d{3}\) \d{3}-\d{2}-\d{2}$/;

export function isValidEmail(value) {
  return EMAIL_PATTERN.test(value.trim());
}

export function isValidPhone(value) {
  return PHONE_PATTERN.test(value.trim());
}

// Errors of the profile form: { fieldName: 'text' }.
// The phone is optional, it is checked only when filled.
export function validateProfile(values) {
  const errors = {};

  if (values.name.trim().length < 2) {
    errors.name = 'Введите имя, минимум 2 символа.';
  }
  if (!isValidEmail(values.email)) {
    errors.email = 'Введите e-mail в формате example@mail.ru.';
  }
  if (values.phone && !isValidPhone(values.phone)) {
    errors.phone = 'Введите телефон в формате +7 (900) 000-00-00.';
  }

  return errors;
}
