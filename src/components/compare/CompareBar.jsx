import { useEffect, useRef, useState } from 'react';
import { useLocalStorage } from '../../hooks/useLocalStorage.js';
import { COMPARE_KEY } from '../../storageKeys.js';
import { COMPARE_LIMIT } from './CompareButton.jsx';
import CompareTable from './CompareTable.jsx';

// Bar above the product list: chosen products and the "Сравнить" button.
// The table opens in a dialog.
export default function CompareBar({ products }) {
  const [compare, setCompare] = useLocalStorage(COMPARE_KEY, []);
  const [isOpen, setIsOpen] = useState(false);
  const dialogRef = useRef(null);
  const selected = products.filter((product) => compare.includes(product.id));

  useEffect(() => {
    const dialog = dialogRef.current;
    if (isOpen && !dialog.open) {
      dialog.showModal();
    }
    if (!isOpen && dialog.open) {
      dialog.close();
    }
  }, [isOpen]);

  // Less than 2 products: nothing to compare, the dialog closes.
  useEffect(() => {
    if (selected.length < 2) {
      setIsOpen(false);
    }
  }, [selected.length]);

  function removeProduct(id) {
    setCompare((ids) => ids.filter((item) => item !== id));
  }

  function handleDialogClick(event) {
    if (event.target === dialogRef.current) {
      setIsOpen(false);
    }
  }

  return (
    <>
      {selected.length > 0 && (
        <div className="compare-bar">
          <p className="compare-bar__text">
            Для сравнения выбрано: <strong>{selected.length} из {COMPARE_LIMIT}</strong>
            <span className="compare-bar__names">
              {selected.map((product) => product.title).join(', ')}
            </span>
          </p>
          <div className="compare-bar__actions">
            <button className="button button--primary" type="button" disabled={selected.length < 2} onClick={() => setIsOpen(true)}>
              Сравнить
            </button>
            <button className="button button--secondary" type="button" onClick={() => setCompare([])}>
              Очистить
            </button>
          </div>
        </div>
      )}

      <dialog
        className="order-dialog compare-dialog"
        ref={dialogRef}
        aria-labelledby="compare-title"
        onClose={() => setIsOpen(false)}
        onClick={handleDialogClick}
      >
        <div className="order-dialog__inner">
          <button className="order-dialog__close" type="button" aria-label="Закрыть сравнение" onClick={() => setIsOpen(false)}>
            &times;
          </button>
          <h2 className="order-dialog__title" id="compare-title">Сравнение товаров</h2>
          {isOpen && <CompareTable products={selected} onRemove={removeProduct} />}
        </div>
      </dialog>
    </>
  );
}
