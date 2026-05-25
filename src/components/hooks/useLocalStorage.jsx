import { useEffect, useState } from "react";

export default function useLocalStorage(key, defaultValue) {
  const [value, setValue] = useState(() => {
    if (key == null) return defaultValue;

    try {
      const storedValue = localStorage.getItem(key);
      if (storedValue === null) return defaultValue;
      return JSON.parse(storedValue);
    } catch {
      return defaultValue;
    }
  });

  useEffect(() => {
    if (key == null) return;

    try {
      localStorage.setItem(key, JSON.stringify(value));
    } catch (error) {
      console.error("Error saving to localStorage:", error);
    }
  }, [key, value]);

  return [value, setValue];
}
