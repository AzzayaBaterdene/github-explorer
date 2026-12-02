// to decide when q goes to the URL, so it has to exist (and work) first.
// a value that only catches up after the input has been still for 300 ms
// Waiting until the user stops typing before doing slow work.
import { useEffect, useState } from "react";

// useDebouncedValue gives you a slow copy of a value: it only updates once the original has stopped changing for 300 ms.
// useDebouncedValue<T> for the repo text filter, so the URL only updates about 300 ms after typing stops.
export function useDebouncedValue<T>(value: T, delayMs = 300): T {
  const [debounced, setDebounced] = useState(value);
  useEffect(() => {
    const id = setTimeout(() => setDebounced(value), delayMs);
    // the cleanup: cancels the prev timer
    return () => clearTimeout(id);
  }, [value, delayMs]);

  return debounced;
}
