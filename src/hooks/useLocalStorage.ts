import { useEffect, useState } from "react";

// give it a storage key, a default and a validator, and you get back useState's [value, setValue], but the value is read from storage once and saved on every change.
export function useLocalStorage<T>(
  key: string,
  initial: T,
  isValid: (v: unknown) => v is T,
) {
  const [value, setValue] = useState<T>(() => {
    try {
      const raw = localStorage.getItem(key);
      // if it is null (nothing saved) return initial
      if (raw === null) return initial;
      // makes it untrusted. Now isValid(parsed) is what narrows it to T;
      const parsed: unknown = JSON.parse(raw);
      // is it trusted?
      return isValid(parsed) ? parsed : initial;
    } catch {
      return initial;
    }
  });

  //   what it gives you (useState that survives a refresh), and that stored data is untrusted.
  useEffect(() => {
    try {
      localStorage.setItem(key, JSON.stringify(value));
    } catch {
      // storage full or disabled, so keep working in memory.
    }
  }, [key, value]);

  return [value, setValue] as const;
}
