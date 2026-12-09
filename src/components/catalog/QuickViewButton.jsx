import { openQuickView } from '../../utils/quickView.js';
import { EyeIcon } from '../icons.jsx';

// Round button with an eye: opens the product in the quick view window.
export default function QuickViewButton({ productId }) {
  return (
    <button
      className="quick-view-button"
      type="button"
      aria-label="Быстрый просмотр"
      title="Быстрый просмотр"
      onClick={() => openQuickView(productId)}
    >
      <EyeIcon />
    </button>
  );
}
