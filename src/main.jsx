import { StrictMode } from 'react';
import { createRoot } from 'react-dom/client';
import Account from './components/account/Account.jsx';
import AddToCartButton from './components/cart/AddToCartButton.jsx';
import CartDrawer from './components/cart/CartDrawer.jsx';
import CartNotice from './components/cart/CartNotice.jsx';
import ChatWidget from './components/chat/ChatWidget.jsx';
import Catalog from './components/catalog/Catalog.jsx';
import QuickView from './components/catalog/QuickView.jsx';
import QuickViewButton from './components/catalog/QuickViewButton.jsx';
import FavoriteButton from './components/favorites/FavoriteButton.jsx';
import HeaderActions from './components/header/HeaderActions.jsx';
import ProductQuiz from './components/quiz/ProductQuiz.jsx';
import Reviews from './components/reviews/Reviews.jsx';

// The site stays multi-page. On every page React finds the
// containers for its components and renders them there.
function mount(selector, component) {
  const container = document.querySelector(selector);

  if (container) {
    createRoot(container).render(<StrictMode>{component}</StrictMode>);
  }
}

// Same as mount, but for every element that matches the selector.
// The component gets the settings from data-* attributes of the element.
function mountAll(selector, getComponent) {
  document.querySelectorAll(selector).forEach((container) => {
    createRoot(container).render(<StrictMode>{getComponent(container)}</StrictMode>);
  });
}

mount('#header-actions-root', <HeaderActions />);
mount('#catalog-root', <Catalog />);
mount('#account-root', <Account />);
mount('#cart-root', (
  <>
    <CartDrawer />
    <CartNotice />
  </>
));
mount('#chat-root', <ChatWidget />);
mount('#reviews-root', <Reviews />);
mount('#quiz-root', <ProductQuiz />);
mount('#quick-view-root', <QuickView />);

// Hearts on the static product cards: <div data-favorite="3"></div>.
mountAll('[data-favorite]', (container) => (
  <FavoriteButton productId={Number(container.dataset.favorite)} withText={'withText' in container.dataset} />
));

// "В корзину" on the product page: <div data-add-to-cart="1"></div>.
mountAll('[data-add-to-cart]', (container) => (
  <AddToCartButton productId={Number(container.dataset.addToCart)} />
));

// Quick view on the static cards: <div data-quick-view="3"></div>.
mountAll('[data-quick-view]', (container) => (
  <QuickViewButton productId={Number(container.dataset.quickView)} />
));
