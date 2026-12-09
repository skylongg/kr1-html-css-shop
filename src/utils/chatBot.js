import { formatPrice } from './format.js';

// Answers of the bot: if the message has one of the words, the bot sends the text.
const ANSWERS = [
  {
    words: ['привет', 'здравств', 'добрый'],
    text: 'Здравствуйте! Я помогу с доставкой, оплатой, возвратом и подбором товара.',
  },
  {
    words: ['доставк', 'курьер', 'привез', 'самовывоз'],
    text: 'Курьер привезёт заказ за 1–3 рабочих дня, стоимость 300 руб., при заказе от 5000 руб. — бесплатно. Самовывоз бесплатный.',
  },
  {
    words: ['оплат', 'карт', 'налич'],
    text: 'Оплатить заказ можно картой или наличными при получении.',
  },
  {
    words: ['возврат', 'вернуть', 'обмен'],
    text: 'Вернуть или обменять товар можно в течение 14 дней, если сохранены упаковка и чек.',
  },
  {
    words: ['промокод', 'скидк', 'акци'],
    text: 'Промокод SHOP10 даёт скидку 10% при заказе через кнопку «Заказать» на главной. В каталоге есть фильтр «Только со скидкой».',
  },
  {
    words: ['гарант'],
    text: 'Гарантия на товары от 6 до 24 месяцев. Срок можно посмотреть в сравнении товаров в каталоге.',
  },
  {
    words: ['менеджер', 'оператор', 'позвон', 'телефон', 'человек'],
    text: 'Позвоните нам: +7 (900) 000-00-00, Пн–Пт 9:00–18:00. Или оформите заказ — менеджер перезвонит сам.',
  },
  {
    words: ['спасибо', 'благодар'],
    text: 'Пожалуйста! Хорошего дня и удачных покупок.',
  },
];

// Quick questions under the messages.
export const QUICK_QUESTIONS = ['Доставка', 'Оплата', 'Возврат', 'Промокод', 'Связаться с менеджером'];

export const GREETING = 'Здравствуйте! Я бот поддержки ShopProject. Спросите про доставку, оплату, возврат или напишите название товара.';

// Find the answer for the user message.
export function getBotAnswer(message, products) {
  const text = message.toLowerCase();

  const answer = ANSWERS.find((item) => item.words.some((word) => text.includes(word)));
  if (answer) {
    return answer.text;
  }

  // Search the products by the words of the message (4 letters and more).
  const words = text.split(/[^a-zа-яё0-9-]+/).filter((word) => word.length >= 4);
  const found = products.filter((product) => {
    const title = product.title.toLowerCase();
    return words.some((word) => title.includes(word.slice(0, 5)));
  });

  if (found.length > 0) {
    const list = found.slice(0, 3).map((product) => {
      const stock = product.isAvailable ? 'в наличии' : 'нет в наличии';
      return product.title + ' — ' + formatPrice(product.price) + ', ' + stock;
    });
    return 'Вот что нашлось: ' + list.join('; ') + '. Все товары — в каталоге.';
  }

  return 'Я пока не знаю ответа на этот вопрос. Выберите тему ниже или напишите «менеджер», чтобы получить телефон.';
}
