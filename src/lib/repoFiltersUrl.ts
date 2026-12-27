// URL format
// missing or invalid → default
// valid -> value

import { DEFAULT_FILTERS } from "./filtersReducer";
import type { RepoFilters } from "./repoFilters";
import { isSort, type Sort } from "./sorts";

export function parseSort(raw: string | null): Sort {
  return raw !== null && isSort(raw) ? raw : DEFAULT_FILTERS.sort;
}

// it doesn't know anything about favourites. It just turns "1"/"0" into true/false
export function parseFlag(raw: string | null, fallback: boolean): boolean {
  if (raw === "0") return false;
  if (raw === "1") return true;
  return fallback;
}

export function parseLanguage(raw: string | null): string | null {
  return raw === null || raw === "" ? null : raw;
}

export function parseForks(raw: string | null): boolean {
  if (raw === "0") return true;
  if (raw === "1") return false;
  return DEFAULT_FILTERS.excludeForks;
}

// parseRepoFilters reads the keys you decided, runs every field through its parser, and returns a complete, valid RepoFilters
export function parseRepoFilters(params: URLSearchParams): RepoFilters {
  return {
    query: params.get("q") ?? DEFAULT_FILTERS.query,
    language: parseLanguage(params.get("lang")),
    sort: parseSort(params.get("sort")),
    excludeForks: parseForks(params.get("forks")),
    favouritesOnly: parseFlag(
      params.get("fav"),
      DEFAULT_FILTERS.favouritesOnly,
    ),
  };
}

export function serializeRepoFilters(filters: RepoFilters): URLSearchParams {
  const p = new URLSearchParams();
  if (filters.query !== DEFAULT_FILTERS.query) p.set("q", filters.query);
  if (
    filters.language !== null &&
    filters.language !== DEFAULT_FILTERS.language
  )
    p.set("lang", filters.language);
  if (filters.sort !== DEFAULT_FILTERS.sort) p.set("sort", filters.sort);
  if (filters.excludeForks !== DEFAULT_FILTERS.excludeForks)
    p.set("forks", filters.excludeForks ? "0" : "1");
  if (filters.favouritesOnly !== DEFAULT_FILTERS.favouritesOnly)
    p.set("fav", filters.favouritesOnly ? "1" : "0");
  return p;
}

export function parsePage(value: string | null): number {
  if (value === null) return 1;
  const page = Number(value);
  return Number.isInteger(page) && page > 0 ? page : 1;
}
