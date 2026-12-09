import { useState } from 'react';

const RATING_TEXT = ['Выберите оценку', 'Очень плохо', 'Плохо', 'Нормально', 'Хорошо', 'Отлично'];

// Rating from 1 to 5 stars. Inside these are usual radio buttons,
// so the rating can be chosen with the keyboard arrows too.
export default function RatingInput({ value, error, onChange }) {
  // The star under the mouse: shows what the rating will be.
  const [hovered, setHovered] = useState(0);
  const shown = hovered || value;

  return (
    <fieldset className="order-form__group rating-input" aria-describedby="rating-error">
      <legend className="order-form__label">
        Оценка <span className="order-form__required" aria-hidden="true">*</span>
      </legend>

      <div className="rating-input__stars" onMouseLeave={() => setHovered(0)}>
        {[1, 2, 3, 4, 5].map((star) => (
          <label
            key={star}
            className={'rating-input__star' + (star <= shown ? ' rating-input__star--active' : '')}
            onMouseEnter={() => setHovered(star)}
          >
            <input
              className="rating-input__radio"
              type="radio"
              name="rating"
              value={star}
              checked={value === star}
              aria-label={star + ' из 5'}
              onChange={() => onChange(star)}
            />
            <span aria-hidden="true">★</span>
          </label>
        ))}
        <span className="rating-input__text">{RATING_TEXT[shown]}</span>
      </div>

      <p className="order-form__error" id="rating-error">{error}</p>
    </fieldset>
  );
}
