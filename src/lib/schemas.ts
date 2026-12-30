import { z } from "zod";

export const GitHubUserSchema = z.object({
  login: z.string(),
  name: z.string().nullable(),
  html_url: z.string(),
  avatar_url: z.string(),
  location: z.string().nullable(),
  followers: z.number(),
  following: z.number(),
  bio: z.string().nullable(),
  public_repos: z.number(),
  blog: z.string().nullable(),
});

export const RepoSchema = z.object({
  name: z.string(),
  description: z.string().nullable(),
  language: z.string().nullable(),
  fork: z.boolean(),
  forks_count: z.number(),
  stargazers_count: z.number(),
  updated_at: z.string(),
  html_url: z.string(),
  id: z.number(),
  full_name: z.string(),
  topics: z.array(z.string()).default([]),
});

export const RepoDetailSchema = RepoSchema.extend({
  owner: z.object({ login: z.string() }),
  license: z.object({ name: z.string() }).nullable(),
  open_issues_count: z.number(),
  default_branch: z.string(),
  created_at: z.string(),
  pushed_at: z.string(),
});

export const LanguagesSchema = z.record(z.string(), z.number());
