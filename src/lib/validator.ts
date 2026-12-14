import type { FavouritesState } from "./github-types";

export function isNumberArray(value: unknown): value is number[] {
  const isArray = Array.isArray(value);
  if (isArray) {
    const isValid = value.every((x) => Number.isInteger(x) && x > 0);
    return isValid;
  }
  // when isArray is not valid, return false
  return false;
}

export function isFavouriteRepoArray(value: unknown): value is FavouritesState {
  const isArray = Array.isArray(value);

  if (isArray) {
    return value.every(
      (item) =>
        typeof item === "object" &&
        item !== null &&
        "id" in item &&
        typeof item.id === "number" &&
        "full_name" in item &&
        typeof item.full_name === "string" &&
        "savedAt" in item &&
        typeof item.savedAt === "string",
    );
  }

  return false;
}
