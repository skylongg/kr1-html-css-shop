import { useLocalStorage } from '../../hooks/useLocalStorage.js';
import { COMPARE_KEY } from '../../storageKeys.js';

// Up to 3 products can be compared at once.
export const COMPARE_LIMIT = 3;

// "Сравнить" button on the card: adds the product to the comparison or removes it.
export default function CompareButton({ productId }) {
  const [compare, setCompare] = useLocalStorage(COMPARE_KEY, []);
  const isSelected = compare.includes(productId);
  const isFull = compare.length >= COMPARE_LIMIT && !isSelected;

  function toggleCompare() {
    setCompare((ids) => (ids.includes(productId)
      ? ids.filter((id) => id !== productId)
      : [...ids, productId]));
  }

  return (
    <label className={'compare-check' + (isFull ? ' compare-check--disabled' : '')}
      title={isFull ? 'Можно сравнить не больше ' + COMPARE_LIMIT + ' товаров' : undefined}>
      <input type="checkbox" checked={isSelected} disabled={isFull} onChange={toggleCompare} />
      {' '}Сравнить
    </label>
  );
}
