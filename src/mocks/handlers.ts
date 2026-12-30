// src/mocks/handlers.ts
// Fake GitHub for development. Data (who exists, which errors) is kept separate from logic
// (one function that picks the response), so adding a user or an error case is one line.

import { delay, http, HttpResponse } from "msw";
import type { Repo } from "../lib/github-types";
import { FIXTURES } from "../fixtures"; // one source of fixtures

const API = "https://api.github.com";

// ← Replace with the exact 404 body you copied from the real GitHub in 7d-0.
const NOT_FOUND_BODY = {
  message: "Not Found",
  documentation_url: "https://docs.github.com/rest",
};

// x-ratelimit-reset is epoch SECONDS, and header values are strings.
function resetInTenMinutes(): string {
  return String(Math.floor(Date.now() / 1000) + 10 * 60);
}

// Functions, not responses: a new response per request, and the time is calculated per request.
const ERROR_SCENARIOS: Record<string, () => Response> = {
  "mock-404": () => HttpResponse.json(NOT_FOUND_BODY, { status: 404 }),

  "mock-ratelimit": () =>
    HttpResponse.json(
      { message: "API rate limit exceeded" },
      {
        status: 403,
        headers: {
          "x-ratelimit-remaining": "0",
          "x-ratelimit-reset": resetInTenMinutes(),
        },
      },
    ),

  "mock-forbidden": () =>
    HttpResponse.json(
      { message: "Forbidden" },
      { status: 403, headers: { "x-ratelimit-remaining": "12" } },
    ),

  "mock-500": () =>
    HttpResponse.json({ message: "Server Error" }, { status: 500 }),

  "mock-offline": () => HttpResponse.error(), // fetch rejects, like having no wifi

  // 13B: GitHub "succeeds" (status 200) but sends the wrong shape: login is a number, followers a string.
  "mock-broken": () => HttpResponse.json({ login: 123, followers: "lots" }),
};

// Step 9: the profile works but the repos fail, to show the two requests are independent.
const REPOS_FAIL: Record<
  string,
  { profileOf: string; reposError: () => Response }
> = {
  "mock-repos-500": {
    profileOf: "octocat",
    reposError: () =>
      HttpResponse.json({ message: "Server Error" }, { status: 500 }),
  },
};

// Step 10: a slow user, to cause the race on purpose (lesson 20: reproduce, then fix).
const SLOW: Record<string, { profileOf: string; ms: number }> = {
  "mock-slow": { profileOf: "octocat", ms: 2000 },
};

// 12C Step 3: a mock user with 250 repos → 3 pages of 100, built from octocat's fixture.
const octocat = FIXTURES["octocat"];
const template = octocat?.repos[0];
if (!octocat || !template) {
  throw new Error("mocks: the octocat fixture needs at least one repo");
}

const MANY_REPOS = {
  user: {
    ...octocat.user,
    login: "manyrepos",
    name: "Many Repos",
    public_repos: 250,
  },
  repos: Array.from(
    { length: 250 },
    (_, i): Repo => ({
      ...template,
      id: 10_000 + i, // unique ids: React keys depend on them
      name: `repo-${i + 1}`,
      full_name: `manyrepos/repo-${i + 1}`,
      stargazers_count: 250 - i, // different stars, so sorting visibly changes something
    }),
  ),
};

// Every fixture the mocks know, including the paging test user.
const ALL_FIXTURES: Record<string, (typeof FIXTURES)[string]> = {
  ...FIXTURES,
  manyrepos: MANY_REPOS,
};

// The link header GitHub would send for this page (null when there's only one page).
// Absolute URLs, so parseLinkHeader's new URL() accepts them.
function buildLinkHeader(
  login: string,
  page: number,
  perPage: number,
  last: number,
): string | null {
  const at = (n: number) =>
    `<${API}/users/${login}/repos?per_page=${perPage}&page=${n}>`;
  const parts: string[] = [];
  if (page < last) {
    parts.push(`${at(page + 1)}; rel="next"`, `${at(last)}; rel="last"`);
  }
  if (page > 1) {
    parts.push(`${at(page - 1)}; rel="prev"`, `${at(1)}; rel="first"`);
  }
  return parts.length > 0 ? parts.join(", ") : null;
}

// One page of repos, the way GitHub answers: a slice of the list + a link header.
function pagedRepos(login: string, repos: Repo[], url: URL): Response {
  const perPage = Number(url.searchParams.get("per_page")) || 30; // GitHub's default
  const page = Math.max(1, Number(url.searchParams.get("page")) || 1);
  const last = Math.max(1, Math.ceil(repos.length / perPage));
  const slice = repos.slice((page - 1) * perPage, page * perPage); // past the end → []
  const link = buildLinkHeader(login, page, perPage, last);
  return HttpResponse.json(slice, link ? { headers: { link } } : undefined);
}

// One rule for both endpoints.
function mockResponse(
  login: string,
  part: "user" | "repos",
  url: URL,
): Response {
  const key = login.toLowerCase();

  const scenario = ERROR_SCENARIOS[key];
  if (scenario) return scenario(); // error cases first

  const partial = REPOS_FAIL[key];
  if (partial) {
    if (part === "repos") return partial.reposError();
    const borrowed = FIXTURES[partial.profileOf];
    if (borrowed) return HttpResponse.json(borrowed.user);
  }

  const fixture = ALL_FIXTURES[key];
  if (!fixture) return HttpResponse.json(NOT_FOUND_BODY, { status: 404 }); // unknown → 404

  return part === "repos"
    ? pagedRepos(key, fixture.repos, url)
    : HttpResponse.json(fixture.user);
}

// Waits first if the login is a slow one, then answers like mockResponse.
async function respond(
  login: string,
  part: "user" | "repos",
  url: URL,
): Promise<Response> {
  const slow = SLOW[login.toLowerCase()];
  if (slow) {
    await delay(slow.ms);
    return mockResponse(slow.profileOf, part, url);
  }
  return mockResponse(login, part, url);
}

// :login matches ONE path segment, so it never swallows "/repos".
// MSW matches the path and ignores the query string, so ?page and ?per_page
// are read inside, from the request URL.
export const handlers = [
  http.get<{ login: string }>(`${API}/users/:login`, ({ params, request }) =>
    respond(params.login, "user", new URL(request.url)),
  ),
  http.get<{ login: string }>(
    `${API}/users/:login/repos`,
    ({ params, request }) =>
      respond(params.login, "repos", new URL(request.url)),
  ),
];
