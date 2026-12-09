// Получаем форму заявки.
const orderForm = document.getElementById('order-form');

// Получаем сообщение об успешной отправке.
const successMessage = document.getElementById('success-message');

// Show the error text under the field.
function showError(field) {
  field.setAttribute('aria-invalid', 'true');

  const error = document.getElementById(field.id + '-error');
  if (error) {
    error.textContent = field.dataset.error;
  }
}

// Hide the error text under the field.
function hideError(field) {
  field.removeAttribute('aria-invalid');

  const error = document.getElementById(field.id + '-error');
  if (error) {
    error.textContent = '';
  }
}

// Number with spaces: 12500 -> "12 500".
function formatNumber(value) {
  return value.toLocaleString('ru-RU');
}

// Phone mask: digits are shown as +7 (900) 123-45-67 while typing.
// "+79001234567", "8 900 123 45 67" and "9001234567" give the same result.
function formatPhone(value) {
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

const phoneInput = document.getElementById('order-phone');

if (phoneInput) {
  phoneInput.addEventListener('input', (event) => {
    // While deleting the text is not changed, so Backspace works as usual
    if (event.inputType && event.inputType.startsWith('delete')) {
      return;
    }

    phoneInput.value = formatPhone(phoneInput.value);
  });

  // After leaving the field the number is formatted completely
  phoneInput.addEventListener('blur', () => {
    phoneInput.value = formatPhone(phoneInput.value);
  });
}

// The request form is on order.html.
// Products are ordered through the cart (React), see src/components/cart.
if (orderForm) {
  // Hide the error as soon as the field is filled correctly.
  orderForm.addEventListener('input', (event) => {
    if (event.target.checkValidity()) {
      hideError(event.target);
    }
  });

  // Clear errors and the message when the form is reset.
  orderForm.addEventListener('reset', () => {
    Array.from(orderForm.elements).forEach(hideError);
    successMessage.hidden = true;
  });

  // Обрабатываем отправку формы.
  orderForm.addEventListener('submit', (event) => {
    // Отменяем стандартную отправку формы,
    // потому что backend пока не подключён.
    event.preventDefault();

    // Fields that the browser checks (required, type, pattern).
    const fields = Array.from(orderForm.elements).filter((field) => field.willValidate);
    const invalidFields = fields.filter((field) => !field.checkValidity());

    fields.forEach(hideError);
    invalidFields.forEach(showError);

    // Move focus to the first field with an error.
    if (invalidFields.length > 0) {
      invalidFields[0].focus();
      return;
    }

    // Очищаем форму.
    orderForm.reset();

    // Показываем сообщение об успешной отправке.
    successMessage.hidden = false;
  });
}

// ===============================
// Practice 15: JavaScript basics
// The product object comes from js/data.js.
// ===============================

console.log('Файл main.js подключён');
console.table(product);

// Data types of the product properties.
console.log('title:', typeof product.title); // string
console.log('price:', typeof product.price); // number
console.log('isAvailable:', typeof product.isAvailable); // boolean
console.log('product:', typeof product); // object

// Price with spaces and currency: 2500 -> "2 500 руб."
function formatPrice(price) {
  return formatNumber(price) + ' руб.';
}

// Discount in rubles.
function calculateDiscount(price, discountPercent) {
  return price * discountPercent / 100;
}

// Price after the discount.
function calculateFinalPrice(price, discountPercent) {
  return price - calculateDiscount(price, discountPercent);
}

// Status text for the product card.
function getProductStatus(item) {
  if (!item.isAvailable) {
    return 'Нет в наличии';
  }

  if (item.discountPercent > 0) {
    return 'В наличии, скидка ' + item.discountPercent + '%';
  }

  return 'В наличии';
}

// Short description in one line.
function createProductSummary(item) {
  const finalPrice = calculateFinalPrice(item.price, item.discountPercent);
  const status = getProductStatus(item);

  return item.title + ', ' + formatPrice(finalPrice) + ' Статус: ' + status + '.';
}

// Results of the functions.
console.log('Цена:', formatPrice(product.price));
console.log('Скидка:', formatPrice(calculateDiscount(product.price, product.discountPercent)));
console.log('Цена со скидкой:', formatPrice(calculateFinalPrice(product.price, product.discountPercent)));
console.log('Статус:', getProductStatus(product));
console.log(createProductSummary(product));

// Arithmetic operators: + - * / %
const count = 2;
const deliveryPrice = 300;
const finalPrice = calculateFinalPrice(product.price, product.discountPercent);
const goodsSum = finalPrice * count; // *
const orderSum = goodsSum + deliveryPrice; // +
const saving = product.price - finalPrice; // -
const monthlyPayment = orderSum / 4; // /
const remainder = count % 2; // %

console.log('Товары, 2 шт.:', formatPrice(goodsSum));
console.log('Заказ с доставкой:', formatPrice(orderSum));
console.log('Экономия на одной колонке:', formatPrice(saving));
console.log('Платёж в рассрочку на 4 месяца:', formatPrice(monthlyPayment));
console.log('Остаток от деления 2 % 2:', remainder);

// Comparison operators: > < >= <= === !==
console.log('Дороже 2000 руб.?', product.price > 2000);
console.log('Товары дешевле 5000 руб.?', goodsSum < 5000);
console.log('Рейтинг не ниже 4.5?', product.rating >= 4.5);
console.log('Не больше 10 штук?', count <= 10);
console.log('Чётное количество?', remainder === 0);
console.log('Есть скидка?', product.discountPercent !== 0);

// Logical operators: && || !
const canOrder = product.isAvailable && count <= 10;
const hasBenefit = product.discountPercent > 0 || goodsSum >= 5000;
const isOldModel = !product.isNew;

console.log('Можно заказать?', canOrder);
console.log('Есть скидка или бесплатная доставка?', hasBenefit);
console.log('Не новинка?', isOldModel);
