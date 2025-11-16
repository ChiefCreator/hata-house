import { useEffect, useState } from "react";

export function useDebounce<T>(value: T, delay = 500): T {
  const [debounced, setDebounced] = useState(value);

  useEffect(() => {
    const handler = setTimeout(() => {
      setDebounced(prev => {
        if (JSON.stringify(prev) === JSON.stringify(value)) {
          return prev;
        }
        
        return value;
      });
    }, delay);

    return () => clearTimeout(handler);
  }, [value, delay]);

  return debounced;
}
