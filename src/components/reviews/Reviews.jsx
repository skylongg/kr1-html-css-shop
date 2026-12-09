import { useState } from 'react';
import { useLocalStorage } from '../../hooks/useLocalStorage.js';
import { REVIEWS_KEY } from '../../storageKeys.js';
import ReviewCard from './ReviewCard.jsx';
import ReviewWizard from './ReviewWizard.jsx';

// Block under the static reviews: new reviews and the review wizard.
export default function Reviews() {
  const [reviews] = useLocalStorage(REVIEWS_KEY, []);
  const [isWriting, setIsWriting] = useState(false);
  const [message, setMessage] = useState('');

  function closeWizard(isPublished) {
    setIsWriting(false);
    setMessage(isPublished ? 'Спасибо! Ваш отзыв опубликован.' : '');
  }

  return (
    <div className="reviews-block">
      {reviews.length > 0 && (
        <>
          <h3 className="reviews-block__title">Новые отзывы</h3>
          <div className="reviews-grid">
            {reviews.map((review) => (
              <ReviewCard key={review.id} review={review} />
            ))}
          </div>
        </>
      )}

      <p className="account-card__message" role="status">{message}</p>

      {isWriting ? (
        <ReviewWizard onClose={closeWizard} />
      ) : (
        <button className="button button--primary reviews-block__button" type="button" onClick={() => { setIsWriting(true); setMessage(''); }}>
          Оставить отзыв
        </button>
      )}
    </div>
  );
}
