import { useLocalStorage } from '../../hooks/useLocalStorage.js';
import { REVIEWS_KEY } from '../../storageKeys.js';
import ReviewCard from '../reviews/ReviewCard.jsx';

// Reviews written in this browser, with a "Удалить" button.
export default function ReviewsPage() {
  const [reviews, setReviews] = useLocalStorage(REVIEWS_KEY, []);

  if (reviews.length === 0) {
    return (
      <div className="account-card">
        <h2 className="account-card__title">Мои отзывы</h2>
        <p>Вы ещё не оставляли отзывов. Это можно сделать на главной странице.</p>
        <a className="button button--primary" href="index.html#reviews">Оставить отзыв</a>
      </div>
    );
  }

  return (
    <section>
      <h2 className="account-card__title">Мои отзывы ({reviews.length})</h2>
      <div className="reviews-grid">
        {reviews.map((review) => (
          <ReviewCard key={review.id} review={review}>
            <button
              className="button button--secondary review-card__delete"
              type="button"
              onClick={() => setReviews((items) => items.filter((item) => item.id !== review.id))}
            >
              Удалить
            </button>
          </ReviewCard>
        ))}
      </div>
    </section>
  );
}
