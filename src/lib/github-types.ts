import type z from "zod";
import type { Pagination } from "./linkHeader";
import type {
  GitHubUserSchema,
  LanguagesSchema,
  RepoDetailSchema,
  RepoSchema,
} from "./schemas";

// export type GitHubUser = {
//   login: string;
//   name: string | null;
//   html_url: string;
//   avatar_url: string;
//   location: string | null;
//   followers: number;
//   following: number;
//   bio: string | null;
//   public_repos: number;
//   blog: string | null;
// };

export type GitHubUser = z.infer<typeof GitHubUserSchema>;

// export type Repo = {
//   name: string;
//   description: string | null;
//   language: string | null;
//   fork: boolean;
//   forks_count: number;
//   stargazers_count: number;
//   updated_at: string;
//   html_url: string;
//   id: number;
//   full_name: string;
//   topics?: string[];
// };

export type Repo = z.infer<typeof RepoSchema>;

// export type RepoDetail = Repo & {
//   owner: { login: string };
//   license: { name: string } | null;
//   open_issues_count: number;
//   default_branch: string;
//   created_at: string;
//   pushed_at: string;
// };

export type RepoDetail = z.infer<typeof RepoDetailSchema>;

export type ReposPage = { repos: Repo[]; pagination: Pagination };

// "the fields a card needs": a subset of Repo
export type RepoCardData = Pick<
  Repo,
  | "id"
  | "name"
  | "full_name"
  | "description"
  | "language"
  | "stargazers_count"
  | "forks_count"
  | "updated_at"
>;

// the 8 card fields + when you saved it
export type FavouriteRepo = RepoCardData & { savedAt: string };

// what the reducer will hold, an array (a list)
export type FavouritesState = FavouriteRepo[];

//Keys are unknown in advance, and the object can be empty ({}). */
// export type LanguageBytes = Record<string, number>;
export type LanguageBytes = z.infer<typeof LanguagesSchema>;

// a union (exactly one at a time)
export type RequestState<T> =
  | { status: "idle" }
  | { status: "loading" }
  | { status: "success"; data: T }
  | { status: "error"; error: unknown };

export type RequestAction<T> =
  | { type: "started" }
  | { type: "succeeded"; data: T }
  | { type: "failed"; error: unknown };
