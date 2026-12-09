import { useState } from 'react';
import { useProducts } from '../../hooks/useProducts.js';
import { QUESTIONS, pickProducts } from '../../utils/quiz.js';
import ProductList from '../catalog/ProductList.jsx';

// Product quiz on the home page: 3 questions, then the matching products.
export default function ProductQuiz() {
  const [step, setStep] = useState(0);
  const [answers, setAnswers] = useState({});

  function answer(key, value) {
    setAnswers({ ...answers, [key]: value });
    setStep(step + 1);
  }

  function restart() {
    setAnswers({});
    setStep(0);
  }

  if (step === QUESTIONS.length) {
    return <QuizResult answers={answers} onRestart={restart} />;
  }

  const question = QUESTIONS[step];

  return (
    <div className="account-card quiz">
      <p className="quiz__progress">Вопрос {step + 1} из {QUESTIONS.length}</p>
      <h3 className="quiz__question">{question.title}</h3>

      <div className="quiz__options">
        {question.options.map((option) => (
          <button
            key={option.label}
            className={'quiz__option' + (answers[question.key] === option.value ? ' quiz__option--selected' : '')}
            type="button"
            onClick={() => answer(question.key, option.value)}
          >
            {option.label}
          </button>
        ))}
      </div>

      {step > 0 && (
        <button className="button button--secondary quiz__back" type="button" onClick={() => setStep(step - 1)}>
          Назад
        </button>
      )}
    </div>
  );
}

// Result: the products are loaded only now, when they are needed.
function QuizResult({ answers, onRestart }) {
  const { products, isLoading, error } = useProducts();
  const picked = pickProducts(products, answers);

  // Text of the chosen answers: "Для дома · До 2 000 руб. · Скидка".
  const summary = QUESTIONS
    .map((question) => question.options.find((option) => option.value === answers[question.key]).label)
    .join(' · ');

  let content;
  if (isLoading) {
    content = <p role="status">Подбираем товары…</p>;
  } else if (error) {
    content = <p role="alert">{error}</p>;
  } else if (picked.length === 0) {
    content = <p>Подходящих товаров нет. Попробуйте увеличить бюджет или выбрать другую категорию.</p>;
  } else {
    content = <ProductList products={picked} />;
  }

  return (
    <div className="quiz-result">
      <div className="account__section-head">
        <div>
          <h3 className="quiz__question">Вам подойдут</h3>
          <p className="quiz__summary">{summary}</p>
        </div>
        <button className="button button--secondary" type="button" onClick={onRestart}>
          Пройти заново
        </button>
      </div>
      {content}
    </div>
  );
}
