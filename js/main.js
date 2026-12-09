// Получаем модальное окно по id.
const orderDialog = document.getElementById('order-dialog');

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

// Sample backend on Go (backend/handlers.go). It is not a real server:
// on a click the browser console shows which Go function the backend
// would call, its code and the result.
let goSource = null;

// Code of one Go function (with its comment) from backend/handlers.go.
function getGoFunction(name) {
  if (!goSource) {
    goSource = fetch('backend/handlers.go').then((response) => response.text());
  }

  return goSource.then((text) => {
    const start = text.indexOf('// ' + name + ' ');
    const end = text.indexOf('\n}\n', start);
    return text.slice(start, end + 2);
  });
}

// Prints the Go function and its result to the browser console.
function logBackend(request, name, result) {
  getGoFunction(name)
    .catch(() => 'Код функции — в файле backend/handlers.go')
    .then((code) => {
      console.group('Go backend: ' + request + ' → ' + name + '()');
      console.log(code);
      console.log('Результат:', result);
      console.groupEnd();
    });
}

// The dialog exists only on index.html.
if (orderDialog) {
  // Delivery and promo code settings.
  const COURIER_PRICE = 300;
  const FREE_DELIVERY_FROM = 5000;
  const PROMO_CODE = 'SHOP10';
  const PROMO_DISCOUNT = 10;

  // Получаем все кнопки «Заказать».
  const orderButtons = document.querySelectorAll('[data-product]');

  // Close buttons: the cross, "Закрыть" and "Продолжить покупки".
  const closeButtons = document.querySelectorAll('[data-close-dialog]');

  // Получаем скрытое поле, в которое будет записан выбранный товар.
  const selectedProductInput = document.getElementById('selected-product');

  // Product name and price shown in the dialog.
  const dialogProduct = document.getElementById('order-dialog-product');
  const dialogPrice = document.getElementById('order-dialog-price');

  // Quantity: input and the "−" / "+" buttons.
  const quantityInput = document.getElementById('order-quantity');
  const quantityButtons = document.querySelectorAll('.quantity__button');

  // Promo code.
  const promoInput = document.getElementById('order-promo');
  const promoButton = document.getElementById('apply-promo');
  const promoMessage = document.getElementById('order-promo-message');

  // Total block.
  const totalGoods = document.getElementById('total-goods');
  const totalDelivery = document.getElementById('total-delivery');
  const totalDiscount = document.getElementById('total-discount');
  const totalSum = document.getElementById('total-sum');

  // Price of the selected product and the discount in percent.
  let productPrice = 0;
  let discountPercent = 0;

  // Count the order total and show it in the dialog.
  function updateTotal() {
    const quantity = Number(quantityInput.value);
    const goods = productPrice * quantity;
    const isCourier = orderForm.elements.delivery.value === 'courier';
    const delivery = isCourier && goods < FREE_DELIVERY_FROM ? COURIER_PRICE : 0;
    const discount = Math.round(goods * discountPercent / 100);
    const sum = goods + delivery - discount;

    totalGoods.textContent = formatNumber(goods);
    totalDelivery.textContent = formatNumber(delivery);
    totalDiscount.textContent = formatNumber(discount);
    totalSum.textContent = formatNumber(sum);

    // "−" is disabled at 1 item, "+" is disabled at 10 items.
    quantityButtons[0].disabled = quantity <= Number(quantityInput.min);
    quantityButtons[1].disabled = quantity >= Number(quantityInput.max);

    return sum;
  }

  // Перебираем все кнопки «Заказать».
  orderButtons.forEach((button) => {
    button.addEventListener('click', () => {
      // Получаем название и цену товара из data-атрибутов.
      const productName = button.dataset.product;
      productPrice = Number(button.dataset.price);

      // Записываем название товара в скрытое поле формы и в окно.
      selectedProductInput.value = productName;
      dialogProduct.textContent = productName;
      dialogPrice.textContent = formatNumber(productPrice);

      updateTotal();

      // Открываем модальное окно.
      orderDialog.showModal();

      logBackend('POST /api/click', 'HandleClick', 'Открыта форма заказа: ' + productName);
    });
  });

  // "−" and "+" change the quantity by data-step.
  quantityButtons.forEach((button) => {
    button.addEventListener('click', () => {
      const newValue = Number(quantityInput.value) + Number(button.dataset.step);

      if (newValue >= Number(quantityInput.min) && newValue <= Number(quantityInput.max)) {
        quantityInput.value = newValue;
      }

      updateTotal();
    });
  });

  // Typed quantity is kept between 1 and 10.
  quantityInput.addEventListener('change', () => {
    const min = Number(quantityInput.min);
    const max = Number(quantityInput.max);
    const value = Math.round(Number(quantityInput.value)) || min;

    quantityInput.value = Math.min(Math.max(value, min), max);
    updateTotal();
  });

  // Delivery choice changes the total.
  orderForm.addEventListener('change', (event) => {
    if (event.target.name === 'delivery') {
      updateTotal();
    }
  });

  // Check the promo code.
  function applyPromo() {
    const code = promoInput.value.trim().toUpperCase();

    if (code === PROMO_CODE) {
      discountPercent = PROMO_DISCOUNT;
      promoMessage.textContent = 'Промокод применён: скидка ' + PROMO_DISCOUNT + '%.';
      promoMessage.className = 'promo__message promo__message--success';
    } else {
      discountPercent = 0;
      promoMessage.textContent = code ? 'Такого промокода нет.' : 'Введите промокод.';
      promoMessage.className = 'promo__message promo__message--error';
    }

    updateTotal();

    if (code) {
      logBackend('POST /api/promo', 'CheckPromo', discountPercent);
    }
  }

  promoButton.addEventListener('click', applyPromo);

  // Enter in the promo field applies the code instead of sending the form.
  promoInput.addEventListener('keydown', (event) => {
    if (event.key === 'Enter') {
      event.preventDefault();
      applyPromo();
    }
  });

  // The promo code and the discount are removed when the form is cleared.
  orderForm.addEventListener('reset', () => {
    discountPercent = 0;
    promoMessage.textContent = '';
  });

  // "Очистить" clears the fields but keeps the dialog open.
  document.getElementById('clear-order-form').addEventListener('click', () => {
    orderForm.reset();
    updateTotal();
  });

  // Закрываем модальное окно по кнопкам.
  closeButtons.forEach((button) => {
    button.addEventListener('click', () => {
      orderDialog.close();
    });
  });

  // Close the dialog on a click on the dark background.
  orderDialog.addEventListener('click', (event) => {
    if (event.target === orderDialog) {
      orderDialog.close();
    }
  });

  // After closing, clear the form and show it again.
  orderDialog.addEventListener('close', () => {
    orderForm.reset();
    orderForm.hidden = false;
  });

  // Text for the success screen, built before the form is cleared.
  orderForm.addEventListener('submit', () => {
    if (orderForm.checkValidity()) {
      const sum = updateTotal();

      document.getElementById('success-text').textContent =
        orderForm.elements.name.value + ', ваш заказ «' + selectedProductInput.value + '» × ' +
        quantityInput.value + ' на сумму ' + formatNumber(sum) + ' руб. принят. ' +
        'Менеджер свяжется с вами в течение рабочего дня.';
    }
  });
}

// Product of the order: hidden field in the dialog or the select on order.html.
function getOrderProduct() {
  const select = orderForm.elements.product;

  if (select) {
    return select.selectedOptions[0].text;
  }

  return orderForm.elements['selected-product'].value;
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

// The form is on index.html (in the dialog) and on order.html.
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

    // The order goes to the backend before the form is cleared.
    const quantity = orderForm.elements.quantity ? Number(orderForm.elements.quantity.value) : 1;
    logBackend('POST /api/order', 'HandleOrder',
      'Заявка принята: ' + orderForm.elements.name.value + ', «' + getOrderProduct() + '» × ' + quantity);

    // Очищаем форму.
    orderForm.reset();

    // Показываем сообщение об успешной отправке.
    successMessage.hidden = false;

    // In the dialog the form is replaced by the message.
    if (orderDialog) {
      orderForm.hidden = true;
      successMessage.querySelector('button').focus();
    }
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
