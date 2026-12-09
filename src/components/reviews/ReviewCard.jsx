// Review card, the same markup as the static reviews on the home page.
export default function ReviewCard({ review, children }) {
  const stars = '★'.repeat(review.rating) + '☆'.repeat(5 - review.rating);
  const date = new Date(review.date);

  return (
    <article className="review-card">
      <p className="review-card__rating">
        <span aria-hidden="true">{stars}</span>
        {' '}Оценка: {review.rating} из 5
      </p>
      <p className="review-card__product">{review.productTitle}</p>
      <blockquote className="review-card__text">
        <p>{review.text}</p>
      </blockquote>
      {review.pros && <p className="review-card__extra"><strong>Достоинства:</strong> {review.pros}</p>}
      {review.cons && <p className="review-card__extra"><strong>Недостатки:</strong> {review.cons}</p>}
      <footer className="review-card__footer">
        <span className="review-card__avatar" aria-hidden="true">{review.name.trim().charAt(0).toUpperCase()}</span>
        <span className="review-card__author">{review.name}</span>
        <time className="review-card__date" dateTime={review.date.slice(0, 10)}>
          {date.toLocaleDateString('ru-RU', { day: 'numeric', month: 'long', year: 'numeric' })}
        </time>
      </footer>
      {children}
    </article>
  );
}
