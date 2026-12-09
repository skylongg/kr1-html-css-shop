const EMAIL_PATTERN = /^[^\s@]+@[^\s@]+\.[^\s@]+$/;
const PHONE_PATTERN = /^\+7 \(\d{3}\) \d{3}-\d{2}-\d{2}$/;

export function isValidEmail(value) {
  return EMAIL_PATTERN.test(value.trim());
}

export const PHONE_ERROR = 'Введите номер полностью: 10 цифр после +7.';

export function isValidPhone(value) {
  return PHONE_PATTERN.test(value.trim());
}

// Phone in the format +7 (900) 123-45-67, as js/main.js does on the site.
// Accepts 89001234567, +79001234567, 9001234567 and numbers with spaces.
export function formatPhone(value) {
  let digits = value.replace(/\D/g, '');

  if (digits === '') {
    return '';
  }

  // The first 7 or 8 is the country code, it is always shown as +7
  if (digits[0] === '7' || digits[0] === '8') {
    digits = digits.slice(1);
  }

  digits = digits.slice(0, 10);

  let result = '+7 (' + digits.slice(0, 3);
  if (digits.length > 3) {
    result += ') ' + digits.slice(3, 6);
  }
  if (digits.length > 6) {
    result += '-' + digits.slice(6, 8);
  }
  if (digits.length > 8) {
    result += '-' + digits.slice(8, 10);
  }

  return result;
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
    errors.phone = PHONE_ERROR;
  }

  return errors;
}
