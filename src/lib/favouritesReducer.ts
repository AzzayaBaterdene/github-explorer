import type { FavouriteRepo, FavouritesState } from "./github-types";

export type FavouritesAction =
  | { type: "added"; data: FavouriteRepo }
  | { type: "removed"; id: number }
  | { type: "cleared" };

export function favouriteReducer(
  state: FavouritesState,
  action: FavouritesAction,
): FavouritesState {
  switch (action.type) {
    case "added":
      // "added" now carries one favourite, and copies with [...state, x]
      // already saved?
      return state.some((repo) => repo.id === action.data.id)
        ? state
        : [...state, action.data];
    case "removed":
      // a new array without that id
      return state.filter((repo) => repo.id !== action.id);
    case "cleared":
      // empty list
      return [];
    default: {
      const unreachable: never = action;
      throw new Error(`Unknown action: ${JSON.stringify(unreachable)}`);
    }
  }
}
