import { Link } from 'react-router-dom';

// Shown for an unknown address, for example account.html#/abc.
export default function NotFoundPage() {
  return (
    <div className="account-card">
      <h2 className="account-card__title">Раздел не найден</h2>
      <p>Такого раздела в личном кабинете нет.</p>
      <Link className="button button--secondary" to="/">Перейти в профиль</Link>
    </div>
  );
}
