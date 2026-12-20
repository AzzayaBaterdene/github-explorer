export const githubKeys = {
  all: ["github"] as const,
  user: (login: string) => [...githubKeys.all, "user", login] as const,
  repos: (login: string, params: { page: number }) =>
    [...githubKeys.all, "repos", login, params] as const,
};
