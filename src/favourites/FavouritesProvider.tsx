import React, { createContext, use, useCallback, useMemo } from "react";
import type { FavouritesState } from "../lib/github-types";
import {
  favouriteReducer,
  type FavouritesAction,
} from "../lib/favouritesReducer";
import { useLocalStorage } from "../hooks/useLocalStorage";
import { isFavouriteRepoArray } from "../lib/validator";

// The whole story: the hook stores the list, the reducer decides every change,
// dispatch connects them, and
// the context shares the result with every page through one door, useFavourites().

type FavouritesContextValue = {
  favourites: FavouritesState;
  dispatch: (action: FavouritesAction) => void;
};

type FavouritesProviderProps = {
  children: React.ReactNode;
};

// the context -> channel
const FavouritesContext = createContext<FavouritesContextValue | null>(null);

//the provider: storage + rules + sharing
export function FavouritesProvider({ children }: FavouritesProviderProps) {
  //   const [state, dispatch] = useReducer(favouriteReducer, []);
  //   survive a refresh
  const [favourites, setFavourites] = useLocalStorage<FavouritesState>(
    "favourites:v2",
    [],
    isFavouriteRepoArray,
  );

  //  change only through dispatch
  const dispatch = useCallback(
    (action: FavouritesAction) =>
      setFavourites((prev) => favouriteReducer(prev, action)),
    [setFavourites],
  );

  //  a new object only when the list changes
  const value = useMemo(
    () => ({ favourites, dispatch }),
    [favourites, dispatch],
  );
  return <FavouritesContext value={value}>{children}</FavouritesContext>;
}

export function useFavourites(): FavouritesContextValue {
  const ctx = use(FavouritesContext);
  if (!ctx)
    throw new Error("useFavourites must be used inside <FavouritesProvider>");
  return ctx;
}
