import { useEffect, useState } from 'react';

// Our event: tells other components on the page that a key has changed.
const CHANGE_EVENT = 'shop-storage-change';

function readValue(key, initialValue) {
  try {
    const saved = localStorage.getItem(key);
    return saved === null ? initialValue : JSON.parse(saved);
  } catch {
    return initialValue;
  }
}

// useState that is saved in localStorage.
// Components in different places of the page (header, catalog, cabinet)
// use the same key and always show the same data.
export function useLocalStorage(key, initialValue) {
  const [value, setValue] = useState(() => readValue(key, initialValue));

  useEffect(() => {
    function handleChange(event) {
      // event.detail is our event, event.key is a change in another browser tab.
      if (event.detail === key || event.key === key) {
        setValue(readValue(key, initialValue));
      }
    }

    window.addEventListener(CHANGE_EVENT, handleChange);
    window.addEventListener('storage', handleChange);

    return () => {
      window.removeEventListener(CHANGE_EVENT, handleChange);
      window.removeEventListener('storage', handleChange);
    };
  }, [key]);

  // Like setState: takes a new value or a function from the old value.
  function saveValue(newValue) {
    const nextValue = typeof newValue === 'function'
      ? newValue(readValue(key, initialValue))
      : newValue;

    localStorage.setItem(key, JSON.stringify(nextValue));
    window.dispatchEvent(new CustomEvent(CHANGE_EVENT, { detail: key }));
  }

  return [value, saveValue];
}
