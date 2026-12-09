import { HashRouter, NavLink, Route, Routes } from 'react-router-dom';
import { useLocalStorage } from '../../hooks/useLocalStorage.js';
import { USER_KEY } from '../../storageKeys.js';
import FavoritesPage from './FavoritesPage.jsx';
import LoginForm from './LoginForm.jsx';
import NotFoundPage from './NotFoundPage.jsx';
import OrdersPage from './OrdersPage.jsx';
import ProfilePage from './ProfilePage.jsx';
import ReviewsPage from './ReviewsPage.jsx';

// Sections of the cabinet: link text and address after #.
const SECTIONS = [
  { path: '/', title: 'Профиль' },
  { path: '/orders', title: 'Мои заказы' },
  { path: '/favorites', title: 'Избранное' },
  { path: '/reviews', title: 'Мои отзывы' },
];

// Personal account on account.html.
// HashRouter keeps the section in the address after #: account.html#/orders.
// It works on GitHub Pages, because the server always gets account.html.
export default function Account() {
  const [user, setUser] = useLocalStorage(USER_KEY, null);

  if (!user) {
    return <LoginForm onLogin={setUser} />;
  }

  return (
    <HashRouter>
      <div className="account">
        <div className="account__head">
          <p className="account__greeting">Здравствуйте, <strong>{user.name}</strong>!</p>
          <button className="button button--secondary" type="button" onClick={() => setUser(null)}>
            Выйти
          </button>
        </div>

        <nav className="account__nav" aria-label="Разделы кабинета">
          {SECTIONS.map((section) => (
            <NavLink key={section.path} className="account__link" to={section.path} end>
              {section.title}
            </NavLink>
          ))}
        </nav>

        <div className="account__content">
          <Routes>
            <Route path="/" element={<ProfilePage user={user} onSave={setUser} />} />
            <Route path="/orders" element={<OrdersPage />} />
            <Route path="/favorites" element={<FavoritesPage />} />
            <Route path="/reviews" element={<ReviewsPage />} />
            <Route path="*" element={<NotFoundPage />} />
          </Routes>
        </div>
      </div>
    </HashRouter>
  );
}
