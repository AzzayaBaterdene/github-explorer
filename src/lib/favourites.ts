import type { FavouriteRepo, RepoCardData } from "./github-types";

export function toFavourite(repo: RepoCardData): FavouriteRepo {
  const savedAt = new Date().toISOString();
  const snapshot = {
    id: repo.id,
    name: repo.name,
    full_name: repo.full_name,
    description: repo.description,
    language: repo.language,
    stargazers_count: repo.stargazers_count,
    forks_count: repo.forks_count,
    updated_at: repo.updated_at,
    savedAt: savedAt,
  };
  return snapshot;
}
