import { useEffect, useState } from 'react';
import { getProducts } from '../api/productsApi.js';

// Load products and keep the loading and error states.
export function useProducts() {
  const [products, setProducts] = useState([]);
  const [isLoading, setIsLoading] = useState(true);
  const [error, setError] = useState('');
  // Changing this number starts a new request.
  const [attempt, setAttempt] = useState(0);

  useEffect(() => {
    // The component may disappear before the answer comes.
    let ignore = false;

    setIsLoading(true);
    setError('');

    getProducts()
      .then((data) => {
        if (!ignore) {
          setProducts(data);
        }
      })
      .catch(() => {
        if (!ignore) {
          setError('Не удалось загрузить товары. Проверьте подключение к интернету.');
        }
      })
      .finally(() => {
        if (!ignore) {
          setIsLoading(false);
        }
      });

    return () => {
      ignore = true;
    };
  }, [attempt]);

  function retry() {
    setAttempt(attempt + 1);
  }

  return { products, isLoading, error, retry };
}
