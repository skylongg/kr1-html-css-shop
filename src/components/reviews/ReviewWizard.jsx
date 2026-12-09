import { useState } from 'react';
import { useLocalStorage } from '../../hooks/useLocalStorage.js';
import { useProducts } from '../../hooks/useProducts.js';
import { REVIEWS_KEY, USER_KEY } from '../../storageKeys.js';
import Field from '../form/Field.jsx';
import RatingInput from './RatingInput.jsx';
import ReviewCard from './ReviewCard.jsx';

const STEPS = ['Товар и оценка', 'Отзыв', 'Ваше имя', 'Проверка'];
const MIN_TEXT_LENGTH = 20;

// Check only the fields of the current step.
function validateStep(step, values) {
  const errors = {};

  if (step === 0) {
    if (!values.productId) {
      errors.productId = 'Выберите товар.';
    }
    if (!values.rating) {
      errors.rating = 'Поставьте оценку от 1 до 5.';
    }
  }
  if (step === 1 && values.text.trim().length < MIN_TEXT_LENGTH) {
    errors.text = 'Напишите отзыв, минимум ' + MIN_TEXT_LENGTH + ' символов.';
  }
  if (step === 2 && values.name.trim().length < 2) {
    errors.name = 'Введите имя, минимум 2 символа.';
  }

  return errors;
}

// Review wizard: the form is split into 4 steps.
// "Далее" checks the current step, "Назад" keeps the entered data.
export default function ReviewWizard({ onClose }) {
  const [user] = useLocalStorage(USER_KEY, null);
  const [, setReviews] = useLocalStorage(REVIEWS_KEY, []);
  const { products } = useProducts();

  const [step, setStep] = useState(0);
  const [values, setValues] = useState({
    productId: '',
    rating: 0,
    text: '',
    pros: '',
    cons: '',
    name: user ? user.name : '',
  });
  const [errors, setErrors] = useState({});

  const product = products.find((item) => item.id === Number(values.productId));

  function updateValue(name, value) {
    setValues({ ...values, [name]: value });
    setErrors({ ...errors, [name]: '' });
  }

  function handleChange(event) {
    updateValue(event.target.name, event.target.value);
  }

  function goNext() {
    const newErrors = validateStep(step, values);
    setErrors(newErrors);
    if (Object.keys(newErrors).length === 0) {
      setStep(step + 1);
    }
  }

  function publish() {
    const review = {
      id: Date.now(),
      productId: product.id,
      productTitle: product.title,
      rating: values.rating,
      text: values.text.trim(),
      pros: values.pros.trim(),
      cons: values.cons.trim(),
      name: values.name.trim(),
      date: new Date().toISOString(),
    };

    setReviews((reviews) => [review, ...reviews]);
    onClose(true);
  }

  // The form is not sent: Enter works like "Далее".
  function handleSubmit(event) {
    event.preventDefault();
    if (step < STEPS.length - 1) {
      goNext();
    } else {
      publish();
    }
  }

  return (
    <form className="account-card order-form review-wizard" onSubmit={handleSubmit} noValidate>
      <h3 className="review-wizard__title">Новый отзыв</h3>

      <ol className="review-wizard__steps">
        {STEPS.map((title, index) => (
          <li
            key={title}
            className={'review-wizard__step' + (index === step ? ' review-wizard__step--current' : '') + (index < step ? ' review-wizard__step--done' : '')}
            aria-current={index === step ? 'step' : undefined}
          >
            {title}
          </li>
        ))}
      </ol>
      <p className="review-wizard__progress">Шаг {step + 1} из {STEPS.length}</p>

      {step === 0 && (
        <>
          <div className="order-form__field">
            <label className="order-form__label" htmlFor="review-product">
              Товар <span className="order-form__required" aria-hidden="true">*</span>
            </label>
            <select
              className="order-form__select"
              id="review-product"
              name="productId"
              value={values.productId}
              aria-invalid={errors.productId ? 'true' : undefined}
              aria-describedby="review-product-error"
              required
              onChange={handleChange}
            >
              <option value="">Выберите товар</option>
              {products.map((item) => (
                <option key={item.id} value={item.id}>{item.title}</option>
              ))}
            </select>
            <p className="order-form__error" id="review-product-error">{errors.productId}</p>
          </div>
          <RatingInput value={values.rating} error={errors.rating} onChange={(rating) => updateValue('rating', rating)} />
        </>
      )}

      {step === 1 && (
        <>
          <Field id="review-text" label="Отзыв" name="text" multiline rows="4" required
            placeholder="Что понравилось, как товар показал себя в работе"
            value={values.text} error={errors.text} onChange={handleChange} />
          <p className="review-wizard__counter">
            Символов: {values.text.trim().length} (минимум {MIN_TEXT_LENGTH})
          </p>
          <Field id="review-pros" label="Достоинства" name="pros"
            value={values.pros} onChange={handleChange} />
          <Field id="review-cons" label="Недостатки" name="cons"
            value={values.cons} onChange={handleChange} />
        </>
      )}

      {step === 2 && (
        <Field id="review-name" label="Ваше имя" name="name" autoComplete="given-name" required
          value={values.name} error={errors.name} onChange={handleChange} />
      )}

      {step === 3 && (
        <div className="review-wizard__preview">
          <p>Так отзыв будет выглядеть на сайте:</p>
          <ReviewCard
            review={{
              ...values,
              productTitle: product.title,
              text: values.text.trim(),
              date: new Date().toISOString(),
            }}
          />
        </div>
      )}

      <div className="order-form__actions">
        <button className="button button--secondary order-form__clear" type="button" onClick={() => onClose(false)}>
          Отмена
        </button>
        {step > 0 && (
          <button className="button button--secondary" type="button" onClick={() => setStep(step - 1)}>
            Назад
          </button>
        )}
        {/* key: a new button for every step, so a click does not send the form */}
        <button key={step} className="button button--primary" type="submit">
          {step < STEPS.length - 1 ? 'Далее' : 'Опубликовать'}
        </button>
      </div>
    </form>
  );
}
