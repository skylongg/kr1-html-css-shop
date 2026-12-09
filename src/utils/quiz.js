// Questions of the product quiz. value is used to pick the products.
export const QUESTIONS = [
  {
    key: 'purpose',
    title: 'Для чего вам товар?',
    options: [
      { value: 'Аксессуары', label: 'Для учёбы и работы' },
      { value: 'Электроника', label: 'Электроника и звук' },
      { value: 'Дом', label: 'Для дома' },
      { value: 'all', label: 'Покажите всё' },
    ],
  },
  {
    key: 'budget',
    title: 'Какой у вас бюджет?',
    options: [
      { value: 1000, label: 'До 1 000 руб.' },
      { value: 2000, label: 'До 2 000 руб.' },
      { value: 3000, label: 'До 3 000 руб.' },
      { value: 0, label: 'Не важно' },
    ],
  },
  {
    key: 'priority',
    title: 'Что для вас важнее?',
    options: [
      { value: 'price', label: 'Низкая цена' },
      { value: 'rating', label: 'Высокий рейтинг' },
      { value: 'sale', label: 'Скидка' },
    ],
  },
];

// Up to 3 products in stock that match the answers.
export function pickProducts(products, answers) {
  const result = products.filter((product) => {
    const matchesPurpose = answers.purpose === 'all' || product.category === answers.purpose;
    const matchesBudget = answers.budget === 0 || product.price <= answers.budget;
    return product.isAvailable && matchesPurpose && matchesBudget;
  });

  if (answers.priority === 'price') {
    result.sort((a, b) => a.price - b.price);
  } else if (answers.priority === 'rating') {
    result.sort((a, b) => b.rating - a.rating);
  } else {
    // Products with a discount first, then by rating.
    result.sort((a, b) => Number(b.oldPrice !== null) - Number(a.oldPrice !== null) || b.rating - a.rating);
  }

  return result.slice(0, 3);
}
