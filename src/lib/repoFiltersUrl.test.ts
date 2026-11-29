import { describe, expect, it } from "vitest";
import { DEFAULT_FILTERS } from "./filtersReducer";
import type { RepoFilters } from "./repoFilters";
import {
  parseFlag,
  parseForks,
  parseLanguage,
  parseRepoFilters,
  parseSort,
  serializeRepoFilters,
} from "./repoFiltersUrl";
import type { Sort } from "./sorts";

// Each parser: missing → default, invalid → default, valid → the value.

describe("parseSort", () => {
  it.each<[string | null, Sort]>([
    ["stars", "stars"], // valid
    ["name", "name"], // valid
    ["banana", DEFAULT_FILTERS.sort], // invalid
    ["STARS", DEFAULT_FILTERS.sort], // invalid: case matters
    ["", DEFAULT_FILTERS.sort], // empty
    [null, DEFAULT_FILTERS.sort], // missing
  ])("%s → %s", (raw, expected) => {
    expect(parseSort(raw)).toBe(expected);
  });
});

describe("parseFlag", () => {
  it.each<[string | null, boolean, boolean]>([
    ["1", false, true], // "1" wins over the fallback
    ["0", true, false], // "0" wins over the fallback
    [null, false, false], // missing → fallback
    [null, true, true], // proves the fallback is really used
    ["yes", false, false], // invalid → fallback
    ["", true, true], // empty → fallback
  ])("%s (fallback %s) → %s", (raw, fallback, expected) => {
    expect(parseFlag(raw, fallback)).toBe(expected);
  });
});

describe("parseLanguage", () => {
  it.each<[string | null, string | null]>([
    ["Rust", "Rust"], // valid
    ["", null], // empty → All languages
    [null, null], // missing → All languages
  ])("%s → %s", (raw, expected) => {
    expect(parseLanguage(raw)).toBe(expected);
  });
});

describe("parseForks", () => {
  // forks=0 means "show no forks" → excludeForks is true
  it.each<[string | null, boolean]>([
    ["0", true],
    ["1", false],
    [null, DEFAULT_FILTERS.excludeForks],
    ["maybe", DEFAULT_FILTERS.excludeForks],
  ])("%s → %s", (raw, expected) => {
    expect(parseForks(raw)).toBe(expected);
  });
});

describe("parseRepoFilters", () => {
  it("gives the defaults for an empty URL", () => {
    expect(parseRepoFilters(new URLSearchParams())).toEqual(DEFAULT_FILTERS);
  });

  it("turns a junk URL into valid filters", () => {
    const params = new URLSearchParams("sort=banana&forks=0&lang=&fav=yes");
    expect(parseRepoFilters(params)).toEqual({
      query: "",
      language: null,
      sort: DEFAULT_FILTERS.sort,
      excludeForks: true,
      favouritesOnly: false,
    });
  });
});

describe("serializeRepoFilters", () => {
  it("leaves the URL empty for the default view", () => {
    expect(serializeRepoFilters(DEFAULT_FILTERS).toString()).toBe("");
  });

  it("writes only the fields that differ from the default", () => {
    const filters: RepoFilters = {
      ...DEFAULT_FILTERS,
      sort: "stars",
      excludeForks: true,
    };
    expect(serializeRepoFilters(filters).toString()).toBe("sort=stars&forks=0");
  });
});

describe("round trip: parse(serialize(f)) equals f", () => {
  // A refresh or a shared link IS a round trip: if this fails, filters change on refresh.
  const cases: [string, RepoFilters][] = [
    ["defaults", DEFAULT_FILTERS],
    ["a search", { ...DEFAULT_FILTERS, query: "react hooks" }],
    ["a language", { ...DEFAULT_FILTERS, language: "TypeScript" }],
    ["a sort", { ...DEFAULT_FILTERS, sort: "stars" }],
    ["hide forks", { ...DEFAULT_FILTERS, excludeForks: true }],
    ["favourites only", { ...DEFAULT_FILTERS, favouritesOnly: true }],
    [
      "everything changed",
      {
        query: "a&b",
        language: "C++",
        sort: "name",
        excludeForks: true,
        favouritesOnly: true,
      },
    ],
  ];

  it.each(cases)("%s", (_name, filters) => {
    expect(parseRepoFilters(serializeRepoFilters(filters))).toEqual(filters);
  });
});
